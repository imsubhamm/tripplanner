"use client";

import { packingPlan } from "@/data/packing";
import { seed } from "@/data/seed";
import { packingOf } from "@/lib/packing";
import type { BudgetLine, CheckItem, DayLock, PackDayPlan, PackItem, Rates, ShopItem, Trip } from "@/lib/types";
import { inrFrom } from "@/lib/money";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "vietnam-trip-planner-v1";

interface TripContextValue {
  trip: Trip;
  ready: boolean;
  dirty: boolean;
  saving: boolean;
  message: string;
  updateLine: (id: string, patch: Partial<BudgetLine>) => void;
  updateCheck: (id: string, patch: Partial<CheckItem>) => void;
  updateShop: (id: string, status: ShopItem["status"]) => void;
  updatePackItem: (id: string, patch: Partial<PackItem>) => void;
  addPackItem: (item: Omit<PackItem, "id" | "status" | "custom">) => void;
  removePackItem: (id: string) => void;
  updatePackDay: (dayId: string, patch: Partial<PackDayPlan>) => void;
  updateDayLock: (day: string, patch: Partial<DayLock>) => void;
  setDayLocks: (dayLocks: DayLock[]) => void;
  updateRates: (patch: Partial<Rates>) => void;
  reconvert: () => void;
  save: () => Promise<void>;
  reset: () => Promise<void>;
}

const TripContext = createContext<TripContextValue | null>(null);

function withShopping(trip: Trip): Trip {
  const shopping = Array.isArray(trip.shopping) && trip.shopping.length > 0 ? trip.shopping : seed.shopping;
  const dayLocks = Array.isArray(trip.dayLocks) ? trip.dayLocks : [];
  const packing = packingOf(trip, packingPlan);
  return { ...trip, shopping, dayLocks, packing };
}

