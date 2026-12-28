import { NextRequest, NextResponse } from "next/server";
import { getBlogBySlug } from "@/lib/content";
import { isValidSlug } from "@/lib/security";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_req: NextRequest, context: RouteContext) {
  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: "Invalid post slug." }, { status: 400 });
  }
  const post = await getBlogBySlug(slug);
  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }
  return NextResponse.json({ post }, { headers: { "Cache-Control": "no-store" } });
}
