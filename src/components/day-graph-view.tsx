"use client";

import {
  choicesFor,
  clock,
  daySheets,
  droppedRequired,
  lockFor,
  sheetFor,
  slotLabel,
  slotOrder,
  toggleChoice,
  viewChoice,
  type ChoiceView,
  type DayChoice,
} from "@/lib/day-plan";
import type { DayLock } from "@/lib/types";
import Link from "next/link";
import { useState } from "react";
import { ExternalLink } from "./ui";
import { useTrip } from "./trip-context";

export function DayIndex() {
  const { trip } = useTrip();
  const locks = trip.dayLocks ?? [];

  return (
    <div className="space-y-5">
      <header className="max-w-3xl">
        <p className="text-sm text-clay">The whole trip</p>
        <h1 className="mt-1 font-serif text-4xl md:text-5xl">Ten days</h1>
        <p className="mt-3 text-sm leading-6">
          Open a day. Each part of the day lists the options in order. Pick one. The other one comes off. Flights and
          hotel times stay put.
        </p>
      </header>
      <ol className="space-y-3">
        {daySheets.map((sheet, index) => {
          const lock = lockFor(locks, sheet.day);
          const picked = choicesFor(sheet.day).filter((item) => lock.selected.includes(item.id));
          const plan = choicesFor(sheet.day).filter((item) => item.recommended);
          return (
            <li key={sheet.day}>
              <Link href={`/plan/${sheet.day}`} className="card block p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs tracking-[0.14em] uppercase text-sea">
                    {index + 1} · {sheet.weekday} {sheet.date} · {sheet.place}
                    {lock.locked ? " · locked" : ""}
                  </p>
                </div>
                <h2 className="mt-1 font-serif text-2xl">{sheet.title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink/80">{sheet.leash}</p>
                <p className="mt-3 text-sm">
                  {picked.length > 0
                    ? `On the day: ${picked.map((item) => item.title).join(" · ")}`
                    : `Original plan: ${plan.map((item) => item.title).join(" · ")}`}
                </p>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function DayGraphView({ day }: { day: string }) {
  const sheet = sheetFor(day);
  const { trip, setDayLocks, updateDayLock } = useTrip();
  const locks = trip.dayLocks ?? [];
  const [note, setNote] = useState("");
  if (!sheet) {
    return (
      <div>
        <p>That day is not on this trip.</p>
        <Link href="/plan" className="text-sea underline">
          Back to the ten days
        </Link>
      </div>
    );
  }

  const lock = lockFor(locks, day);
  const choices = choicesFor(day);
  const index = daySheets.findIndex((item) => item.day === day);
  const previous = daySheets[index - 1];
  const next = daySheets[index + 1];
  const missing = droppedRequired(day, locks);
  const bookings = choices.filter((item) => lock.selected.includes(item.id) && item.bookUrl);
  const shut = choices.filter((item) => item.blocked);

  function onPick(item: DayChoice) {
    const result = toggleChoice(item, locks);
    setDayLocks(result.locks);
    setNote(result.note);
  }

  return (
    <div className="space-y-5 pb-28">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {daySheets.map((item, itemIndex) => {
          const itemLock = lockFor(locks, item.day);
          const active = item.day === day;
          return (
            <Link
              key={item.day}
              href={`/plan/${item.day}`}
              className={`shrink-0 rounded-full border px-3 py-1 text-sm ${active ? "border-sea bg-sea text-paper" : "border-line bg-card"}`}
            >
              {itemIndex + 1} {item.weekday.slice(0, 3)}
              {itemLock.locked ? " · locked" : ""}
            </Link>
          );
        })}
      </div>

      <header>
        <p className="text-sm text-clay">
          Day {index + 1} of 10 · {sheet.place}
        </p>
        <h1 className="mt-1 font-serif text-4xl md:text-5xl">
          {sheet.weekday} {sheet.date}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-6">{sheet.leash}</p>
      </header>

      {note ? <p className="rounded-2xl border border-[#e7cbb8] bg-[#fbf3ec] px-4 py-3 text-sm text-clay">{note}</p> : null}

      {slotOrder.map((slot) => {
        const items = choices.filter((item) => item.slot === slot && !item.blocked);
        if (items.length === 0) return null;
        return (
          <section key={slot}>
            <h2 className="text-xs tracking-[0.14em] uppercase text-sea">{slotLabel[slot]}</h2>
            <ol className="mt-2 space-y-2">
              {items.map((item) => (
                <li key={item.id}>
                  <ChoiceCard item={item} locks={locks} dayLocked={lock.locked} onPick={onPick} />
                </li>
              ))}
            </ol>
          </section>
        );
      })}

      {shut.length > 0 ? (
        <section>
          <h2 className="text-xs tracking-[0.14em] uppercase text-ink/50">Shut</h2>
          <ol className="mt-2 space-y-2">
            {shut.map((item) => (
              <li key={item.id}>
                <ChoiceCard item={item} locks={locks} dayLocked={lock.locked} onPick={onPick} />
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {lock.locked ? (
        <section className="card p-5">
          <p className="text-sm text-sea">Locked</p>
          <h2 className="mt-1 font-serif text-2xl">This is the day you are taking</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {lock.selected.map((id) => {
              const item = choices.find((choice) => choice.id === id);
              if (!item) return null;
              return (
                <li key={id}>
                  {clock(item.start)}–{clock(item.end)} · {item.title}
                </li>
              );
            })}
          </ul>
          {missing.length > 0 ? (
            <p className="mt-3 text-sm leading-6 text-clay">
              Still off this day: {missing.map((item) => item.title).join(", ")}. The original plan keeps{" "}
              {missing.length === 1 ? "it" : "them"}.
            </p>
          ) : (
            <p className="mt-3 text-sm leading-6">The original plan for this day is all on.</p>
          )}
          {bookings.length > 0 ? (
            <div className="mt-4 space-y-2">
              <p className="text-sm font-medium">Open these when you are ready to pay</p>
              {bookings.map((item) => (
                <p key={item.id}>
                  <ExternalLink href={item.bookUrl ?? ""}>{item.bookLabel ?? item.title}</ExternalLink>
                </p>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm">Nothing new to pay on this day. The flight or the hotel is already in.</p>
          )}
          <p className="mt-3 text-xs text-ink/60">Press Save edits in the header to keep the lock on this computer.</p>
        </section>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <p className="text-sm">
            {lock.selected.length} picked
            {missing.length > 0 ? ` · ${missing.length} from the original plan still off` : ""}
          </p>
          <div className="flex flex-wrap gap-2">
            {previous ? (
              <Link href={`/plan/${previous.day}`} className="soft-button">
                Previous
              </Link>
            ) : (
              <Link href="/plan" className="soft-button">
                All days
              </Link>
            )}
            {lock.locked ? (
              <button type="button" className="soft-button" onClick={() => updateDayLock(day, { locked: false })}>
                Unlock
              </button>
            ) : (
              <button
                type="button"
                className="rounded-full bg-sea px-4 py-2 text-sm text-paper"
                onClick={() => updateDayLock(day, { locked: true, selected: lock.selected })}
              >
                Lock and go
              </button>
            )}
            {next ? (
              <Link href={`/plan/${next.day}`} className="soft-button">
                Next day
              </Link>
            ) : (
              <Link href="/plan" className="soft-button">
                All days
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChoiceCard({
  item,
  locks,
  dayLocked,
  onPick,
}: {
  item: DayChoice;
  locks: DayLock[];
  dayLocked: boolean;
  onPick: (item: DayChoice) => void;
}) {
  const view = viewChoice(item, locks);
  const interactive = !dayLocked && view.status !== "anchor" && view.status !== "closed";
  const selected = view.status === "selected";
  const body = (
    <div className="grid gap-2 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
      <p className="text-sm font-medium text-sea">
        {clock(item.start)}–{clock(item.end)}
      </p>
      <div>
        <p className="text-sm">
          <StatusBadge view={view} recommended={item.recommended} />
          <span className="font-medium">{item.title}</span>
        </p>
        <p className="mt-1 text-sm leading-6 text-ink/80">{item.detail}</p>
        <ChoiceNote view={view} warn={item.warn} />
      </div>
    </div>
  );
  const frame = `card p-4 ${selected ? "border-sea" : ""} ${view.status === "closed" ? "opacity-70" : ""}`;

  if (!interactive) return <article className={frame}>{body}</article>;

  return (
    <button type="button" onClick={() => onPick(item)} className={`${frame} w-full text-left`}>
      {body}
    </button>
  );
}

function StatusBadge({ view, recommended }: { view: ChoiceView; recommended?: boolean }) {
  if (view.status === "anchor") return <span className="mr-2 badge badge-flight">Already set</span>;
  if (view.status === "selected") return <span className="mr-2 badge badge-checkout_quote">On the day</span>;
  if (view.status === "closed") return <span className="mr-2 badge badge-planning_estimate">Shut</span>;
  if (view.status === "replaces") return <span className="mr-2 badge badge-watch">Takes one off</span>;
  if (recommended) return <span className="mr-2 badge badge-published_rate">Original plan</span>;
  return <span className="mr-2 badge badge-planning_estimate">Option</span>;
}

function ChoiceNote({ view, warn }: { view: ChoiceView; warn?: string }) {
  if (view.status === "closed") return <p className="mt-2 text-sm text-ink/60">{view.because}</p>;
  if (view.status === "replaces") {
    return (
      <p className="mt-2 text-sm text-clay">Choosing this removes {view.removes.map((item) => item.title).join(", ")}.</p>
    );
  }
  if (view.status === "open" && warn) return <p className="mt-2 text-sm text-clay">{warn}</p>;
  return null;
}
