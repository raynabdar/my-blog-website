import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createCalBooking, getCalEventType } from "@/lib/cal";
import {
  getContactToEmail,
  getNewsletterFromEmail,
  isResendEmailConfigured,
  sendResendEmail,
} from "@/lib/resend";
import { checkRateLimit, getClientIp, isValidEmail, isValidIsoDate, sanitizeText } from "@/lib/security";

export const dynamic = "force-dynamic";

const ALLOWED_FALLBACK_SLOTS = new Set(["10:00 UTC", "13:00 UTC", "16:00 UTC", "19:00 UTC", "Email only"]);

function buildMailto(params: {
  to: string;
  name: string;
  email: string;
  topic: string;
  date: string;
  timeSlot: string;
  notes: string;
}): string {
  const subject = `Project brief: ${params.topic}`;
  const body = [
    `Name: ${params.name}`,
    `Email: ${params.email}`,
    `Topic: ${params.topic}`,
    `Preferred date: ${params.date || "TBD"}`,
    `Preferred time: ${params.timeSlot || "Email only"}`,
    "",
    params.notes,
  ].join("\n");
  const safe = (value: string) =>
    value.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, "");
  return `mailto:${safe(params.to)}?subject=${encodeURIComponent(safe(subject))}&body=${encodeURIComponent(safe(body))}`;
}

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

  const to = getContactToEmail();
  const mailto = buildMailto({
    to,
    name,
    email,
    topic,
    date: date || "TBD",
    timeSlot: timeSlot || (startIso ? startIso : "Email only"),
    notes,
  });

  if (!isResendEmailConfigured()) {
    if (calSynced) {
      return NextResponse.json(
        {
          booked: true,
          calSynced,
          reference: (calUid || randomUUID()).slice(0, 8),
          date: date || "TBD",
          timeSlot: timeSlot || (startIso ? startIso : "Email only"),
        },
        { status: 201 }
      );
    }

    return NextResponse.json({
      booked: false,
      fallback: "mailto",
      mailto,
      to,
    });
  }

  const emailed = await sendResendEmail({
    from: getNewsletterFromEmail(),
    to,
    reply_to: email,
    subject: `Project brief from ${name}: ${topic}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      `Preferred date: ${date || "TBD"}`,
      `Preferred time: ${timeSlot || (startIso ? startIso : "Email only")}`,
      calSynced ? `Cal.com booking: ${calUid || "confirmed"}` : "Cal.com booking: not created",
      "",
      notes,
    ].join("\n"),
  });

  if (!emailed) {
    if (calSynced) {
      return NextResponse.json(
        {
          booked: true,
          calSynced,
          reference: (calUid || randomUUID()).slice(0, 8),
          date: date || "TBD",
          timeSlot: timeSlot || (startIso ? startIso : "Email only"),
        },
        { status: 201 }
      );
    }

    return NextResponse.json(
      {
        error: "Unable to send your brief right now. You can email it directly instead.",
        fallback: "mailto",
        mailto,
        to,
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      booked: true,
      calSynced,
      emailed: true,
      reference: (calUid || randomUUID()).slice(0, 8),
      date: date || "TBD",
      timeSlot: timeSlot || (startIso ? startIso : "Email only"),
    },
    { status: 201 }
  );
}
