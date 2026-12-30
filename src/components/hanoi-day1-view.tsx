"use client";

import {
  hanoiDay1,
  hanoiDay1Legs,
  hanoiDay1Stops,
  hanoiStop,
  hanoiTravelNotes,
  type TravelMode,
} from "@/data/hanoi-day1";
import {
  formatDistance,
  formatDuration,
  googleMapsUrl,
  isHanoiRoutePayload,
  modeLabel,
  type RoutedLeg,
} from "@/lib/hanoi-route-format";
import { useEffect, useMemo, useState } from "react";
import { HanoiDay1Map, type MapLeg } from "./hanoi-day1-map";

type LoadState =
  | { status: "loading" }
  | { status: "ready"; legs: RoutedLeg[]; fetchedAt: string }
  | { status: "error"; message: string };

function providerSummary(legs: RoutedLeg[]): string {
  const names = new Set<string>();
  for (const leg of legs) {
    if (leg.profiles.walking) names.add(leg.profiles.walking.provider);
    if (leg.profiles.driving) names.add(leg.profiles.driving.provider);
  }
  if (names.size === 0) return "No routing service returned a path.";
  return `Distances and times from ${[...names].join(" and ")} on OpenStreetMap.`;
}

export function HanoiDay1View() {
  const [load, setLoad] = useState<LoadState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [modes, setModes] = useState<Record<string, TravelMode>>(() =>
    Object.fromEntries(hanoiDay1Legs.map((leg) => [leg.id, leg.recommended])),
  );
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);
  const [selectedLegId, setSelectedLegId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/hanoi-day1/routes", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        const body: unknown = await response.json();
        if (!response.ok || !isHanoiRoutePayload(body)) {
          const message =
            body && typeof body === "object" && "error" in body && typeof body.error === "string"
              ? body.error
              : "The routing service did not return usable routes.";
          throw new Error(message);
        }
        return body;
      })
      .then((payload) => {
        setModes((current) => {
          const next = { ...current };
          for (const leg of hanoiDay1Legs) {
            const routed = payload.legs.find((item) => item.id === leg.id);
            const mode = next[leg.id] ?? leg.recommended;
            if (!routed?.profiles[mode]) {
              const other: TravelMode = mode === "walking" ? "driving" : "walking";
              if (routed?.profiles[other]) next[leg.id] = other;
            }
          }
          return next;
        });
        setLoad({ status: "ready", legs: payload.legs, fetchedAt: payload.fetchedAt });
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setLoad({ status: "error", message: error instanceof Error ? error.message : "Routing failed." });
      });
    return () => controller.abort();
  }, [attempt]);

  const routedById = useMemo(() => {
    const map = new Map<string, RoutedLeg>();
    if (load.status === "ready") {
      for (const leg of load.legs) map.set(leg.id, leg);
    }
    return map;
  }, [load]);

  const mapLegs: MapLeg[] = hanoiDay1Legs.map((leg) => {
    const from = hanoiStop(leg.fromId);
    const to = hanoiStop(leg.toId);
    const routed = routedById.get(leg.id);
    const mode = modes[leg.id] ?? leg.recommended;
    const selected = selectedLegId ? selectedLegId === leg.id : selectedStopId === leg.fromId || selectedStopId === leg.toId;
    return { id: leg.id, from, to, mode, profile: routed?.profiles[mode] ?? null, selected };
  });

  const totals = mapLegs.reduce(
    (sum, leg) => {
      if (!leg.profile) return { ...sum, complete: false };
      return {
        complete: sum.complete,
        meters: sum.meters + leg.profile.distanceMeters,
        seconds: sum.seconds + leg.profile.durationSeconds,
      };
    },
    { complete: true, meters: 0, seconds: 0 },
  );

  function selectStop(id: string) {
    setSelectedStopId(id);
    setSelectedLegId(null);
    document.getElementById(`hanoi-stop-${id}`)?.scrollIntoView({ block: "nearest" });
  }

  function selectLeg(id: string) {
    setSelectedLegId(id);
    setSelectedStopId(null);
    document.getElementById(`hanoi-leg-${id}`)?.scrollIntoView({ block: "nearest" });
  }

  function printSheet() {
    setSelectedStopId(null);
    setSelectedLegId(null);
    document.documentElement.classList.add("is-printing");
    window.dispatchEvent(new Event("hanoi-refit"));
    window.setTimeout(() => window.print(), 400);
  }

  useEffect(() => {
    const done = () => {
      document.documentElement.classList.remove("is-printing");
      window.dispatchEvent(new Event("hanoi-refit"));
    };
    window.addEventListener("afterprint", done);
    return () => window.removeEventListener("afterprint", done);
  }, []);

  const fetchedLabel =
    load.status === "ready"
      ? new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(load.fetchedAt))
      : "";

  return (
    <div className="hanoi-layout" data-testid="hanoi-day1">
      <section className="hanoi-map-column">
        <div className="hanoi-legend" aria-label="Route legend">
          <span><i className="swatch swatch-walk" /> Dashed blue — Walking</span>
          <span><i className="swatch swatch-drive" /> Solid orange — Grab / Taxi</span>
          <span><i className="swatch swatch-selected" /> Green — Selected route</span>
        </div>
        <div className="hanoi-map">
          <HanoiDay1Map
            stops={hanoiDay1Stops}
            legs={mapLegs}
            selectedStopId={selectedStopId}
            onSelectStop={selectStop}
            onSelectLeg={selectLeg}
          />
        </div>
      </section>

      <aside className="hanoi-side">
        <div className="no-print hanoi-screen">
          <header className="hanoi-side-head">
            <p className="hanoi-kicker">Hoan Kiem · Old Quarter</p>
            <h1>{hanoiDay1.title}</h1>
            <p>{hanoiDay1.dateLabel}</p>
            <div className="hanoi-actions">
              <button type="button" onClick={printSheet} disabled={load.status === "loading"}>
                Print / Save as PDF
              </button>
              <button type="button" onClick={() => window.dispatchEvent(new Event("hanoi-refit"))}>
                Fit route
              </button>
            </div>
          </header>

          <p className="hanoi-status" role="status">
            {load.status === "loading" ? "Calculating road routes. Distances stay hidden until they arrive." : null}
            {load.status === "error" ? load.message : null}
            {load.status === "ready" ? `${providerSummary(load.legs)} Checked ${fetchedLabel}.` : null}
          </p>
          {load.status === "error" ? (
            <button type="button" className="hanoi-retry" onClick={() => { setLoad({ status: "loading" }); setAttempt((value) => value + 1); }}>
              Try routing again
            </button>
          ) : null}

          <ol className="hanoi-stops">
            {hanoiDay1Stops.map((stop) => {
              const outgoing = hanoiDay1Legs.find((leg) => leg.fromId === stop.id);
              const stopActive = selectedStopId === stop.id;
              return (
                <li key={stop.id} id={`hanoi-stop-${stop.id}`} className={stopActive ? "is-active" : ""}>
                  <button type="button" className="hanoi-stop-button" onClick={() => selectStop(stop.id)}>
                    <span className={`hanoi-num kind-${stop.kind}`}>{stop.order}</span>
                    <span>
                      <strong>{stop.name}</strong>
                      <em>
                        {stop.scheduledLabel}
                        {stop.role ? ` · ${stop.role}` : ""}
                        {stop.optional ? " · Optional" : ""}
                      </em>
                    </span>
                  </button>
                  {outgoing ? (
                    <LegDetail
                      legId={outgoing.id}
                      active={selectedLegId === outgoing.id || selectedStopId === stop.id || selectedStopId === outgoing.toId}
                      onSelect={() => selectLeg(outgoing.id)}
                      mode={modes[outgoing.id] ?? outgoing.recommended}
                      recommended={outgoing.recommended}
                      note={outgoing.note}
                      routed={routedById.get(outgoing.id)}
                      loading={load.status === "loading"}
                      onMode={(mode) => setModes((current) => ({ ...current, [outgoing.id]: mode }))}
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>

          <p className="hanoi-total">
            {load.status === "ready" && totals.complete
              ? `Travel on the routes now shown: ${formatDistance(totals.meters)} · ${formatDuration(totals.seconds)}. That is the sum of the router figures, not time spent at each stop.`
              : "The travel total appears when every leg has a calculated distance and time."}
          </p>
          <NoteBlock />
        </div>

        <div className="print-only hanoi-print">
          <p className="hanoi-kicker">Hoan Kiem · Old Quarter</p>
          <h1>{hanoiDay1.title}</h1>
          <p className="hanoi-print-date">{hanoiDay1.dateLabel} · start and finish at the hotel</p>
          <p className="hanoi-print-source">
            {load.status === "ready" ? `${providerSummary(load.legs)} Checked ${fetchedLabel}.` : "Distances are omitted because routing has not returned them."}
          </p>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Time</th>
                <th>Stop and onward route</th>
              </tr>
            </thead>
            <tbody>
              {hanoiDay1Stops.map((stop) => {
                const outgoing = hanoiDay1Legs.find((leg) => leg.fromId === stop.id);
                const mode = outgoing ? (modes[outgoing.id] ?? outgoing.recommended) : null;
                const profile = outgoing && mode ? routedById.get(outgoing.id)?.profiles[mode] : null;
                const next = outgoing ? hanoiStop(outgoing.toId) : null;
                return (
                  <tr key={stop.id}>
                    <td>{stop.order}</td>
                    <td>{stop.scheduledLabel}</td>
                    <td>
                      <strong>
                        {stop.name}
                        {stop.role ? ` (${stop.role})` : ""}
                        {stop.optional ? " (optional)" : ""}
                      </strong>
                      {outgoing && next && mode ? (
                        <span>
                          {modeLabel(mode)} to {next.order}. {next.name}, arrive {next.scheduledLabel}
                          {profile
                            ? ` · ${formatDistance(profile.distanceMeters)} · ${formatDuration(profile.durationSeconds)}`
                            : " · distance unavailable"}
                        </span>
                      ) : (
                        <span>End of the day</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <h2>Lunch</h2>
          <p>MẸT Vietnamese Restaurant, 29 Hang Trong, Hoan Kiem, Hanoi. Scheduled 1:30 PM. It is stop 4 on the map.</p>
          <h2>Hotel and contacts</h2>
          <p>
            {hanoiDay1.hotelName}, {hanoiDay1.hotelAddress}. Phone {hanoiDay1.hotelPhone}. Mobile {hanoiDay1.hotelMobile}. {hanoiDay1.hotelEmail}.
          </p>
          <p>Your emergency contact: ____________________ &nbsp; Insurance: ____________________</p>
          <p>Vietnam: 113 police · 114 fire · 115 ambulance</p>
          <NoteBlock />
        </div>
      </aside>
    </div>
  );
}

function LegDetail({
  legId,
  active,
  onSelect,
  mode,
  recommended,
  note,
  routed,
  loading,
  onMode,
}: {
  legId: string;
  active: boolean;
  onSelect: () => void;
  mode: TravelMode;
  recommended: TravelMode;
  note?: string;
  routed?: RoutedLeg;
  loading: boolean;
  onMode: (mode: TravelMode) => void;
}) {
  const leg = hanoiDay1Legs.find((item) => item.id === legId);
  if (!leg) return null;
  const from = hanoiStop(leg.fromId);
  const to = hanoiStop(leg.toId);
  const profile = routed?.profiles[mode];
  const error = routed?.errors[mode];
  const walkingReady = Boolean(routed?.profiles.walking);
  const drivingReady = Boolean(routed?.profiles.driving);

  return (
    <div id={`hanoi-leg-${legId}`} className={active ? "hanoi-leg is-active" : "hanoi-leg"}>
      <button type="button" className="hanoi-leg-select" onClick={onSelect}>
        <span>
          {from.name} → {to.name}
        </span>
        <span>Transport: {modeLabel(mode)}{mode !== recommended ? " (switched)" : ""}</span>
        {loading ? <span>Distance and travel time are still loading.</span> : null}
        {!loading && profile ? (
          <>
            <span>Distance: {formatDistance(profile.distanceMeters)}</span>
            <span>Travel time: {formatDuration(profile.durationSeconds)}</span>
          </>
        ) : null}
        {!loading && !profile ? <span>Distance unavailable. {error ?? "This mode has no route yet."}</span> : null}
        <span>Departure: {from.scheduledLabel}</span>
        <span>Arrival: {to.scheduledLabel}</span>
      </button>
      {note ? <p className="hanoi-leg-note">{note}</p> : null}
      <div className="hanoi-leg-actions">
        <button type="button" aria-pressed={mode === "walking"} disabled={!loading && !walkingReady} onClick={() => onMode("walking")}>
          Walking
        </button>
        <button type="button" aria-pressed={mode === "driving"} disabled={!loading && !drivingReady} onClick={() => onMode("driving")}>
          Grab / Taxi
        </button>
        <a href={googleMapsUrl(from, to, mode)} target="_blank" rel="noreferrer">
          Google Maps
        </a>
      </div>
    </div>
  );
}

function NoteBlock() {
  return (
    <section className="hanoi-notes">
      <h2>Travel notes</h2>
      <ul>
        {hanoiTravelNotes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}
