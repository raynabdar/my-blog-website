import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp, isValidEmail, sanitizeText } from "@/lib/security";
import { readJsonFile, writeJsonFile } from "@/lib/storage";
import { PROFILE, SITE_URL } from "@/data/portfolio";
import type { NewsletterSubscriber } from "@/types/portfolio";

export const dynamic = "force-dynamic";

const NEWSLETTER_FILE = "newsletter.json";

async function sendWelcomeEmail(to: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.NEWSLETTER_FROM_EMAIL?.trim() || `${PROFILE.name} <${PROFILE.email}>`;
  if (!apiKey) return false;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        subject: `Welcome to ${PROFILE.handle}'s dispatches`,
        text: `Thanks for subscribing to ${PROFILE.name}'s newsletter.\n\nExpect quiet notes when new builds or essays go live at ${SITE_URL}.\n`,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function GET() {
  const subscribers = await readJsonFile<NewsletterSubscriber[]>(NEWSLETTER_FILE, []);
  return NextResponse.json(
    { count: Array.isArray(subscribers) ? subscribers.length : 0 },
    { headers: { "Cache-Control": "no-store" } }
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

  const subscribers = await readJsonFile<NewsletterSubscriber[]>(NEWSLETTER_FILE, []);
  const exists = subscribers.some((sub) => sub.email === email);
  if (exists) {
    return NextResponse.json({
      subscribed: true,
      alreadySubscribed: true,
      count: subscribers.length,
    });
  }

  const next: NewsletterSubscriber[] = [
    ...subscribers,
    { email, subscribedAt: new Date().toISOString() },
  ];

  try {
    await writeJsonFile(NEWSLETTER_FILE, next);
  } catch {
    return NextResponse.json({ error: "Unable to save subscription right now." }, { status: 500 });
  }

  const emailSent = await sendWelcomeEmail(email);

  return NextResponse.json(
    { subscribed: true, emailSent, count: next.length },
    { status: 201 }
  );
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

  const subscribers = await readJsonFile<NewsletterSubscriber[]>(NEWSLETTER_FILE, []);
  const filtered = subscribers.filter((sub) => sub.email !== email);
  await writeJsonFile(NEWSLETTER_FILE, filtered);

  return NextResponse.json({ unsubscribed: true, count: filtered.length });
}
