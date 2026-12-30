"use client";

import dynamic from "next/dynamic";

const PhuQuocView = dynamic(() => import("@/components/phuquoc-view").then((mod) => mod.PhuQuocView), {
  ssr: false,
  loading: () => <p className="hanoi-boot">Loading the Phu Quoc map…</p>,
});

export function PhuQuocLoader() {
  return <PhuQuocView />;
}
