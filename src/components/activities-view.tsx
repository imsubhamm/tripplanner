"use client";

import { formatInr } from "@/lib/money";
import { ExternalLink, lineById } from "./ui";
import { useTrip } from "./trip-context";

export function ActivitiesView() {
  const { trip } = useTrip();
  return (
    <div className="space-y-5">
      <header>
        <h1 className="font-serif text-4xl">Activities and tours</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          Ha Long, Ninh Binh and the 25 Feb island tour are already paid. The island tour is Klook AAZ442638 at ₹11,176. The earlier Agoda booking is cancelled. Klook HMM313827 is a 2-day package for 26–27 Feb, paid at ₹12,726. Open the voucher and check that the start date is February 2027. Still pending: Ba Na Hills tickets, the Hoi An lantern boat, and the Grand World water taxi on the spot.
        </p>
      </header>
      {trip.activities.map((activity) => {
        const line = lineById(trip.budget, activity.budgetLineId);
        if (!line) return null;
        return (
          <article key={activity.id} className="card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-serif text-2xl">{activity.name}</h2>
            </div>
            <dl className="mt-3 grid gap-2 text-sm md:grid-cols-2">
              <div><dt className="text-xs uppercase tracking-wide text-ink/45">When</dt><dd>{activity.when}</dd></div>
              <div><dt className="text-xs uppercase tracking-wide text-ink/45">Duration</dt><dd>{activity.duration}</dd></div>
              <div><dt className="text-xs uppercase tracking-wide text-ink/45">Included</dt><dd>{activity.includes}</dd></div>
              <div><dt className="text-xs uppercase tracking-wide text-ink/45">Cancellation</dt><dd>{activity.cancellation}</dd></div>
            </dl>
            <p className="mt-3 text-sm leading-6">{activity.restrictions}</p>
            <p className="mt-2 text-sm leading-6 text-ink/75">{line.notes}</p>
            {activity.budgetLineId === "food" ? (
              <p className="mt-2 text-sm text-ink/70">
                No separate ticket. Meals and cafes for this stop sit in the shared food allowance of{" "}
                {formatInr(line.confirmedInr ?? line.estimatedInr)} for the whole trip.
              </p>
            ) : (
              <p className="mt-2 text-sm">
                Price for two: {formatInr(line.confirmedInr ?? line.estimatedInr)} ·{" "}
                <ExternalLink href={line.sourceUrl}>{line.sourceLabel}</ExternalLink>
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}
