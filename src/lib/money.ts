import type { BudgetLine, Currency, Rates, Trip } from "./types";

export const CATEGORY_ORDER = [
  "International flights",
  "Domestic flights",
  "Hotels",
  "Visa",
  "Tours and attractions",
  "Food and cafes",
  "Local transportation",
  "Airport transfers",
  "Baggage fees",
  "Travel insurance",
  "Miscellaneous expenses",
  "Emergency buffer",
] as const;

export function inrFrom(
  amount: number,
  currency: Currency,
  rates: Rates,
): number {
  if (currency === "INR") return Math.round(amount);
  if (currency === "USD") return Math.round(amount * rates.usdInr);
  if (currency === "VND")
    return Math.round((amount * rates.usdInr) / rates.vndPerUsd);
  return Math.round((amount * rates.usdInr) / rates.thbPerUsd);
}

export function formatInr(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCompact(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "−" : "";
  if (abs >= 100000) {
    const lakhs = abs / 100000;
    const text = lakhs.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
      minimumFractionDigits: lakhs >= 10 ? 2 : 2,
    });
    return `${sign}₹${text} lakh`;
  }
  return formatInr(value);
}

export function lineAmount(line: BudgetLine): number | null {
  if (line.confirmedInr != null) return line.confirmedInr;
  return line.estimatedInr;
}

export function overPlanAmount(line: BudgetLine): number | null {
  if (!line.countsTowardTotal) return null;
  if (line.confirmedInr == null || line.estimatedInr == null) return null;
  const extra = line.confirmedInr - line.estimatedInr;
  return extra > 1 ? extra : null;
}

export function linesOverPlan(trip: Trip): { line: BudgetLine; extra: number }[] {
  return trip.budget
    .flatMap((line) => {
      const extra = overPlanAmount(line);
      return extra == null ? [] : [{ line, extra }];
    })
    .sort((a, b) => b.extra - a.extra);
}

export function categoriesOverPlan(trip: Trip): { category: string; extra: number }[] {
  const totals = new Map<string, number>();
  for (const line of trip.budget) {
    const extra = overPlanAmount(line);
    if (extra == null) continue;
    totals.set(line.category, (totals.get(line.category) ?? 0) + extra);
  }
  return [...totals.entries()]
    .map(([category, extra]) => ({ category, extra }))
    .sort((a, b) => b.extra - a.extra);
}

export function lineRemaining(line: BudgetLine): number | null {
  const amount = lineAmount(line);
  if (amount == null) return null;
  return amount - (line.paidInr || 0);
}

export interface BudgetSummary {
  estimated: number;
  confirmed: number;
  confirmedCount: number;
  includedCount: number;
  unpriced: BudgetLine[];
  planning: number;
  paid: number;
  remainingToTarget: number;
  remainingToMax: number;
  perPerson: number;
  underTarget: boolean;
  overMax: boolean;
  byCategory: { category: string; amount: number }[];
}

export function summarize(trip: Trip): BudgetSummary {
  const included = trip.budget.filter((line) => line.countsTowardTotal);
  const estimated = included.reduce(
    (sum, line) => sum + (line.estimatedInr ?? 0),
    0,
  );
  const confirmedLines = included.filter((line) => line.confirmedInr != null);
  const confirmed = confirmedLines.reduce(
    (sum, line) => sum + (line.confirmedInr ?? 0),
    0,
  );
  const unpriced = included.filter(
    (line) => line.estimatedInr == null && line.confirmedInr == null,
  );
  const planning = included.reduce(
    (sum, line) => sum + (lineAmount(line) ?? 0),
    0,
  );
  const paid = included.reduce((sum, line) => sum + (line.paidInr || 0), 0);
  const byCategory = CATEGORY_ORDER.map((category) => ({
    category,
    amount: included
      .filter((line) => line.category === category)
      .reduce((sum, line) => sum + (lineAmount(line) ?? 0), 0),
  })).filter((row) => row.amount !== 0 || included.some((l) => l.category === row.category));

  return {
    estimated,
    confirmed,
    confirmedCount: confirmedLines.length,
    includedCount: included.length,
    unpriced,
    planning,
    paid,
    remainingToTarget: trip.targetInr - planning,
    remainingToMax: trip.maxInr - planning,
    perPerson: Math.round(planning / trip.travelers),
    underTarget: planning <= trip.targetInr,
    overMax: planning > trip.maxInr,
    byCategory,
  };
}

export function dayCashTotal(trip: Trip): number {
  return trip.days.reduce((sum, day) => sum + day.cashInr, 0);
}

export function allowanceCash(trip: Trip): number {
  return trip.budget
    .filter(
      (line) =>
        line.countsTowardTotal &&
        (line.category === "Food and cafes" ||
          line.category === "Local transportation"),
    )
    .reduce((sum, line) => sum + (lineAmount(line) ?? 0), 0);
}
