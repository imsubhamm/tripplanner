"use client";

import { useEffect, useState } from "react";

export interface PlacePhotoStop {
  wikiTitle?: string;
  photoUrl?: string;
  photoCredit?: string;
}

export function PlacePhoto({ stop }: { stop: PlacePhotoStop }) {
  const [src, setSrc] = useState<string | null>(stop.photoUrl ?? null);
  const [credit, setCredit] = useState(stop.photoCredit ?? "");
  const [status, setStatus] = useState<"loading" | "ready" | "none">(stop.wikiTitle ? "loading" : stop.photoUrl ? "ready" : "none");

  useEffect(() => {
    if (!stop.wikiTitle) return;
    const controller = new AbortController();
    const title = encodeURIComponent(stop.wikiTitle.replace(/ /g, "_"));
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("missing");
        return (await response.json()) as { thumbnail?: { source?: string } };
      })
      .then((data) => {
        const thumb = data.thumbnail?.source;
        if (!thumb) {
          setStatus(stop.photoUrl ? "ready" : "none");
          return;
        }
        setSrc(thumb);
        setCredit("Wikimedia Commons via Wikipedia");
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setStatus(stop.photoUrl ? "ready" : "none");
      });
    return () => controller.abort();
  }, [stop.photoUrl, stop.wikiTitle]);

  if (status === "loading") return <p className="hanoi-popup-note">Looking up a photo…</p>;
  if (status === "none" || !src) return <p className="hanoi-popup-note">No photo available for this stop.</p>;
  return (
    <figure>
      {/* Wikimedia and the hotel site are remote photos; next/image would need a remote allow-list. */}
      <img src={src} alt="" onError={() => setStatus("none")} />
      {credit ? <figcaption>{credit}</figcaption> : null}
    </figure>
  );
}
