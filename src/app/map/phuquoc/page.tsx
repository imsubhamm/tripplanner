import { PhuQuocLoader } from "@/components/phuquoc-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Phu Quoc places map",
  description: "Phu Quoc planning map with routed distances for Grand World, VinWonders, Safari, Starfish Beach, Sunset Town, and the south-island harbour.",
};

export default function PhuQuocPage() {
  return (
    <Suspense fallback={<p className="hanoi-boot">Loading the Phu Quoc map…</p>}>
      <PhuQuocLoader />
    </Suspense>
  );
}
