"use client";

import type { PhuQuocStop, TravelMode } from "@/data/phuquoc-places";
import { lineTouchingStops, type RoutedProfile } from "@/lib/phuquoc-route-format";
import L from "leaflet";
import { useEffect, useRef } from "react";
import { Marker, Polyline, Popup, ScaleControl, TileLayer, Tooltip, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { PlacePhoto } from "./hanoi-place-photo";
import { LeafletMapContainer } from "./leaflet-map-container";

export interface MapLeg {
  id: string;
  from: PhuQuocStop;
  to: PhuQuocStop;
  mode: TravelMode;
  profile: RoutedProfile | null;
  selected: boolean;
}

const kindGlyph: Record<PhuQuocStop["kind"], string> = {
  airport: '<path d="M3 13.5 21 8v3.2L13.2 14l-1.4 6.2-1.8.6.7-5.4L4.2 16.8 3 13.5Z"/>',
  hotel: '<path d="M4 13.5 12 6l8 7.5V22H4Z"/><path d="M10 22v-6h4v6"/>',
  restaurant: '<path d="M8 3.5v8M6 3.5V8M10 3.5V8M8 11.5V21"/><path d="M16 3.5c2.2 2.4 2.2 5 0 7.2V21"/>',
  sightseeing: '<path d="M12 3.2 20.5 21H3.5Z"/>',
  lake: '<path d="M3 13c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/><path d="M3 18c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/>',
  shopping: '<path d="M7 9h10l-.8 11H7.8L7 9Z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>',
  street: '<circle cx="12" cy="8" r="3"/><path d="M12 11v10"/>',
};

function markerIcon(stop: PhuQuocStop, active: boolean) {
  const shifted = stop.order === 10 || stop.order === 13;
  return L.divIcon({
    className: "hanoi-marker-wrap",
    iconSize: [52, 30],
    iconAnchor: shifted ? [26, 48] : [26, 15],
    popupAnchor: [0, shifted ? -36 : -18],
    html: `<div class="hanoi-marker kind-${stop.kind}${active ? " is-active" : ""}" title="${stop.name}">
      <svg viewBox="0 0 24 24" aria-hidden="true">${kindGlyph[stop.kind]}</svg>
      <span>${stop.order}</span>
    </div>`,
  });
}

function lineStyle(mode: TravelMode, selected: boolean): L.PathOptions {
  if (selected) {
    return { color: "#15803d", weight: 7, opacity: 1, dashArray: mode === "walking" ? "8 7" : undefined, lineCap: "round", lineJoin: "round" };
  }
  if (mode === "walking") {
    return { color: "#1d4ed8", weight: 4, opacity: 0.95, dashArray: "8 7", lineCap: "round", lineJoin: "round" };
  }
  return { color: "#ea580c", weight: 5, opacity: 0.95, lineCap: "round", lineJoin: "round" };
}

function FitRoute({ positions, token }: { positions: [number, number][]; token: string }) {
  const map = useMap();
  const fitted = useRef("");
  const positionsRef = useRef(positions);
  positionsRef.current = positions;

  useEffect(() => {
    if (positions.length < 2 || fitted.current === token) return;
    fitted.current = token;
    map.fitBounds(L.latLngBounds(positions), { padding: [28, 28], animate: false });
  }, [map, positions, token]);

  useEffect(() => {
    const fit = () => {
      const pts = positionsRef.current;
      if (pts.length < 2) return;
      map.invalidateSize();
      map.fitBounds(L.latLngBounds(pts), { padding: [16, 16], animate: false });
    };
    const onRefit = () => {
      requestAnimationFrame(() => {
        map.invalidateSize();
        requestAnimationFrame(fit);
      });
    };
    window.addEventListener("beforeprint", onRefit);
    window.addEventListener("afterprint", onRefit);
    window.addEventListener("hanoi-refit", onRefit);
    return () => {
      window.removeEventListener("beforeprint", onRefit);
      window.removeEventListener("afterprint", onRefit);
      window.removeEventListener("hanoi-refit", onRefit);
    };
  }, [map]);

  return null;
}

export function PhuQuocMap({
  stops,
  legs,
  selectedStopId,
  onSelectStop,
  onSelectLeg,
}: {
  stops: PhuQuocStop[];
  legs: MapLeg[];
  selectedStopId: string | null;
  onSelectStop: (id: string) => void;
  onSelectLeg: (id: string) => void;
}) {
  const positions: [number, number][] = stops.map((stop) => [stop.lat, stop.lon]);
  for (const leg of legs) {
    if (leg.profile) positions.push(...lineTouchingStops(leg.profile.coordinates, leg.from, leg.to));
  }
  const token = legs.some((leg) => leg.profile) ? `routes-${legs.map((leg) => leg.mode).join("")}` : "stops";
  const ordered = [...legs].sort((a, b) => Number(a.selected) - Number(b.selected));

  return (
    <LeafletMapContainer
      center={[10.19, 103.95]}
      zoom={10}
      scrollWheelZoom
      className="hanoi-leaflet"
      zoomControl
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      <ScaleControl imperial={false} position="bottomright" />
      <FitRoute positions={positions} token={token} />
      {ordered.flatMap((leg) => {
        if (!leg.profile) return [];
        const line = lineTouchingStops(leg.profile.coordinates, leg.from, leg.to);
        const style = lineStyle(leg.mode, leg.selected);
        return [
          <Polyline
            key={`${leg.id}-${leg.mode}-casing`}
            positions={line}
            pathOptions={{ color: "#ffffff", weight: (style.weight ?? 4) + 5, opacity: 0.9, lineCap: "round", lineJoin: "round", interactive: false }}
          />,
          <Polyline
            key={`${leg.id}-${leg.mode}-line`}
            positions={line}
            pathOptions={style}
            eventHandlers={{ click: () => onSelectLeg(leg.id) }}
          >
            <Tooltip sticky>
              {leg.from.order}. {leg.from.name} → {leg.to.order}. {leg.to.name}
            </Tooltip>
          </Polyline>,
        ];
      })}
      {stops.map((stop) => (
        <Marker
          key={stop.id}
          position={[stop.lat, stop.lon]}
          icon={markerIcon(stop, selectedStopId === stop.id)}
          zIndexOffset={stop.order === 10 || stop.order === 13 ? 400 : selectedStopId === stop.id ? 500 : stop.order}
          eventHandlers={{ click: () => onSelectStop(stop.id) }}
        >
          <Popup className="hanoi-popup" minWidth={240} maxWidth={300}>
            <PlacePhoto stop={stop} />
            <p className="hanoi-popup-kicker">
              Stop {stop.order}
              {stop.role ? ` · ${stop.role}` : ""}
              {stop.optional ? " · Optional" : ""}
            </p>
            <h3>{stop.name}</h3>
            <p>{stop.address}</p>
            <p className="hanoi-popup-time">{stop.scheduledLabel}</p>
            <p>{stop.blurb}</p>
          </Popup>
        </Marker>
      ))}
    </LeafletMapContainer>
  );
}
