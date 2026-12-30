import { seed } from "@/data/seed";
import type { Trip } from "@/lib/types";
import { connection } from "next/server";
import { mkdir, readFile, rm, writeFile } from "fs/promises";
import path from "path";

const filePath = path.join(process.cwd(), "data", "trip.json");

function isTrip(value: unknown): value is Trip {
  if (!value || typeof value !== "object") return false;
  const trip = value as Trip;
  return Array.isArray(trip.budget) && Array.isArray(trip.days) && Array.isArray(trip.checklist);
}

async function readTrip(): Promise<Trip> {
  try {
    const raw = await readFile(filePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (isTrip(parsed)) return parsed;
  } catch {
    // Fall through to the researched seed.
  }
  return seed;
}

export async function GET() {
  await connection();
  return Response.json(await readTrip());
}

export async function PUT(request: Request) {
  await connection();
  const body: unknown = await request.json();
  if (!isTrip(body)) {
    return Response.json({ error: "Trip data is incomplete." }, { status: 400 });
  }
  const next: Trip = { ...body, updatedAt: new Date().toISOString() };
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, JSON.stringify(next, null, 2));
  return Response.json(next);
}

export async function DELETE() {
  await connection();
  await rm(filePath, { force: true });
  return Response.json(seed);
}
