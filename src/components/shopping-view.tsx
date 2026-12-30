"use client";

import { packingPlan } from "@/data/packing";
import { packIdFromShopId, packingOf, shoppingFromPacking } from "@/lib/packing";
import type { ShopItem } from "@/lib/types";
import Link from "next/link";
import { useTrip } from "./trip-context";

export function ShoppingView() {
  const { trip, updatePackItem } = useTrip();
  const packing = packingOf(trip, packingPlan);
  const packBuys = shoppingFromPacking(packing.items);
  const boughtFromPack = packing.items.filter((item) => item.status === "have" || item.status === "packed");

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-4xl">Still to buy</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          This page now follows the{" "}
          <Link href="/packing" className="text-sea underline">
            packing list
          </Link>
          . Mark an item <strong>I have to buy</strong> there, and it appears here. After you buy it, mark it bought.
          That sets the packing status to <strong>I have it</strong>.
        </p>
      </header>
      <Section
        title="Need to purchase"
        empty="Nothing is marked as need to purchase. Open Packing and mark what you still have to buy."
        items={packBuys}
        action="I bought this"
        onMove={(id) => {
          const packId = packIdFromShopId(id);
          if (packId) updatePackItem(packId, { status: "have" });
        }}
      />
      <section>
        <h2 className="font-serif text-2xl">
          Already bought or already owned
          <span className="ml-2 text-base text-ink/50">{boughtFromPack.length}</span>
        </h2>
        {boughtFromPack.length === 0 ? (
          <p className="mt-3 text-sm text-ink/70">Nothing from the packing list is marked as owned yet.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {boughtFromPack.map((item) => (
              <li key={item.id} className="card p-4">
                <p className="font-medium">{item.name}</p>
                <p className="mt-1 text-sm leading-6 text-ink/80">{item.detail}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Section({
  title,
  empty,
  items,
  action,
  onMove,
}: {
  title: string;
  empty: string;
  items: ShopItem[];
  action: string;
  onMove: (id: string) => void;
}) {
  return (
    <section>
      <h2 className="font-serif text-2xl">
        {title}
        <span className="ml-2 text-base text-ink/50">{items.length}</span>
      </h2>
      {items.length === 0 ? (
        <p className="mt-3 text-sm text-ink/70">{empty}</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {items.map((item) => (
            <li key={item.id} className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="mt-1 text-sm leading-6 text-ink/80">{item.detail}</p>
              </div>
              <button type="button" className="soft-button shrink-0" onClick={() => onMove(item.id)}>
                {action}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
