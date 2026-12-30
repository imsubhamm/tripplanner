import type { BudgetLine, CheckItem, Trip } from "./types";

export const statusLabel: Record<CheckItem["status"], string> = {
  not_started: "Not started",
  researching: "Researching",
  ready_to_book: "Ready to book",
  booked: "Booked",
};

const checklistPrices: Record<string, string[]> = {
  "c-out": ["intl-ccu-han"],
  "c-dom-1": ["dom-han-dad"],
  "c-dom-2": ["dom-dad-pqc"],
  "c-ret": ["intl-pqc-ccu"],
  "c-visa": ["visa"],
  "c-hotel-h": ["hotel-hanoi"],
  "c-hotel-d": ["hotel-danang"],
  "c-hotel-p": ["hotel-phuquoc"],
  "c-ins": ["insurance"],
  "c-ninh": ["tour-ninhbinh"],
  "c-halong": ["tour-halong"],
  "c-bana": ["tour-bana"],
  "c-boat": ["tour-hoian-boat", "tour-hoian-lantern"],
  "c-vin": ["tour-vinwonders"],
  "c-island": ["tour-island"],
  "c-cable": ["tour-honthom"],
  "c-gondola": ["tour-gondola"],
  "c-transfer": ["transfer-han", "transfer-dad", "transfer-pqc"],
};

export function bookingProgress(trip: Trip) {
  const booked = trip.checklist.filter((item) => item.status === "booked");
  const pending = trip.checklist.filter((item) => item.status !== "booked");
  const total = trip.checklist.length;
  const percent = total === 0 ? 0 : Math.round((booked.length / total) * 100);
  return { booked, pending, total, percent };
}

export function pricesFor(trip: Trip, item: CheckItem): BudgetLine[] {
  const ids = checklistPrices[item.id] ?? [];
  return ids.flatMap((id) => {
    const line = trip.budget.find((entry) => entry.id === id);
    return line ? [line] : [];
  });
}

export function bookingMoney(trip: Trip) {
  const ids = new Set(Object.values(checklistPrices).flat());
  const lines = trip.budget.filter((line) => ids.has(line.id) && line.countsTowardTotal);
  const plan = lines.reduce((sum, line) => sum + (line.estimatedInr ?? 0), 0);
  const bookedLines = lines.filter((line) => line.confirmedInr != null);
  const booked = bookedLines.reduce((sum, line) => sum + (line.confirmedInr ?? 0), 0);
  return { plan, booked, bookedCount: bookedLines.length, lineCount: lines.length };
}
