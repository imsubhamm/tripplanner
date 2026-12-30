"use client";

import { formatInr } from "@/lib/money";
import { ExternalLink, lineById } from "./ui";
import { useTrip } from "./trip-context";

export function HotelsView() {
  const { trip } = useTrip();
  const hotelLines = trip.budget.filter((line) => line.category === "Hotels" && line.countsTowardTotal);
  const hotelTotal = hotelLines.reduce((sum, line) => sum + (line.confirmedInr ?? line.estimatedInr ?? 0), 0);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-4xl">Hotels</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          Current stays for the nine nights. Counted hotel lines come to {formatInr(hotelTotal)}.
          Hanoi is Alley Garden, confirmed for 19–22 Feb. Da Nang is confirmed on Agoda for 22–24 Feb. Maison du Vietnam is paid on Agoda for 24–28 Feb.
        </p>
      </header>
      {trip.hotels.map((city) => (
        <section key={city.id} className="card p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-serif text-3xl">{city.city}</h2>
              <p className="text-sm text-ink/70">{city.nights}</p>
            </div>
            <ExternalLink href={city.verifyUrl}>{city.id === "city-han" ? "Search these dates" : "Open Agoda"}</ExternalLink>
          </div>
          <p className="mt-2 text-sm leading-6">{city.preference}</p>
          <div className="mt-4 space-y-4">
            {city.options.map((option) => {
              const line = lineById(trip.budget, option.budgetLineId);
              if (!line) return null;
              const checkId = city.id === "city-han" ? "c-hotel-h" : city.id === "city-dad" ? "c-hotel-d" : "c-hotel-p";
              const booked = trip.checklist.find((item) => item.id === checkId)?.status === "booked";
              return (
                <article key={option.id} className="rounded-2xl border border-sea bg-sea/5 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-medium">{option.name}</h3>
                    <span className={`badge ${booked ? "badge-checkout_quote" : "badge-planning_estimate"}`}>
                      {booked ? "Booked" : "Still to book"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink/70">{option.area}</p>
                  <dl className="mt-3 grid gap-2 text-sm md:grid-cols-2">
                    <div><dt className="text-xs uppercase tracking-wide text-ink/45">Stay</dt><dd>{option.stay}</dd></div>
                    <div><dt className="text-xs uppercase tracking-wide text-ink/45">Price</dt><dd>{formatInr(line.confirmedInr ?? line.estimatedInr)}</dd></div>
                    <div><dt className="text-xs uppercase tracking-wide text-ink/45">Breakfast</dt><dd>{option.breakfast}</dd></div>
                    <div><dt className="text-xs uppercase tracking-wide text-ink/45">Cancellation</dt><dd>{option.cancellation}</dd></div>
                    <div><dt className="text-xs uppercase tracking-wide text-ink/45">Room</dt><dd>{option.bed}</dd></div>
                    <div><dt className="text-xs uppercase tracking-wide text-ink/45">Booking</dt><dd>{option.reviews}</dd></div>
                  </dl>
                  <p className="mt-3 text-sm leading-6">{option.why}</p>
                  <p className="mt-2 text-sm">
                    <ExternalLink href={line.sourceUrl}>{line.sourceLabel}</ExternalLink>
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
