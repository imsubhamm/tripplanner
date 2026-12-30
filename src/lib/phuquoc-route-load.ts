import { phuquocLegs, phuquocStop, type TravelMode } from "@/data/phuquoc-places";
import type { PhuQuocRoutePayload, RoutedProfile } from "@/lib/phuquoc-route-format";

interface OsrmRoute {
  code?: string;
  message?: string;
  routes?: Array<{
    distance?: number;
    duration?: number;
    geometry?: { coordinates?: [number, number][] };
  }>;
}

interface Provider {
  name: string;
  kind: "osrm" | "valhalla";
  urls?: Record<TravelMode, string>;
  url?: string;
}

const providers: Provider[] = [
  {
    name: "Valhalla scooter",
    kind: "valhalla",
    url: "https://valhalla1.openstreetmap.de/route",
  },
  {
    name: "FOSSGIS OSRM",
    kind: "osrm",
    urls: {
      walking: "https://routing.openstreetmap.de/routed-foot/route/v1/foot/",
      driving: "https://routing.openstreetmap.de/routed-car/route/v1/driving/",
    },
  },
  {
    name: "Valhalla",
    kind: "valhalla",
    url: "https://valhalla1.openstreetmap.de/route",
  },
];

const stored = new Map<string, RoutedProfile>();
const cooling = new Set<string>();
let pending: Promise<PhuQuocRoutePayload> | null = null;

function round6(value: number): number {
  return Math.round(value * 1e6) / 1e6;
}

function inPhuQuoc(lat: number, lon: number): boolean {
  return lat > 9.94 && lat < 10.42 && lon > 103.82 && lon < 104.08;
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

function usableSnap(fromId: string, toId: string, profile: RoutedProfile): boolean {
  const from = phuquocStop(fromId);
  const to = phuquocStop(toId);
  const startGap = metersBetween([from.lat, from.lon], profile.coordinates[0]);
  const endGap = metersBetween([to.lat, to.lon], profile.coordinates[profile.coordinates.length - 1]);
  const straight = metersBetween([from.lat, from.lon], [to.lat, to.lon]);
  if (startGap > 2500 || endGap > 2500) return false;
  if (straight < 3000 && (startGap > 250 || endGap > 250)) return false;
  if (straight > 120 && profile.distanceMeters < straight * 0.6) return false;
  return true;
}

function decodePolyline(encoded: string, precision: number): [number, number][] {
  const coordinates: [number, number][] = [];
  let index = 0;
  let lat = 0;
  let lon = 0;
  const factor = 10 ** precision;

  while (index < encoded.length) {
    let result = 0;
    let shift = 0;
    let byte = 0;
    do {
      byte = encoded.charCodeAt(index) - 63;
      index += 1;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    lat += result & 1 ? ~(result >> 1) : result >> 1;

    result = 0;
    shift = 0;
    do {
      byte = encoded.charCodeAt(index) - 63;
      index += 1;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    lon += result & 1 ? ~(result >> 1) : result >> 1;
    coordinates.push([round6(lat / factor), round6(lon / factor)]);
  }

  return coordinates;
}

async function readJson(response: Response): Promise<unknown> {
  return response.json();
}

async function routeOsrm(provider: Provider, mode: TravelMode, fromId: string, toId: string): Promise<RoutedProfile> {
  const from = phuquocStop(fromId);
  const to = phuquocStop(toId);
  const base = provider.urls?.[mode];
  if (!base) throw new Error(`${provider.name} has no ${mode} profile`);
  const url = `${base}${from.lon},${from.lat};${to.lon},${to.lat}?overview=full&geometries=geojson&alternatives=false&steps=false`;
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": "vietnam-trip-planner/0.1 (personal Phu Quoc itinerary)",
    },
    signal: AbortSignal.timeout(20000),
    cache: "no-store",
  });
  if (response.status === 429 || response.status === 503) {
    cooling.add(provider.name);
    throw new Error(`${provider.name} returned HTTP ${response.status}`);
  }
  if (!response.ok) throw new Error(`${provider.name} returned HTTP ${response.status}`);
  const body = (await readJson(response)) as OsrmRoute;
  const route = body.routes?.[0];
  const raw = route?.geometry?.coordinates;
  if (body.code !== "Ok" || !route || !raw || raw.length < 2) {
    throw new Error(body.message || body.code || `${provider.name} did not return a ${mode} route`);
  }
  if (typeof route.distance !== "number" || typeof route.duration !== "number") {
    throw new Error(`${provider.name} omitted distance or duration`);
  }
  const coordinates = raw.map(([lon, lat]) => [round6(lat), round6(lon)] as [number, number]);
  if (coordinates.some(([lat, lon]) => !inPhuQuoc(lat, lon))) {
    throw new Error(`${provider.name} returned a line outside Phu Quoc`);
  }
  return { provider: provider.name, distanceMeters: route.distance, durationSeconds: route.duration, coordinates };
}

