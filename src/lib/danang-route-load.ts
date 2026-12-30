import { danangDay22Legs, danangStop, type TravelMode } from "@/data/danang-day22";
import type { DanangRoutePayload, RoutedProfile } from "@/lib/danang-route-format";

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
let pending: Promise<DanangRoutePayload> | null = null;

function round6(value: number): number {
  return Math.round(value * 1e6) / 1e6;
}

function inDanangHoiAn(lat: number, lon: number): boolean {
  return lat > 15.84 && lat < 16.1 && lon > 108.15 && lon < 108.38;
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
  const from = danangStop(fromId);
  const to = danangStop(toId);
  const base = provider.urls?.[mode];
  if (!base) throw new Error(`${provider.name} has no ${mode} profile`);
  const url = `${base}${from.lon},${from.lat};${to.lon},${to.lat}?overview=full&geometries=geojson&alternatives=false&steps=false`;
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": "vietnam-trip-planner/0.1 (personal Da Nang itinerary)",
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
  if (coordinates.some(([lat, lon]) => !inDanangHoiAn(lat, lon))) {
    throw new Error(`${provider.name} returned a line outside Da Nang and Hoi An`);
  }
  return { provider: provider.name, distanceMeters: route.distance, durationSeconds: route.duration, coordinates };
}

async function routeValhalla(provider: Provider, mode: TravelMode, fromId: string, toId: string): Promise<RoutedProfile> {
  const from = danangStop(fromId);
  const to = danangStop(toId);
  const response = await fetch(provider.url ?? "", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": "vietnam-trip-planner/0.1 (personal Da Nang itinerary)",
    },
    body: JSON.stringify({
      locations: [
        { lat: from.lat, lon: from.lon },
        { lat: to.lat, lon: to.lon },
      ],
      costing: mode === "walking" ? "pedestrian" : "auto",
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
  if (coordinates.length < 2 || coordinates.some(([lat, lon]) => !inDanangHoiAn(lat, lon))) {
    throw new Error(`${provider.name} returned a line outside Da Nang and Hoi An`);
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
  const errors: string[] = [];
  for (const provider of providers) {
    if (cooling.has(provider.name)) {
      errors.push(`${provider.name} is not responding`);
      continue;
    }
    try {
      const profile = provider.kind === "osrm"
        ? await routeOsrm(provider, mode, fromId, toId)
        : await routeValhalla(provider, mode, fromId, toId);
      if (mode === "walking" && !walkingPace(profile)) {
        errors.push(`${provider.name} returned a driving-speed line for walking`);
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

async function computeRoutes(): Promise<DanangRoutePayload> {
  const jobs = danangDay22Legs.flatMap((leg) =>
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
    legs: danangDay22Legs.map((leg) => ({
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

export function loadDanangRoutes(): Promise<DanangRoutePayload> {
  if (!pending) {
    pending = computeRoutes().finally(() => {
      pending = null;
    });
  }
  return pending;
}
