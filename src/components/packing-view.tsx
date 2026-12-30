"use client";

import { packingPlan } from "@/data/packing";
import { PACK_STATUSES, PACK_WHO_LABEL, packingCounts, packingOf } from "@/lib/packing";
import type { PackItem, PackStatus, PackWho } from "@/lib/types";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useTrip } from "./trip-context";

const whoFilters: { id: "all" | PackWho; label: string }[] = [
  { id: "all", label: "Both of you" },
  { id: "you", label: "You" },
  { id: "wife", label: "Wife" },
  { id: "shared", label: "Shared" },
];

export function PackingView() {
  const { trip, updatePackItem, addPackItem, removePackItem, updatePackDay } = useTrip();
  const packing = packingOf(trip, packingPlan);
  const [who, setWho] = useState<"all" | PackWho>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "open" | PackStatus>("all");
  const [dayId, setDayId] = useState(packing.days[0]?.dayId ?? "d1");
  const counts = packingCounts(packing.items);
  const day = packing.days.find((item) => item.dayId === dayId) ?? packing.days[0];

  const visible = useMemo(() => {
    return packing.items.filter((item) => {
      if (who !== "all" && item.who !== who) return false;
      if (statusFilter === "open") return item.status == null || item.status === "buy" || item.status === "have";
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      return true;
    });
  }, [packing.items, who, statusFilter]);

  const categories = [...new Set(visible.map((item) => item.category))];
  const dayItems = packing.items.filter(
    (item) => item.days.includes(day?.dayId ?? "") && item.status !== "skip",
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-4xl">What goes in the bag</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          This list is for both of you, planned from the 19–28 February days. Nothing is marked as already owned.
          Open each item and choose one of the four statuses. If you mark <strong>I have to buy</strong>, that item
          also appears on the{" "}
          <Link href="/shopping" className="text-sea underline">
            Shopping
          </Link>{" "}
          page. Press Save edits after you change things.
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-5">
          <Stat label="Still unmarked" value={String(counts.unmarked)} />
          <Stat label="Have to buy" value={String(counts.buy)} />
          <Stat label="Have it" value={String(counts.have)} />
          <Stat label="In the bag" value={String(counts.packed)} />
          <Stat label="Do not need" value={String(counts.skip)} />
        </dl>
      </header>

      <section className="card p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl">Each day, what to wear</h2>
            <p className="mt-1 text-sm text-ink/70">
              Change the outfit text if you pack differently. The bag list under the day follows the same plan.
            </p>
          </div>
          <label className="field">
            <span>Day</span>
            <select value={day?.dayId} onChange={(event) => setDayId(event.target.value)}>
              {packing.days.map((item) => (
                <option key={item.dayId} value={item.dayId}>
                  {item.date} · {item.title}
                </option>
              ))}
            </select>
          </label>
        </div>
        {day ? (
          <div className="mt-4 space-y-3">
            <p className="text-sm leading-6">
              <strong>
                {day.weekday} {day.date}.
              </strong>{" "}
              {day.weather}
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              <DayField label="You wear" value={day.wearYou} onChange={(wearYou) => updatePackDay(day.dayId, { wearYou })} />
              <DayField label="Wife wears" value={day.wearWife} onChange={(wearWife) => updatePackDay(day.dayId, { wearWife })} />
              <DayField label="Your spare" value={day.spareYou} onChange={(spareYou) => updatePackDay(day.dayId, { spareYou })} />
              <DayField label="Wife’s spare" value={day.spareWife} onChange={(spareWife) => updatePackDay(day.dayId, { spareWife })} />
            </div>
            <DayField label="Carry that day" value={day.carry} onChange={(carry) => updatePackDay(day.dayId, { carry })} />
            <DayField label="Laundry or packing" value={day.laundry} onChange={(laundry) => updatePackDay(day.dayId, { laundry })} />
            <DayField label="Note" value={day.notes} onChange={(notes) => updatePackDay(day.dayId, { notes })} />
            <div>
              <h3 className="font-medium">Things this day uses</h3>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {dayItems.map((item) => (
                  <li key={item.id} className="rounded-xl border border-line bg-paper px-3 py-2 text-sm">
                    <span className="text-ink/60">{PACK_WHO_LABEL[item.who]} · </span>
                    {item.name}
                    {item.qty > 1 ? ` × ${item.qty}` : ""}
                    <span className="mt-1 block text-xs text-ink/60">
                      {item.status ? PACK_STATUSES.find((status) => status.id === item.status)?.label : "Not marked yet"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {whoFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`soft-button ${who === filter.id ? "bg-sea text-paper" : ""}`}
              onClick={() => setWho(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            ["all", "Every item"],
            ["open", "Still to sort"],
            ["buy", "Have to buy"],
            ["have", "Have it"],
            ["packed", "In the bag"],
            ["skip", "Do not need"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`soft-button ${statusFilter === id ? "bg-sea text-paper" : ""}`}
              onClick={() => setStatusFilter(id as typeof statusFilter)}
            >
              {label}
            </button>
          ))}
        </div>

        {categories.map((category) => (
          <section key={category}>
            <h2 className="font-serif text-2xl">{category}</h2>
            <ul className="mt-3 space-y-3">
              {visible
                .filter((item) => item.category === category)
                .map((item) => (
                  <PackRow
                    key={item.id}
                    item={item}
                    onStatus={(status) => updatePackItem(item.id, { status })}
                    onChange={(patch) => updatePackItem(item.id, patch)}
                    onRemove={item.custom ? () => removePackItem(item.id) : undefined}
                  />
                ))}
            </ul>
          </section>
        ))}
      </section>

      <AddItemForm onAdd={addPackItem} />
    </div>
  );
}

function PackRow({
  item,
  onStatus,
  onChange,
  onRemove,
}: {
  item: PackItem;
  onStatus: (status: PackStatus) => void;
  onChange: (patch: Partial<PackItem>) => void;
  onRemove?: () => void;
}) {
  return (
    <li className="card p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-clay">{PACK_WHO_LABEL[item.who]}</p>
          <p className="font-medium">
            {item.name}
            {item.qty > 1 ? ` × ${item.qty}` : ""}
          </p>
          <p className="mt-1 text-sm leading-6 text-ink/80">{item.detail}</p>
        </div>
        {onRemove ? (
          <button type="button" className="soft-button" onClick={onRemove}>
            Remove
          </button>
        ) : null}
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <label className="field">
          <span>Name</span>
          <input value={item.name} onChange={(event) => onChange({ name: event.target.value })} />
        </label>
        <label className="field">
          <span>How many</span>
          <input
            inputMode="numeric"
            value={item.qty}
            onChange={(event) => onChange({ qty: Number(event.target.value) || 1 })}
          />
        </label>
      </div>
      <label className="field mt-2">
        <span>Why it is on the list</span>
        <input value={item.detail} onChange={(event) => onChange({ detail: event.target.value })} />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        {PACK_STATUSES.map((status) => (
          <button
            key={status.id}
            type="button"
            className={`soft-button ${item.status === status.id ? "bg-sea text-paper" : ""}`}
            onClick={() => onStatus(status.id)}
          >
            {status.label}
          </button>
        ))}
      </div>
    </li>
  );
}

function DayField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea
        className="min-h-20 rounded-lg border border-line bg-white px-2 py-2 text-sm text-ink"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function AddItemForm({ onAdd }: { onAdd: (item: Omit<PackItem, "id" | "status" | "custom">) => void }) {
  const [name, setName] = useState("");
  const [who, setWho] = useState<PackWho>("shared");
  const [qty, setQty] = useState("1");
  const [detail, setDetail] = useState("");

  return (
    <section className="card p-5">
      <h2 className="font-serif text-2xl">Add something we missed</h2>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <label className="field">
          <span>Item</span>
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label className="field">
          <span>Who</span>
          <select value={who} onChange={(event) => setWho(event.target.value as PackWho)}>
            <option value="you">You</option>
            <option value="wife">Wife</option>
            <option value="shared">Shared</option>
          </select>
        </label>
        <label className="field">
          <span>How many</span>
          <input value={qty} onChange={(event) => setQty(event.target.value)} />
        </label>
        <label className="field">
          <span>Note</span>
          <input value={detail} onChange={(event) => setDetail(event.target.value)} />
        </label>
      </div>
      <button
        type="button"
        className="soft-button mt-3"
        onClick={() => {
          if (!name.trim()) return;
          onAdd({
            name: name.trim(),
            detail: detail.trim() || "Added by you.",
            category: "Added by you",
            who,
            qty: Number(qty) || 1,
            days: [],
          });
          setName("");
          setDetail("");
          setQty("1");
        }}
      >
        Add to the bag list
      </button>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-card px-3 py-2">
      <dt className="text-xs text-ink/60">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
