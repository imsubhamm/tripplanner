"use client";

import dynamic from "next/dynamic";

const HanoiDay1View = dynamic(() => import("@/components/hanoi-day1-view").then((mod) => mod.HanoiDay1View), {
  ssr: false,
  loading: () => <p className="hanoi-boot">Loading the Hanoi map…</p>,
});

export function HanoiDay1Loader() {
  return <HanoiDay1View />;
}
