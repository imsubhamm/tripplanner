"use client";

import { ExternalLink } from "./ui";
import { useTrip } from "./trip-context";

export function ResearchView() {
  const { trip } = useTrip();
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-serif text-4xl">Sources, risks and open questions</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6">
          Current risks and the remaining open items. Prices in INR use USD/INR {trip.rates.usdInr}, USD/VND{" "}
          {trip.rates.vndPerUsd.toLocaleString("en-IN")} and USD/THB {trip.rates.thbPerUsd}.
        </p>
      </header>
      <NoteList title="Risks" notes={trip.risks} />
      <NoteList title="Unresolved questions" notes={trip.questions} />
      <NoteList title="Sources and research notes" notes={trip.sources} />
    </div>
  );
}

function NoteList({
  title,
  notes,
}: {
  title: string;
  notes: { id: string; title: string; body: string; url?: string }[];
}) {
  return (
    <section>
      <h2 className="font-serif text-3xl">{title}</h2>
      <ul className="mt-3 space-y-3">
        {notes.map((note) => (
          <li key={note.id} className="card p-4">
            <h3 className="font-medium">{note.title}</h3>
            <p className="mt-1 text-sm leading-6">{note.body}</p>
            {note.url ? (
              <p className="mt-2 text-sm">
                <ExternalLink href={note.url}>{note.url}</ExternalLink>
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
