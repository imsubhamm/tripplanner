"use client";

import { formatInr, overPlanAmount, summarize } from "@/lib/money";
import { bookingMoney, bookingProgress, pricesFor, statusLabel } from "@/lib/progress";
import type { BudgetLine, CheckItem, Trip } from "@/lib/types";
import Link from "next/link";
import { OverPlan } from "./over-plan";
import { ExternalLink } from "./ui";
import { useTrip } from "./trip-context";

const statusClass: Record<CheckItem["status"], string> = {
  booked: "badge-checkout_quote",
  ready_to_book: "badge-published_rate",
  researching: "badge-planning_estimate",
  not_started: "badge-watch",
};

export function ProgressView({ detailed = false }: { detailed?: boolean }) {
  const { trip, updateCheck, updateLine } = useTrip();
  const { booked, pending, total, percent } = bookingProgress(trip);
  const money = bookingMoney(trip);
  const summary = summarize(trip);

  return (
    <div className="space-y-4">
    <OverPlan trip={trip} />
    <section className="card overflow-hidden">
      <div className="p-5 md:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm text-clay">Booking progress</p>
            <h2 className="mt-1 font-serif text-4xl text-ink md:text-5xl">{percent}%</h2>
            <p className="mt-2 max-w-xl text-sm leading-6">
              {booked.length} of {total} bookings are done. {pending.length} are still open. The trip total is{" "}
              {formatInr(summary.planning)}, {formatInr(Math.abs(summary.remainingToMax))}{" "}
              {summary.overMax ? "over" : "inside"} the ₹2.35 lakh maximum. Plan price is the old allowance for
              flights, hotels, visa, tours, insurance and transfers. Booked price adds only the lines that already
              have a quote. Food, local travel, miscellaneous and the buffer are in the trip total, and not in those
              two cards.
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-paper px-3 py-2">
                <dt className="text-xs uppercase tracking-wide text-ink/50">Plan price</dt>
                <dd className="mt-1 font-medium">{formatInr(money.plan)}</dd>
              </div>
              <div className="rounded-xl bg-paper px-3 py-2">
                <dt className="text-xs uppercase tracking-wide text-ink/50">Booked price</dt>
                <dd className="mt-1 font-medium">
                  {formatInr(money.booked)}
                  <span className="mt-0.5 block text-xs font-normal text-ink/55">
                    {money.bookedCount} of {money.lineCount} lines have a quote
                  </span>
                </dd>
              </div>
            </dl>
          </div>
          {detailed ? (
            <Link href="/" className="text-sm text-sea underline">
              Back to the overview
            </Link>
          ) : (
            <Link href="/progress" className="text-sm text-sea underline">
              Update prices
            </Link>
          )}
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-paper">
          <div className="h-full rounded-full bg-ok" style={{ width: `${percent}%` }} />
        </div>
        <p className="mt-2 text-xs text-ink/60">The bar is bookings finished, out of every item on the checklist.</p>
      </div>
      <div className="grid gap-0 border-t border-line md:grid-cols-2">
        <ItemList
          title="Still to book"
          items={pending}
          detailed={detailed}
          empty="Every checklist booking is marked booked."
          onStatus={detailed ? updateCheck : undefined}
          onPrice={detailed ? updateLine : undefined}
          trip={trip}
        />
        <ItemList
          title="Already booked"
          items={booked}
          detailed={detailed}
          empty="Booked items show here after you mark them."
          onStatus={detailed ? updateCheck : undefined}
          onPrice={detailed ? updateLine : undefined}
          trip={trip}
        />
      </div>
    </section>
    </div>
  );
}

