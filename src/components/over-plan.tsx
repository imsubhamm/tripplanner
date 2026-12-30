"use client";

import { categoriesOverPlan, formatInr, linesOverPlan } from "@/lib/money";
import type { Trip } from "@/lib/types";

export function OverPlan({ trip }: { trip: Trip }) {
  const lines = linesOverPlan(trip);
  const categories = categoriesOverPlan(trip);
  if (lines.length === 0) return null;
  const extra = lines.reduce((sum, row) => sum + row.extra, 0);
  const saved = trip.budget.reduce((sum, line) => {
    if (!line.countsTowardTotal || line.confirmedInr == null || line.estimatedInr == null) return sum;
    const under = line.estimatedInr - line.confirmedInr;
    return under > 1 ? sum + under : sum;
  }, 0);

  return (
    <section className="rounded-2xl border border-clay bg-[#fbf3ec] p-4 md:p-5">
      <p className="text-sm text-clay">Spent more than the plan</p>
      <h2 className="mt-1 font-serif text-2xl text-ink">
        {categories[0]?.category} is the area that ran over
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-6">
        Quotes above the allowance add {formatInr(extra)}. Other quotes came in {formatInr(saved)} under the
        allowance, so the trip total did not rise by that full amount.
      </p>
      <ul className="mt-4 space-y-3">
        {categories.map((row) => (
          <li key={row.category}>
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-medium">{row.category}</p>
              <p className="font-medium text-clay">+{formatInr(row.extra)}</p>
            </div>
            <ul className="mt-1 space-y-1">
              {lines
                .filter((item) => item.line.category === row.category)
                .map((item) => (
                  <li key={item.line.id} className="flex items-baseline justify-between gap-3 text-sm">
                    <span>{item.line.label}</span>
                    <span className="shrink-0 text-clay">
                      {formatInr(item.line.estimatedInr)} → {formatInr(item.line.confirmedInr)} · +{formatInr(item.extra)}
                    </span>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
