import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createCalBooking, getCalEventType } from "@/lib/cal";
import { checkRateLimit, getClientIp, isValidEmail, isValidIsoDate, sanitizeText } from "@/lib/security";
import { readJsonFile, writeJsonFile } from "@/lib/storage";
import type { CallBooking } from "@/types/portfolio";

export const dynamic = "force-dynamic";

const INQUIRIES_FILE = "inquiries.json";
const ALLOWED_FALLBACK_SLOTS = new Set(["10:00 UTC", "13:00 UTC", "16:00 UTC", "19:00 UTC", "Email only"]);

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`contact:${ip}`, 8, 60_000)) {
    return NextResponse.json({ error: "Too many submissions. Please try again in a minute." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // Honeypot field for bot filtering.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ booked: true }, { status: 201 });
  }

  const name = sanitizeText(body.name, 100);
  const email = sanitizeText(body.email, 254).toLowerCase();
  const topic = sanitizeText(body.topic, 80) || "Product build";
  const date = sanitizeText(body.date, 20);
  const timeSlot = sanitizeText(body.timeSlot, 40);
  const startIso = sanitizeText(body.startIso, 40);
  const rawTz = sanitizeText(body.timeZone, 64) || "UTC";
  const timeZone = /^[A-Za-z0-9_+\-\/]+$/.test(rawTz) ? rawTz : "UTC";
  const notes = sanitizeText(body.notes, 2000);

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (date && !isValidIsoDate(date)) {
    return NextResponse.json({ error: "Please select a valid date." }, { status: 400 });
  }
  if (notes.length < 10) {
    return NextResponse.json({ error: "Please share a short note (at least 10 characters)." }, { status: 400 });
  }

  let calUid: string | undefined;
  let calSynced = false;

  if (startIso && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(startIso)) {
    const eventType = await getCalEventType();
    if (eventType) {
      const calRes = await createCalBooking({
        eventTypeId: eventType.id,
        startIso,
        name,
        email,
        timeZone,
        notes: `${topic} — ${notes}`,
      });
      if (calRes.ok) {
        calSynced = true;
        calUid = calRes.bookingUid;
      }
    }
  } else if (timeSlot && !ALLOWED_FALLBACK_SLOTS.has(timeSlot)) {
    return NextResponse.json({ error: "Please select a valid time slot." }, { status: 400 });
  }

  const booking: CallBooking = {
    id: calUid || randomUUID(),
    name,
    email,
    topic,
    date: date || "TBD",
    timeSlot: timeSlot || (startIso ? startIso : "Email only"),
    notes,
    createdAt: new Date().toISOString(),
  };

  const existing = await readJsonFile<CallBooking[]>(INQUIRIES_FILE, []);
  try {
    await writeJsonFile(INQUIRIES_FILE, [booking, ...existing]);
  } catch {
    // Still return success if Cal.com confirmed the booking.
    if (!calSynced) {
      return NextResponse.json({ error: "Unable to save request right now." }, { status: 500 });
    }
  }

  return NextResponse.json(
    {
      booked: true,
      calSynced,
      reference: booking.id.slice(0, 8),
      date: booking.date,
      timeSlot: booking.timeSlot,
    },
    { status: 201 }
  );
}
