"use client";

import { allowanceCash, dayCashTotal, formatInr } from "@/lib/money";
import { useTrip } from "./trip-context";

export function ItineraryView() {
  const { trip } = useTrip();
  const days = dayCashTotal(trip);
  const allowance = allowanceCash(trip);
  const aligned = days === allowance;

  return (
    <div className="space-y-5">
      <header>
        <h1 className="font-serif text-4xl">19–28 February 2027</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          Land Hanoi 05:20, leave Hanoi 07:30, leave Phu Quoc 16:50. Ha Long is Saturday. Ninh Binh is Sunday.
          Da Nang is 22–24 Feb, then Hoi An on Monday and Ba Na on Tuesday. Maison starts 24 Feb.
          Da Nang to Phu Quoc is VJ719 on 24 Feb, 09:55–11:40.
        </p>
        <p className={`mt-2 text-sm ${aligned ? "text-ok" : "text-clay"}`}>
          Day-by-day cash notes total {formatInr(days)}. Food plus local transport currently total{" "}
          {formatInr(allowance)}. Airport transfers are separate and are not inside these daily figures.
          {aligned ? " The two match." : " They differ because a budget line was edited."}
        </p>
      </header>
      <ol className="space-y-4">
        {trip.days.map((day, index) => (
          <li key={day.id} className="card grid gap-4 p-5 md:grid-cols-[9rem_1fr]">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-sea">Day {index + 1}</p>
              <p className="font-serif text-2xl leading-tight">{day.weekday}</p>
              <p className="text-sm">{day.date}</p>
              <p className="mt-2 text-sm text-ink/60">{day.base}</p>
            </div>
            <div>
              <h2 className="font-serif text-2xl">{day.title}</h2>
              <div className="mt-3 grid gap-3 text-sm leading-6 md:grid-cols-3">
                <Block label="Morning" text={day.morning} />
                <Block label="Afternoon" text={day.afternoon} />
                <Block label="Evening" text={day.evening} />
              </div>
              <dl className="mt-4 grid gap-2 text-sm md:grid-cols-2">
                <Mini label="Travel time" text={day.travel} />
                <Mini label="How long the activity takes" text={day.duration} />
                <Mini label="Meals" text={day.meals} />
                <Mini label="Hotel" text={day.hotel} />
                <Mini label="Cash this day, both of you" text={`${formatInr(day.cashInr)} from the food and local-transport allowances`} />
                <Mini label="Book before you go" text={day.booking} />
              </dl>
              <p className="mt-3 rounded-xl bg-clay/10 px-3 py-2 text-sm leading-6">
                <span className="font-medium">Watch: </span>
                {day.risk}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Block({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl bg-paper p-3">
      <p className="text-xs uppercase tracking-wide text-ink/45">{label}</p>
      <p className="mt-1">{text}</p>
    </div>
  );
}

function Mini({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-ink/45">{label}</dt>
      <dd>{text}</dd>
    </div>
  );
}
