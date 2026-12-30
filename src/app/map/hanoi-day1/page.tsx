import { HanoiDay1Loader } from "@/components/hanoi-day1-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Hanoi Day 1 route map",
  description: "Friday 19 February 2027 walking and Grab route from Alley Garden Hotel around Hoan Kiem.",
};

export default function HanoiDay1Page() {
  return (
    <Suspense fallback={<p className="hanoi-boot">Loading the Hanoi map…</p>}>
      <HanoiDay1Loader />
    </Suspense>
  );
}