function ItemList({
  title,
  items,
  detailed,
  empty,
  onStatus,
  onPrice,
  trip,
}: {
  title: string;
  items: CheckItem[];
  detailed: boolean;
  empty: string;
  onStatus?: (id: string, patch: Partial<CheckItem>) => void;
  onPrice?: (id: string, patch: Partial<BudgetLine>) => void;
  trip: Trip;
}) {
  return (
    <div className="border-t border-line p-5 md:border-t-0 md:border-l md:first:border-l-0">
      <h3 className="font-serif text-2xl">
        {title} <span className="text-base text-ink/50">{items.length}</span>
      </h3>
      {items.length === 0 ? <p className="mt-3 text-sm leading-6">{empty}</p> : null}
      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li key={item.id}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs tracking-wide text-sea uppercase">{item.group}</p>
                <p className="font-medium">{item.task}</p>
              </div>
              {onStatus ? (
                <select
                  className="rounded-lg border border-line bg-paper px-2 py-1 text-sm"
                  value={item.status}
                  aria-label={`Status for ${item.task}`}
                  onChange={(event) =>
                    onStatus(item.id, { status: event.target.value as CheckItem["status"] })
                  }
                >
                  {Object.entries(statusLabel).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              ) : (
                <span className={`badge ${statusClass[item.status]}`}>{statusLabel[item.status]}</span>
              )}
            </div>
            {detailed ? <p className="mt-1 text-sm leading-6 text-ink/75">{item.deadline}</p> : null}
            {item.url ? (
              <p className="mt-1 text-sm">
                <ExternalLink href={item.url}>Open listing</ExternalLink>
              </p>
            ) : null}
            {detailed && item.notes ? <NoteText text={item.notes} /> : null}
            <PriceRows lines={pricesFor(trip, item)} editable={Boolean(onPrice)} onPrice={onPrice} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function NoteText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+)/);
  return (
    <p className="mt-1 text-sm leading-6 text-ink/75">
      {parts.map((part, index) =>
        part.startsWith("http") ? (
          <ExternalLink key={index} href={part.replace(/[.,)]$/, "")}>
            {part.includes("10428") ? "Selina day cruise" : "Open listing"}
          </ExternalLink>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  );
}

function PriceRows({
  lines,
  editable,
  onPrice,
}: {
  lines: BudgetLine[];
  editable: boolean;
  onPrice?: (id: string, patch: Partial<BudgetLine>) => void;
}) {
  if (lines.length === 0) return null;
  return (
    <ul className="mt-2 space-y-2">
      {lines.map((line) => {
        const extra = overPlanAmount(line);
        return (
        <li key={line.id} className={`rounded-xl px-3 py-2 ${extra ? "border border-clay bg-[#fbf3ec]" : "bg-paper"}`}>
          {lines.length > 1 ? <p className="text-xs text-ink/60">{line.label}</p> : null}
          {extra ? <p className="text-xs font-medium text-clay">+{formatInr(extra)} over the plan</p> : null}
          {editable && onPrice ? (
            <div className="grid grid-cols-2 gap-2">
              <PriceField
                label="Plan price"
                name={`Plan price for ${line.label}`}
                value={line.estimatedInr}
                onChange={(value) => onPrice(line.id, { estimatedInr: value })}
              />
              <PriceField
                label="Booked price"
                name={`Booked price for ${line.label}`}
                value={line.confirmedInr}
                onChange={(value) => onPrice(line.id, { confirmedInr: value })}
              />
            </div>
          ) : (
            <p className="text-sm">
              Plan {formatInr(line.estimatedInr)} · Booked {formatInr(line.confirmedInr)}
            </p>
          )}
          {line.countsTowardTotal ? null : (
            <p className="mt-1 text-xs text-ink/55">Kept out of the trip total until you need it.</p>
          )}
        </li>
        );
      })}
    </ul>
  );
}

function PriceField({
  label,
  name,
  value,
  onChange,
}: {
  label: string;
  name: string;
  value: number | null;
  onChange: (value: number | null) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        inputMode="decimal"
        aria-label={name}
        value={value ?? ""}
        placeholder="Empty"
        onChange={(event) => onChange(event.target.value === "" ? null : Number(event.target.value))}
      />
    </label>
  );
}
