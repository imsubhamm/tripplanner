import { DayGraphView } from "@/components/day-graph-view";
import { daySheets } from "@/lib/day-plan";
import { Suspense } from "react";

export function generateStaticParams() {
  return daySheets.map((sheet) => ({ day: sheet.day }));
}

export default function DayPage({ params }: { params: Promise<{ day: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm">Opening the day…</p>}>
      <DayRoute params={params} />
    </Suspense>
  );
}

async function DayRoute({ params }: { params: Promise<{ day: string }> }) {
  const { day } = await params;
  return <DayGraphView day={day} />;
}
