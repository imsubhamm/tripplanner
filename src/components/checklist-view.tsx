"use client";

import { bookingProgress } from "@/lib/progress";
import type { CheckItem } from "@/lib/types";
import Link from "next/link";
import { ExternalLink } from "./ui";
import { useTrip } from "./trip-context";

const refundCopy = {
  yes: "Refundable if you meet the cutoff",
  no: "Not refundable",
  partial: "Refundable with a fee",
  unknown: "Read the fare before you pay",
};

export function ChecklistView() {
  const { trip, updateCheck } = useTrip();
  const { booked, total, percent } = bookingProgress(trip);
  const groups = [...new Set(trip.checklist.map((item) => item.group))];
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-4xl">Booking checklist</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          {booked.length} of {total} are booked, which is {percent}%. Status and notes save with the rest of the trip. The{" "}
          <Link href="/progress" className="text-sea underline">
            progress page
          </Link>{" "}
          reads these same statuses. Refund labels describe the published rule.
        </p>
      </header>
      {groups.map((group) => (
        <section key={group}>
          <h2 className="font-serif text-2xl">{group}</h2>
          <ul className="mt-3 space-y-3">
            {trip.checklist.filter((item) => item.group === group).map((item) => (
              <li key={item.id} className="card p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{item.task}</p>
                    <p className="mt-1 text-sm text-clay">{refundCopy[item.refundable]}</p>
                    <p className="mt-1 text-sm leading-6">{item.deadline}</p>
                  </div>
                  <select
                    className="rounded-lg border border-line bg-paper px-2 py-1 text-sm"
                    value={item.status}
                    onChange={(event) =>
                      updateCheck(item.id, { status: event.target.value as CheckItem["status"] })
                    }
                  >
                    <option value="not_started">Not started</option>
                    <option value="researching">Researching</option>
                    <option value="ready_to_book">Ready to book</option>
                    <option value="booked">Booked</option>
                  </select>
                </div>
                <p className="mt-2 text-sm">
                  <ExternalLink href={item.url}>{item.url ? "Source" : "No link"}</ExternalLink>
                </p>
                <label className="field mt-2">
                  <span>Note</span>
                  <input value={item.notes} onChange={(event) => updateCheck(item.id, { notes: event.target.value })} />
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
