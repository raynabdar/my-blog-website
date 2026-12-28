import { NextRequest, NextResponse } from "next/server";
import { adjustRecommendation } from "@/lib/content";
import { checkRateLimit, getClientIp, isValidSlug } from "@/lib/security";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ slug: string }> };

export async function POST(req: NextRequest, context: RouteContext) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`recommend:${ip}`, 40, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: "Invalid post slug." }, { status: 400 });
  }

  let delta: 1 | -1 = 1;
  try {
    const body = (await req.json()) as { action?: string };
    if (body.action === "remove") delta = -1;
  } catch {
    delta = 1;
  }

  const recommendations = await adjustRecommendation(slug, delta);
  if (recommendations === null) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  return NextResponse.json({ slug, recommendations });
}
