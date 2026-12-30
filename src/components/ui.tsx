"use client";

import type { BudgetLine, Confidence, Flag } from "@/lib/types";
import { formatInr, lineRemaining } from "@/lib/money";
import type { ReactNode } from "react";
import { useTrip } from "./trip-context";

const confidenceCopy: Record<Confidence, string> = {
  user_estimate: "Your estimate",
  planning_estimate: "Planning allowance",
  published_rate: "Published rate",
  schedule_only: "Schedule only",
  checkout_quote: "Checkout quote",
};

export function ConfidenceBadge({ value }: { value: Confidence }) {
  return (
    <span className={`badge badge-${value}`} title={confidenceCopy[value]}>
      {confidenceCopy[value]}
    </span>
  );
}

export function FlagText({ value }: { value: Flag }) {
  if (value === "yes") return <span>Yes</span>;
  if (value === "no") return <span>No</span>;
  if (value === "not_applicable") return <span>n/a</span>;
  return <span>Unknown</span>;
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  if (!href) return <span className="text-ink/50">No URL yet</span>;
  return (
    <a href={href} target="_blank" rel="noreferrer" className="text-sea underline decoration-sea/30 underline-offset-2">
      {children}
    </a>
  );
}

export function MoneyInputs({ line }: { line: BudgetLine }) {
  const { updateLine } = useTrip();
  const remaining = lineRemaining(line);
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      <label className="field">
        <span>Estimated INR</span>
        <input
          inputMode="numeric"
          value={line.estimatedInr ?? ""}
          onChange={(event) =>
            updateLine(line.id, {
              estimatedInr: event.target.value === "" ? null : Number(event.target.value),
            })
          }
        />
      </label>
      <label className="field">
        <span>Confirmed quote</span>
        <input
          inputMode="numeric"
          value={line.confirmedInr ?? ""}
          placeholder="Empty until checkout"
          onChange={(event) =>
            updateLine(line.id, {
              confirmedInr: event.target.value === "" ? null : Number(event.target.value),
            })
          }
        />
      </label>
      <label className="field">
        <span>Paid</span>
        <input
          inputMode="numeric"
          value={line.paidInr}
          onChange={(event) =>
            updateLine(line.id, { paidInr: event.target.value === "" ? 0 : Number(event.target.value) })
          }
        />
      </label>
      <p className="text-sm text-ink/70 sm:col-span-3">
        Working amount {formatInr(line.confirmedInr ?? line.estimatedInr)} · Remaining {formatInr(remaining)}
        {line.countsTowardTotal ? "" : " · Excluded from the trip total"}
      </p>
    </div>
  );
}

export function IncludeToggle({ line }: { line: BudgetLine }) {
  const { updateLine } = useTrip();
  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={line.countsTowardTotal}
        onChange={(event) => updateLine(line.id, { countsTowardTotal: event.target.checked })}
      />
      Count in the trip total
    </label>
  );
}

export function lineById(lines: BudgetLine[], id: string) {
  return lines.find((line) => line.id === id);
}
