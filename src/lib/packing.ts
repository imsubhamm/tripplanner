import type { PackItem, PackStatus, PackWho, PackingPlan, ShopItem, Trip } from "@/lib/types";

export const PACK_STATUSES: { id: PackStatus; label: string }[] = [
  { id: "buy", label: "I have to buy" },
  { id: "have", label: "I have it" },
  { id: "packed", label: "I put it in the bag" },
  { id: "skip", label: "I don't need it" },
];

export const PACK_WHO_LABEL: Record<PackWho, string> = {
  you: "You",
  wife: "Wife",
  shared: "Shared",
};

export function packingOf(trip: Trip, fallback: PackingPlan): PackingPlan {
  if (trip.packing && Array.isArray(trip.packing.items) && trip.packing.items.length > 0) {
    const savedIds = new Set(trip.packing.items.map((item) => item.id));
    const missing = fallback.items.filter((item) => !savedIds.has(item.id));
    const savedDays = Array.isArray(trip.packing.days) ? trip.packing.days : [];
    const dayIds = new Set(savedDays.map((day) => day.dayId));
    return {
      items: [...trip.packing.items, ...missing],
      days: savedDays.length > 0 ? [...savedDays, ...fallback.days.filter((day) => !dayIds.has(day.dayId))] : fallback.days,
    };
  }
  return fallback;
}

export function packingCounts(items: PackItem[]) {
  const active = items.filter((item) => item.status !== "skip");
  return {
    total: items.length,
    unmarked: items.filter((item) => item.status == null).length,
    buy: items.filter((item) => item.status === "buy").length,
    have: items.filter((item) => item.status === "have").length,
    packed: items.filter((item) => item.status === "packed").length,
    skip: items.filter((item) => item.status === "skip").length,
    stillOpen: active.filter((item) => item.status !== "packed").length,
  };
}

export function shoppingFromPacking(items: PackItem[]): ShopItem[] {
  return items
    .filter((item) => item.status === "buy")
    .map((item) => ({
      id: `pack-shop-${item.id}`,
      name: `${PACK_WHO_LABEL[item.who]} · ${item.name}${item.qty > 1 ? ` × ${item.qty}` : ""}`,
      detail: item.detail,
      status: "buy" as const,
    }));
}

export function packIdFromShopId(shopId: string) {
  return shopId.startsWith("pack-shop-") ? shopId.slice("pack-shop-".length) : null;
}
