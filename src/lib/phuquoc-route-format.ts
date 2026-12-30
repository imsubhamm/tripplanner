import type { PhuQuocStop, TravelMode } from "@/data/phuquoc-places";

export interface RoutedProfile {
  provider: string;
  distanceMeters: number;
  durationSeconds: number;
  coordinates: [number, number][];
}

export interface RoutedLeg {
  id: string;
  profiles: Partial<Record<TravelMode, RoutedProfile>>;
  errors: Partial<Record<TravelMode, string>>;
}

export interface PhuQuocRoutePayload {
  ok: true;
  fetchedAt: string;
  legs: RoutedLeg[];
}

export function isPhuQuocRoutePayload(value: unknown): value is PhuQuocRoutePayload {
  if (!value || typeof value !== "object") return false;
  const payload = value as PhuQuocRoutePayload;
  return payload.ok === true && Array.isArray(payload.legs);
}

export function modeLabel(mode: TravelMode): string {
  return mode === "walking" ? "Walking" : "Scooter / Taxi";
}

export function formatDistance(meters: number): string {
  if (!Number.isFinite(meters) || meters < 0) return "";
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(2)} km`;
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "";
  if (seconds < 60) return seconds <= 0 ? "0 min" : `${Math.max(1, Math.round(seconds))} sec`;
  const minutes = seconds / 60;
  if (minutes < 20) {
    const rounded = Math.round(minutes * 10) / 10;
    return Number.isInteger(rounded) ? `${rounded} min` : `${rounded.toFixed(1)} min`;
  }
  return `${Math.round(minutes)} min`;
}

export function googleMapsUrl(from: PhuQuocStop, to: PhuQuocStop, mode: TravelMode): string {
  const params = new URLSearchParams({
    api: "1",
    origin: `${from.lat},${from.lon}`,
    destination: `${to.lat},${to.lon}`,
    travelmode: mode === "walking" ? "walking" : "driving",
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function metersBetween(a: [number, number], b: [number, number]): number {
  const earth = 6371000;
  const lat1 = (a[0] * Math.PI) / 180;
  const lat2 = (b[0] * Math.PI) / 180;
  const dLat = lat2 - lat1;
  const dLon = ((b[1] - a[1]) * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * earth * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Keep the router line, and join it to the stop when the snap point is only a short gap away. */
export function lineTouchingStops(
  coordinates: [number, number][],
  from: PhuQuocStop,
  to: PhuQuocStop,
): [number, number][] {
  if (coordinates.length < 2) return coordinates;
  const next = coordinates.slice();
  const start: [number, number] = [from.lat, from.lon];
  const end: [number, number] = [to.lat, to.lon];
  const startGap = metersBetween(next[0], start);
  const endGap = metersBetween(next[next.length - 1], end);
  if (startGap > 8 && startGap < 1600) next.unshift(start);
  if (endGap > 8 && endGap < 1600) next.push(end);
  return next;
}
