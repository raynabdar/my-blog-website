import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp, isValidEmail, sanitizeText } from "@/lib/security";
import {
  getNewsletterFromEmail,
  getNewsletterSubscriberCount,
  invalidateNewsletterCountCache,
  isNewsletterStoreConfigured,
  sendResendEmail,
  subscribeResendContact,
  unsubscribeResendContact,
} from "@/lib/resend";
import { PROFILE, SITE_URL } from "@/data/portfolio";

export const dynamic = "force-dynamic";

const UNCONFIGURED_ERROR =
  "Newsletter signup is temporarily unavailable. Please try again later or email hey@raynabdar.me.";

async function sendWelcomeEmail(to: string): Promise<boolean> {
  return sendResendEmail({
    from: getNewsletterFromEmail(),
    to,
    subject: `Welcome to ${PROFILE.handle}'s dispatches`,
    text: `Thanks for subscribing to ${PROFILE.name}'s newsletter.\n\nExpect quiet notes when new builds or essays go live at ${SITE_URL}.\n`,
  });
}

export async function GET() {
  const count = await getNewsletterSubscriberCount();
  return NextResponse.json(
    { count },
    { headers: { "Cache-Control": "public, max-age=30, stale-while-revalidate=60" } }
  );
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`newsletter:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many attempts. Please try again shortly." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // Honeypot check to block automated bots silently.
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ subscribed: true }, { status: 201 });
  }

  const email = sanitizeText(body.email, 254).toLowerCase();
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (!isNewsletterStoreConfigured()) {
    return NextResponse.json({ error: UNCONFIGURED_ERROR }, { status: 503 });
  }

  try {
    const result = await subscribeResendContact(email);
    if (result === "error") {
      return NextResponse.json(
        { error: "Unable to save subscription right now. Please try again later." },
        { status: 502 }
      );
    }

    if (result === "already") {
      const count = await getNewsletterSubscriberCount();
      return NextResponse.json({
        subscribed: true,
        alreadySubscribed: true,
        count,
      });
    }

    invalidateNewsletterCountCache();
    const emailSent = await sendWelcomeEmail(email);
    const count = await getNewsletterSubscriberCount();

    return NextResponse.json(
      { subscribed: true, emailSent, count },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to save subscription right now. Please try again later." },
      { status: 502 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`newsletter-unsub:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: "Too many attempts. Please try again shortly." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const email = sanitizeText(body.email, 254).toLowerCase();
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (!isNewsletterStoreConfigured()) {
    return NextResponse.json({ error: UNCONFIGURED_ERROR }, { status: 503 });
  }

  try {
    const ok = await unsubscribeResendContact(email);
    if (!ok) {
      return NextResponse.json(
        { error: "Unable to update subscription right now. Please try again later." },
        { status: 502 }
      );
    }

    invalidateNewsletterCountCache();
    const count = await getNewsletterSubscriberCount();
    return NextResponse.json({ unsubscribed: true, count });
  } catch {
    return NextResponse.json(
      { error: "Unable to update subscription right now. Please try again later." },
      { status: 502 }
    );
  }
}