export function TripProvider({ children }: { children: ReactNode }) {
  const [trip, setTrip] = useState<Trip>(seed);
  const [ready, setReady] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(
    "Packing is now its own page for both of you. Mark each item, and anything you still have to buy also appears on Shopping.",
  );

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch("/api/trip", { cache: "no-store" });
        if (!response.ok) throw new Error("Could not load the trip.");
        const data = (await response.json()) as Trip;
        if (cancelled) return;
        const local = window.localStorage.getItem(STORAGE_KEY);
        if (local) {
          const saved = JSON.parse(local) as Trip;
          if (saved.updatedAt && data.updatedAt && saved.updatedAt > data.updatedAt) {
            setTrip(withShopping(saved));
            setDirty(true);
            setMessage("Restored newer edits from this browser. Save to write data/trip.json.");
            setReady(true);
            return;
          }
        }
        setTrip(withShopping(data));
        setMessage("Packing is now its own page for both of you. Mark each item, and anything you still have to buy also appears on Shopping.");
      } catch {
        if (!cancelled) {
          setTrip(withShopping(seed));
          setMessage("Showing the built-in research. The save API did not respond.");
        }
      } finally {
        if (!cancelled) setReady(true);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trip));
  }, [trip, ready]);

  const api = useMemo<TripContextValue>(
    () => ({
      trip,
      ready,
      dirty,
      saving,
      message,
      updateLine: (id, patch) => {
        setTrip((current) => ({
          ...current,
          updatedAt: new Date().toISOString(),
          budget: current.budget.map((line) => (line.id === id ? { ...line, ...patch } : line)),
        }));
        setDirty(true);
      },
      updateCheck: (id, patch) => {
        setTrip((current) => ({
          ...current,
          updatedAt: new Date().toISOString(),
          checklist: current.checklist.map((item) =>
            item.id === id ? { ...item, ...patch } : item,
          ),
        }));
        setDirty(true);
      },
      updateShop: (id, status) => {
        setTrip((current) => ({
          ...current,
          updatedAt: new Date().toISOString(),
          shopping: (current.shopping ?? seed.shopping).map((item) =>
            item.id === id ? { ...item, status } : item,
          ),
        }));
        setDirty(true);
      },
      updatePackItem: (id, patch) => {
        setTrip((current) => {
          const packing = packingOf(current, packingPlan);
          return {
            ...current,
            updatedAt: new Date().toISOString(),
            packing: {
              ...packing,
              items: packing.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
            },
          };
        });
        setDirty(true);
      },
      addPackItem: (item) => {
        setTrip((current) => {
          const packing = packingOf(current, packingPlan);
          const next: PackItem = {
            ...item,
            id: `pack-custom-${Date.now()}`,
            status: null,
            custom: true,
          };
          return {
            ...current,
            updatedAt: new Date().toISOString(),
            packing: { ...packing, items: [...packing.items, next] },
          };
        });
        setDirty(true);
      },
      removePackItem: (id) => {
        setTrip((current) => {
          const packing = packingOf(current, packingPlan);
          return {
            ...current,
            updatedAt: new Date().toISOString(),
            packing: { ...packing, items: packing.items.filter((item) => item.id !== id) },
          };
        });
        setDirty(true);
      },
      updatePackDay: (dayId, patch) => {
        setTrip((current) => {
          const packing = packingOf(current, packingPlan);
          return {
            ...current,
            updatedAt: new Date().toISOString(),
            packing: {
              ...packing,
              days: packing.days.map((day) => (day.dayId === dayId ? { ...day, ...patch } : day)),
            },
          };
        });
        setDirty(true);
      },
      updateDayLock: (day, patch) => {
        setTrip((current) => {
          const existing = current.dayLocks ?? [];
          const currentLock = existing.find((item) => item.day === day) ?? {
            day,
            selected: [],
            locked: false,
          };
          const nextLock = { ...currentLock, ...patch, day };
          const dayLocks = existing.some((item) => item.day === day)
            ? existing.map((item) => (item.day === day ? nextLock : item))
            : [...existing, nextLock];
          return { ...current, updatedAt: new Date().toISOString(), dayLocks };
        });
        setDirty(true);
      },
      setDayLocks: (dayLocks) => {
        setTrip((current) => ({
          ...current,
          updatedAt: new Date().toISOString(),
          dayLocks,
        }));
        setDirty(true);
      },
      updateRates: (patch) => {
        setTrip((current) => ({
          ...current,
          updatedAt: new Date().toISOString(),
          rates: { ...current.rates, ...patch },
        }));
        setDirty(true);
      },
      reconvert: () => {
        setTrip((current) => ({
          ...current,
          updatedAt: new Date().toISOString(),
          budget: current.budget.map((line) => {
            if (line.originalAmount == null || !line.originalCurrency) return line;
            if (line.confidence === "checkout_quote" || line.confidence === "user_estimate") {
              return line;
            }
            return {
              ...line,
              estimatedInr: inrFrom(line.originalAmount, line.originalCurrency, current.rates),
            };
          }),
        }));
        setDirty(true);
        setMessage("Reconverted published USD, VND and THB amounts. Your own flight estimates were left as entered.");
      },
      save: async () => {
        setSaving(true);
        try {
          const response = await fetch("/api/trip", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(trip),
          });
          if (!response.ok) throw new Error("Save failed");
          const saved = (await response.json()) as Trip;
          setTrip(saved);
          setDirty(false);
          setMessage("Saved to data/trip.json on this computer.");
        } catch {
          setMessage("Save failed. Your edits are still in this browser.");
        } finally {
          setSaving(false);
        }
      },
      reset: async () => {
        setSaving(true);
        try {
          const response = await fetch("/api/trip", { method: "DELETE" });
          const fresh = response.ok ? ((await response.json()) as Trip) : seed;
          window.localStorage.removeItem(STORAGE_KEY);
          setTrip(fresh);
          setDirty(false);
          setMessage("Reset to the 26 Nov 2026 research. Nothing was booked.");
        } finally {
          setSaving(false);
        }
      },
    }),
    [trip, ready, dirty, saving, message],
  );

  return <TripContext.Provider value={api}>{children}</TripContext.Provider>;
}

export function useTrip() {
  const value = useContext(TripContext);
  if (!value) throw new Error("useTrip must be used inside TripProvider");
  return value;
}
