import { DanangDay22Loader } from "@/components/danang-day22-loader";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Da Nang 22 Feb route map",
  description: "Monday 22 February 2027 route from Da Nang airport to Sandy Beach Non Nuoc Resort, then An Thuong and Hoi An.",
};

export default function DanangDay22Page() {
  return (
    <Suspense fallback={<p className="hanoi-boot">Loading the Da Nang map…</p>}>
      <DanangDay22Loader />
    </Suspense>
  );
}
