"use client";

import { formatInr, summarize } from "@/lib/money";
import Link from "next/link";
import { ProgressView } from "./progress-view";
import { useTrip } from "./trip-context";

export function Overview() {
  const { trip } = useTrip();
  const summary = summarize(trip);
  const scale = Math.max(summary.planning, trip.maxInr) * 1.08;
  const totalWidth = Math.min(100, (summary.planning / scale) * 100);
  const targetMark = (trip.targetInr / scale) * 100;
  const maxMark = (trip.maxInr / scale) * 100;

  return (
    <div className="space-y-6">
      <section className="card overflow-hidden">
        <div className="grid gap-6 p-5 md:grid-cols-[1.4fr_0.8fr] md:p-7">
          <div>
            <p className="text-sm text-clay">Working total for both travellers</p>
            <h1 className="mt-1 font-serif text-4xl text-ink md:text-5xl">{formatInr(summary.planning)}</h1>
            <p className="mt-3 max-w-xl text-base leading-7">
              This is above both the ₹2.25 lakh target and the ₹2.35 lakh maximum. The four Trip.com flight
              orders are in the total. Maison du Vietnam is paid on Agoda for 24–28 Feb, and Da Nang is
              confirmed on Agoda for 22–24 Feb. Still pending: Ba Na Hills tickets, the Hoi An lantern boat, and the Grand World water taxi.
              Food, transfers and a ₹10,000 buffer are included. Checked-bag kilograms are
              not on the receipts, so no extra bag fee is added until an e-ticket shows cabin only.
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              <Stat label="Estimated total" value={formatInr(summary.estimated)} />
              <Stat label="Confirmed quotes" value={`${formatInr(summary.confirmed)} · ${summary.confirmedCount} of ${summary.includedCount}`} />
              <Stat label="Paid" value={formatInr(summary.paid)} />
              <Stat label="Per person" value={formatInr(summary.perPerson)} />
              <Stat label="Versus ₹2.25 lakh" value={summary.underTarget ? "Under the target" : `${formatInr(Math.abs(summary.remainingToTarget))} over`} />
              <Stat label="Versus ₹2.35 lakh" value={summary.overMax ? `${formatInr(Math.abs(summary.remainingToMax))} over the maximum` : "Inside the maximum"} />
            </dl>
          </div>
          <div>
            <p className="text-sm font-medium">Route</p>
            <ol className="mt-3 space-y-2">
              {[
                ["Fri 19 Feb", "Kolkata → Hanoi", "3 nights, Old Quarter"],
                ["Mon 22 Feb", "Hanoi → Da Nang", "2 nights, Da Nang"],
                ["Wed 24 Feb", "Da Nang → Phu Quoc", "4 nights, Maison, Bến Tràm"],
                ["Sun 28 Feb", "Phu Quoc → Bangkok → Kolkata", "4h 20m airside"],
              ].map(([when, title, detail]) => (
                <li key={when} className="rounded-xl bg-paper px-3 py-2">
                  <p className="text-xs tracking-wide text-sea uppercase">{when}</p>
                  <p className="font-medium">{title}</p>
                  <p className="text-sm text-ink/70">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="border-t border-line px-5 py-4 md:px-7">
          <div className="relative h-3 rounded-full bg-paper">
            <div className="absolute inset-y-0 left-0 rounded-full bg-clay" style={{ width: `${totalWidth}%` }} />
            <span className="absolute top-1/2 h-5 w-px -translate-y-1/2 bg-ink" style={{ left: `${targetMark}%` }} title="Target" />
            <span className="absolute top-1/2 h-5 w-px -translate-y-1/2 bg-sea-deep" style={{ left: `${maxMark}%` }} title="Maximum" />
          </div>
          <p className="mt-2 text-xs text-ink/60">The bar is the working total. The first marker is ₹2.25 lakh. The second is ₹2.35 lakh.</p>
        </div>
      </section>

      <ProgressView />

      <section className="grid gap-3 md:grid-cols-3">
        <Link href="/flights" className="card block p-4">
          <h2 className="font-serif text-2xl">Flights</h2>
          <p className="mt-2 text-sm leading-6">Four Trip.com orders total ₹88,556, and all four say Ticket issued. Da Nang to Phu Quoc is VJ719 on 24 Feb, 09:55–11:40, at ₹19,614.</p>
        </Link>
        <Link href="/hotels" className="card block p-4">
          <h2 className="font-serif text-2xl">Hotels</h2>
          <p className="mt-2 text-sm leading-6">Hanoi is Alley Garden for 19–22 Feb. Da Nang is Sandy Beach Non Nuoc Resort, confirmed on Agoda at ₹7,756.85 for 22–24 Feb, booking 2079117132. Maison du Vietnam is paid on Agoda at ₹25,452.72 for 24–28 Feb.</p>
        </Link>
        <Link href="/activities" className="card block p-4">
          <h2 className="font-serif text-2xl">Activities</h2>
          <p className="mt-2 text-sm leading-6">The 25 Feb island tour is paid on Klook at ₹11,176, booking AAZ442638. The earlier Agoda booking is cancelled. Klook HMM313827 is a 2-day package for 26–27 Feb, paid at ₹12,726. Open the voucher and check that the start date is February 2027. Still pending: Ba Na Hills tickets, the Hoi An lantern boat, and the Grand World water taxi on the spot.</p>
        </Link>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="font-serif text-2xl">What would have to be true to near the cap</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
            <li>The current Trip.com list has one Da Nang to Phu Quoc ticket: VJ719 at ₹19,614.</li>
            <li>Hanoi is Alley Garden at ₹16,611. Da Nang is confirmed at ₹7,756.85 and Maison is paid at ₹25,452.72.</li>
            <li>Each e-ticket needs at least 15 kg checked. If a VietJet ticket is cabin only, the bag fee goes back into the total.</li>
            <li>The working total is {formatInr(Math.abs(summary.remainingToMax))} over the ₹2.35 lakh maximum. Dropping an activity is a decision for you.</li>
          </ul>
        </div>
        <div className="card p-5">
          <h2 className="font-serif text-2xl">Open risks</h2>
          <ul className="mt-3 space-y-3">
            {trip.risks.slice(0, 4).map((risk) => (
              <li key={risk.id}>
                <p className="font-medium">{risk.title}</p>
                <p className="text-sm leading-6 text-ink/75">{risk.body}</p>
              </li>
            ))}
          </ul>
          <Link href="/research" className="mt-3 inline-block text-sm text-sea underline">
            All risks, questions and sources
          </Link>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-paper px-3 py-2">
      <dt className="text-xs uppercase tracking-wide text-ink/50">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
