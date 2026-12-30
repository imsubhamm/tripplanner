"use client";

import { formatInr, summarize } from "@/lib/money";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useTrip } from "./trip-context";

const links = [
  ["/", "Overview"],
  ["/progress", "Progress"],
  ["/flights", "Flights"],
  ["/hotels", "Hotels"],
  ["/activities", "Activities"],
  ["/itinerary", "Itinerary"],
  ["/map/hanoi-day1", "Hanoi map"],
  ["/map/danang-day22", "22 Feb map"],
  ["/map/phuquoc", "Phu Quoc map"],
  ["/plan", "Days"],
  ["/routine", "Routine"],
  ["/packing", "Packing"],
  ["/shopping", "Shopping"],
  ["/budget", "Budget"],
  ["/checklist", "Checklist"],
  ["/research", "Research"],
];

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const mapRoute = pathname.startsWith("/map");
  const { trip, dirty, saving, message, save, reset } = useTrip();
  const summary = summarize(trip);
  const gap = formatInr(Math.abs(summary.remainingToMax));
  const tone = summary.overMax
    ? `Trip total ${formatInr(summary.planning)} · ${gap} over the ₹2.35 lakh max`
    : summary.underTarget
      ? `Trip total ${formatInr(summary.planning)} · under the ₹2.25 lakh target`
      : `Trip total ${formatInr(summary.planning)} · inside the ₹2.35 lakh max`;

  return (
    <div className={mapRoute ? "map-shell flex h-dvh flex-col overflow-hidden" : "min-h-full"}>
      <header className="no-print border-b border-line bg-sea-deep text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-gold">Two adults · Kolkata departure</p>
            <Link href="/" className="font-serif text-3xl leading-none">
              Vietnam trip planner
            </Link>
            <p className="mt-1 text-sm text-paper/80">19–28 February 2027 · 9 nights · flights on Trip.com</p>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <p className={`rounded-full px-3 py-1 text-sm ${summary.overMax ? "bg-clay text-paper" : "bg-ok text-paper"}`}>
              {tone}
            </p>
            <div className="flex gap-2">
              <button type="button" className="header-button" onClick={() => void save()} disabled={saving}>
                {saving ? "Saving…" : dirty ? "Save edits" : "Saved"}
              </button>
              <button type="button" className="header-button" onClick={() => void reset()} disabled={saving}>
                Reset research
              </button>
            </div>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-3">
          {links.map(([href, label]) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link key={href} href={href} className={`nav-link ${active ? "nav-link-active" : ""}`}>
                {label}
              </Link>
            );
          })}
        </nav>
      </header>
      {mapRoute ? (
        <div className="map-stage min-h-0 flex-1">{children}</div>
      ) : (
        <div className="mx-auto max-w-6xl px-4 py-6">
          <p className="mb-5 text-sm text-ink/70">{message}</p>
          {children}
        </div>
      )}
    </div>
  );
}
