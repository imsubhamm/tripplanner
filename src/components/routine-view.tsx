"use client";

import { routineDays, type RoutineKind } from "@/data/routine";

const kindLabel: Record<RoutineKind, string> = {
  flight: "Flight",
  move: "Go",
  see: "Do",
  eat: "Eat",
  rest: "Free",
  sleep: "Sleep",
  watch: "Check",
};

export function RoutineView() {
  return (
    <div className="space-y-5">
      <header>
        <h1 id="routine-top" className="scroll-mt-4 font-serif text-4xl">
          18–28 February
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          The clock for the booked flights. Thursday 18 February is the Kolkata airport night, because 6E 1631 leaves at 01:10.
          Ha Long is Saturday. Ninh Binh is Sunday. Hoi An is Monday evening and ends at 19:00. Times already in the itinerary stay as ranges.
          The 22:10 airport arrival is the usual three hours before an international flight, not a booked taxi.
        </p>
      </header>
      <nav className="flex gap-2 overflow-x-auto pb-1" aria-label="Jump to a day">
        <a href="#routine-top" className="shrink-0 rounded-full border border-sea bg-sea px-3 py-1.5 text-sm text-paper">
          All days
        </a>
        {routineDays.map((day) => (
          <a
            key={day.id}
            href={`#${day.id}`}
            className="shrink-0 rounded-full border border-line bg-card px-3 py-1.5 text-sm"
          >
            {day.weekday.slice(0, 3)} {day.date.replace(" Feb", "")}
          </a>
        ))}
      </nav>
      <ol className="space-y-4">
        {routineDays.map((day) => (
          <li key={day.id} id={day.id} className="card scroll-mt-4 p-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-sea">
                  {day.weekday} · {day.date}
                </p>
                <h2 className="font-serif text-2xl">{day.title}</h2>
              </div>
              <p className="text-sm text-ink/60">{day.place}</p>
            </div>
            <ol className="mt-4 space-y-0">
              {day.slots.map((slot) => (
                <li key={`${day.id}-${slot.time}-${slot.title}`} className="grid grid-cols-[7.25rem_1fr] gap-3 border-t border-line py-3 first:border-t-0">
                  <p className="pt-0.5 text-sm font-medium leading-5 text-sea">{slot.time}</p>
                  <div>
                    <p className="text-sm">
                      <span className={`mr-2 badge badge-${slot.kind}`}>{kindLabel[slot.kind]}</span>
                      <span className="font-medium">{slot.title}</span>
                    </p>
                    <p className="mt-1 text-sm leading-6 text-ink/80">{slot.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  );
}

