"use client";

import { ProgressView } from "@/components/progress-view";

export default function ProgressPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="font-serif text-4xl">Plan progress</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          Still to book comes first. Already booked follows. Change a status or a price here, then press Save edits. Plan price is the allowance. Booked price is the confirmed quote.
        </p>
      </header>
      <ProgressView detailed />
    </div>
  );
}
