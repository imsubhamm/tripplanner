"use client";

import { formatInr } from "@/lib/money";
import { ExternalLink, lineById } from "./ui";
import { useTrip } from "./trip-context";

export function FlightsView() {
  const { trip } = useTrip();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-4xl">Flights</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          The four current Trip.com orders all say Ticket issued. Da Nang to Phu Quoc is VJ719 on 24 Feb, 09:55–11:40, at ₹19,614.
        </p>
      </header>
      {trip.flights.map((leg) => (
        <section key={leg.id} className="card p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-sea">{leg.weekday} · {leg.date}</p>
              <h2 className="font-serif text-3xl">{leg.route}</h2>
            </div>
            <ExternalLink href={leg.verifyUrl}>Open booking</ExternalLink>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-6">{leg.recommendation}</p>
          <div className="mt-4 space-y-4">
            {leg.options.map((option) => {
              const line = lineById(trip.budget, option.budgetLineId);
              if (!line) return null;
              return (
                <article key={option.id} className="rounded-2xl border border-sea bg-sea/5 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-medium">{option.airline}</h3>
                    <span className="badge badge-checkout_quote">Booked</span>
                  </div>
                  <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
                    <Pair label="Flights" value={option.flights} />
                    <Pair label="Depart" value={option.depart} />
                    <Pair label="Arrive" value={option.arrive} />
                    <Pair label="Time" value={`${option.duration} · ${option.stops}`} />
                    <Pair label="Bags" value={option.baggage} />
                    <Pair label="Cancellation" value={option.cancellation} />
                    <Pair label="Notes" value={option.restrictions} />
                    <Pair label="Price for two" value={formatInr(line.confirmedInr ?? line.estimatedInr)} />
                  </dl>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

function Pair({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-ink/45">{label}</dt>
      <dd className="mt-0.5">{value}</dd>
    </div>
  );
}
