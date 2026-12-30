import { loadPhuQuocRoutes } from "@/lib/phuquoc-route-load";
import { connection } from "next/server";

export async function GET() {
  await connection();
  try {
    const payload = await loadPhuQuocRoutes();
    const routed = payload.legs.filter((leg) => leg.profiles.walking || leg.profiles.driving).length;
    return Response.json(payload, {
      headers: {
        "Cache-Control": routed > 0 ? "private, max-age=300" : "no-store",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Routing failed";
    return Response.json({ ok: false, error: message }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
