"use client";

import dynamic from "next/dynamic";

const DanangDay22View = dynamic(() => import("@/components/danang-day22-view").then((mod) => mod.DanangDay22View), {
  ssr: false,
  loading: () => <p className="hanoi-boot">Loading the Da Nang map…</p>,
});

export function DanangDay22Loader() {
  return <DanangDay22View />;
}