async function routeValhalla(provider: Provider, mode: TravelMode, fromId: string, toId: string): Promise<RoutedProfile> {
  const from = phuquocStop(fromId);
  const to = phuquocStop(toId);
  const response = await fetch(provider.url ?? "", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": "vietnam-trip-planner/0.1 (personal Phu Quoc itinerary)",
    },
    body: JSON.stringify({
      locations: [
        { lat: from.lat, lon: from.lon },
        { lat: to.lat, lon: to.lon },
      ],
      costing: mode === "walking" ? "pedestrian" : provider.name === "Valhalla scooter" ? "motorcycle" : "auto",
      units: "kilometers",
    }),
    signal: AbortSignal.timeout(20000),
    cache: "no-store",
  });
  if (response.status === 429 || response.status === 503) {
    cooling.add(provider.name);
    throw new Error(`${provider.name} returned HTTP ${response.status}`);
  }
  if (!response.ok) throw new Error(`${provider.name} returned HTTP ${response.status}`);
  const body = (await readJson(response)) as {
    trip?: { summary?: { length?: number; time?: number }; legs?: Array<{ shape?: string }> };
  };
  const lengthKm = body.trip?.summary?.length;
  const seconds = body.trip?.summary?.time;
  const shape = body.trip?.legs?.[0]?.shape;
  if (typeof lengthKm !== "number" || typeof seconds !== "number" || !shape) {
    throw new Error(`${provider.name} omitted distance, duration, or geometry`);
  }
  const coordinates = decodePolyline(shape, 6);
  if (coordinates.length < 2 || coordinates.some(([lat, lon]) => !inPhuQuoc(lat, lon))) {
    throw new Error(`${provider.name} returned a line outside Phu Quoc`);
  }
  return {
    provider: provider.name,
    distanceMeters: lengthKm * 1000,
    durationSeconds: seconds,
    coordinates,
  };
}

function walkingPace(profile: RoutedProfile): boolean {
  if (profile.durationSeconds <= 0) return false;
  return profile.distanceMeters / profile.durationSeconds <= 2.6;
}

function describeFailure(error: unknown, provider: string): string {
  if (error instanceof Error) {
    if (error.name === "TimeoutError" || error.message === "fetch failed" || error.message.includes("ECONNREFUSED")) {
      return `${provider} did not respond`;
    }
    return error.message;
  }
  return `${provider} failed`;
}

function hardDown(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  return error.message === "fetch failed" || error.message.includes("ECONNREFUSED") || error.message.includes("HTTP 429") || error.message.includes("HTTP 503");
}

async function routeProfile(mode: TravelMode, fromId: string, toId: string): Promise<{ profile?: RoutedProfile; error?: string }> {
  const from = phuquocStop(fromId);
  const to = phuquocStop(toId);
  if (from.lat === to.lat && from.lon === to.lon) {
    return {
      profile: {
        provider: "Same pin",
        distanceMeters: 0,
        durationSeconds: 0,
        coordinates: [
          [from.lat, from.lon],
          [to.lat, to.lon],
        ],
      },
    };
  }
  const errors: string[] = [];
  for (const provider of providers) {
    if (cooling.has(provider.name)) {
      errors.push(`${provider.name} is not responding`);
      continue;
    }
    if (mode === "walking" && provider.name === "Valhalla scooter") continue;
    if (mode === "driving" && provider.kind === "osrm" && !provider.urls?.driving) continue;
    try {
      const profile = provider.kind === "osrm"
        ? await routeOsrm(provider, mode, fromId, toId)
        : await routeValhalla(provider, mode, fromId, toId);
      if (mode === "walking" && !walkingPace(profile)) {
        errors.push(`${provider.name} returned a driving-speed line for walking`);
        continue;
      }
      if (!usableSnap(fromId, toId, profile)) {
        errors.push(`${provider.name} snapped too far from the stop`);
        continue;
      }
      return { profile };
    } catch (error) {
      if (hardDown(error)) cooling.add(provider.name);
      errors.push(describeFailure(error, provider.name));
    }
  }
  return { error: errors.join(" · ") };
}

async function computeRoutes(): Promise<PhuQuocRoutePayload> {
  const jobs = phuquocLegs.flatMap((leg) =>
    (["walking", "driving"] as const).map((mode) => ({ legId: leg.id, fromId: leg.fromId, toId: leg.toId, mode })),
  );
  const errors = new Map<string, string>();

  for (const job of jobs) {
    const key = `${job.legId}:${job.mode}`;
    if (stored.has(key)) continue;
    const result = await routeProfile(job.mode, job.fromId, job.toId);
    if (result.profile) stored.set(key, result.profile);
    if (result.error) errors.set(key, result.error);
    await new Promise((resolve) => setTimeout(resolve, 220));
  }

  return {
    ok: true,
    fetchedAt: new Date().toISOString(),
    legs: phuquocLegs.map((leg) => ({
      id: leg.id,
      profiles: {
        walking: stored.get(`${leg.id}:walking`),
        driving: stored.get(`${leg.id}:driving`),
      },
      errors: {
        walking: stored.has(`${leg.id}:walking`) ? undefined : errors.get(`${leg.id}:walking`),
        driving: stored.has(`${leg.id}:driving`) ? undefined : errors.get(`${leg.id}:driving`),
      },
    })),
  };
}

export function loadPhuQuocRoutes(): Promise<PhuQuocRoutePayload> {
  if (!pending) {
    pending = computeRoutes().finally(() => {
      pending = null;
    });
  }
  return pending;
}
