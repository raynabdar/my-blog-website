import { NextRequest, NextResponse } from "next/server";
import { getCalAvailableSlots, isCalConfigured } from "@/lib/cal";
import { checkRateLimit, getClientIp, isValidIsoDate, sanitizeText } from "@/lib/security";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`cal-slots:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  const rawDate = sanitizeText(req.nextUrl.searchParams.get("date"), 16);
  const rawTz = sanitizeText(req.nextUrl.searchParams.get("timeZone"), 64) || "UTC";

  const date = isValidIsoDate(rawDate) ? rawDate : new Date().toISOString().slice(0, 10);
  const timeZone = /^[A-Za-z0-9_+\-\/]+$/.test(rawTz) ? rawTz : "UTC";

  if (!isCalConfigured()) {
    return NextResponse.json(
      { configured: false, source: "fallback", eventType: null, slots: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const result = await getCalAvailableSlots(date, timeZone);
  return NextResponse.json(
    {
      configured: true,
      source: result.source,
      eventType: result.eventType,
      slots: result.slots,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
