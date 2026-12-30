"use client";

import { CATEGORY_ORDER, categoriesOverPlan, formatInr, inrFrom, lineRemaining, overPlanAmount, summarize } from "@/lib/money";
import type { BudgetCategory } from "@/lib/types";
import { useMemo, useState } from "react";
import { OverPlan } from "./over-plan";
import { ConfidenceBadge, ExternalLink, FlagText } from "./ui";
import { useTrip } from "./trip-context";

export function BudgetView() {
  const { trip, updateLine, updateRates, reconvert } = useTrip();
  const summary = summarize(trip);
  const overCategories = new Set(categoriesOverPlan(trip).map((row) => row.category));
  const [category, setCategory] = useState<BudgetCategory | "All">("All");
  const [sample, setSample] = useState("1000000");
  const [sampleCurrency, setSampleCurrency] = useState<"USD" | "VND" | "THB">("VND");
  const lines = trip.budget.filter((line) => line.countsTowardTotal && (category === "All" || line.category === category));
  const sampleInr = useMemo(() => {
    const amount = Number(sample);
    if (!Number.isFinite(amount)) return null;
    return inrFrom(amount, sampleCurrency, trip.rates);
  }, [sample, sampleCurrency, trip.rates]);

  return (
    <div className="space-y-5">
      <header>
        <h1 className="font-serif text-4xl">Budget</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          Estimated total {formatInr(summary.estimated)}. Confirmed quotes {formatInr(summary.confirmed)} across{" "}
          {summary.confirmedCount} of {summary.includedCount} included lines. Working total, which uses a
          confirmed quote when you have typed one, is {formatInr(summary.planning)}. That is{" "}
          {formatInr(Math.abs(summary.remainingToTarget))} {summary.underTarget ? "under" : "over"} the
          ₹2.25 lakh target and {summary.overMax ? `${formatInr(Math.abs(summary.remainingToMax))} over` : "inside"} the
          ₹2.35 lakh maximum. Per person: {formatInr(summary.perPerson)}. Paid so far {formatInr(summary.paid)}.
        </p>
      </header>

      <OverPlan trip={trip} />

      <section className="grid gap-3 md:grid-cols-2">
        <div className="card p-4">
          <h2 className="font-medium">By category, included lines only</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {summary.byCategory.map((row) => (
              <li
                key={row.category}
                className={`flex items-center justify-between gap-3 rounded-lg px-2 py-1 ${overCategories.has(row.category) ? "bg-[#fbf3ec] text-clay" : ""}`}
              >
                <span>{row.category}{overCategories.has(row.category) ? " · over the plan" : ""}</span>
                <span className="font-medium">{formatInr(row.amount)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-4">
          <h2 className="font-medium">Currency converter</h2>
          <p className="mt-1 text-xs leading-5 text-ink/60">{trip.rates.source}</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <RateField label="USD → INR" value={trip.rates.usdInr} onChange={(value) => updateRates({ usdInr: value })} />
            <RateField label="VND per USD" value={trip.rates.vndPerUsd} onChange={(value) => updateRates({ vndPerUsd: value })} />
            <RateField label="THB per USD" value={trip.rates.thbPerUsd} onChange={(value) => updateRates({ thbPerUsd: value })} />
          </div>
          <div className="mt-3 flex flex-wrap items-end gap-2">
            <label className="field">
              <span>Amount</span>
              <input value={sample} onChange={(event) => setSample(event.target.value)} />
            </label>
            <label className="field">
              <span>Currency</span>
              <select value={sampleCurrency} onChange={(event) => setSampleCurrency(event.target.value as "USD" | "VND" | "THB")}>
                <option value="VND">VND</option>
                <option value="USD">USD</option>
                <option value="THB">THB</option>
              </select>
            </label>
            <p className="pb-2 text-sm">{formatInr(sampleInr)}</p>
            <button type="button" className="soft-button" onClick={reconvert}>
              Reconvert published prices
            </button>
          </div>
        </div>
      </section>

      <div className="flex gap-2 overflow-x-auto">
        <Filter label="All" active={category === "All"} onClick={() => setCategory("All")} />
        {CATEGORY_ORDER.map((item) => (
          <Filter key={item} label={item} active={category === item} onClick={() => setCategory(item)} />
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-line bg-card">
        <table className="min-w-[980px] w-full text-left text-sm">
          <thead className="bg-paper text-xs uppercase tracking-wide text-ink/50">
            <tr>
              <th className="px-3 py-2">Item</th>
              <th className="px-3 py-2">Estimated</th>
              <th className="px-3 py-2">Confirmed</th>
              <th className="px-3 py-2">Paid</th>
              <th className="px-3 py-2">Remaining</th>
              <th className="px-3 py-2">Who</th>
              <th className="px-3 py-2">Taxes</th>
              <th className="px-3 py-2">Bags</th>
              <th className="px-3 py-2">In total</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => {
              const extra = overPlanAmount(line);
              return (
              <tr key={line.id} className={`border-t border-line align-top ${extra ? "bg-[#fbf3ec]" : ""}`}>
                <td className="px-3 py-3">
                  <p className="font-medium">{line.label}</p>
                  {extra ? <p className="text-xs font-medium text-clay">+{formatInr(extra)} over the plan</p> : null}
                  <p className="text-xs text-ink/50">{line.category}</p>
                  <div className="mt-1"><ConfidenceBadge value={line.confidence} /></div>
                  <p className="mt-1 text-xs leading-5 text-ink/70">{line.notes}</p>
                  <p className="mt-1 text-xs">
                    <ExternalLink href={line.sourceUrl}>{line.sourceLabel}</ExternalLink>
                    {" · "}{line.checkedOn}
                    {line.originalAmount != null && line.originalCurrency
                      ? ` · original ${line.originalAmount.toLocaleString("en-IN")} ${line.originalCurrency}`
                      : ""}
                  </p>
                </td>
                <td className="px-3 py-3">
                  <input className="table-input" inputMode="numeric" value={line.estimatedInr ?? ""} onChange={(event) => updateLine(line.id, { estimatedInr: event.target.value === "" ? null : Number(event.target.value) })} />
                </td>
                <td className="px-3 py-3">
                  <input className="table-input" inputMode="numeric" value={line.confirmedInr ?? ""} placeholder="—" onChange={(event) => updateLine(line.id, { confirmedInr: event.target.value === "" ? null : Number(event.target.value) })} />
                </td>
                <td className="px-3 py-3">
                  <input className="table-input" inputMode="numeric" value={line.paidInr} onChange={(event) => updateLine(line.id, { paidInr: Number(event.target.value || 0) })} />
                </td>
                <td className="px-3 py-3">{formatInr(lineRemaining(line))}</td>
                <td className="px-3 py-3">{line.audience === "both" ? "Both" : line.audience === "per_person" ? "Each, stored as both" : line.audience === "per_room" ? "One room, both guests" : "One boat"}</td>
                <td className="px-3 py-3"><FlagText value={line.taxesIncluded} /></td>
                <td className="px-3 py-3"><FlagText value={line.baggageIncluded} /></td>
                <td className="px-3 py-3">
                  <input type="checkbox" checked={line.countsTowardTotal} onChange={(event) => updateLine(line.id, { countsTowardTotal: event.target.checked })} />
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Filter({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={`rounded-full border px-3 py-1 text-sm whitespace-nowrap ${active ? "border-sea bg-sea text-paper" : "border-line bg-card"}`}>
      {label}
    </button>
  );
}

function RateField({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}
