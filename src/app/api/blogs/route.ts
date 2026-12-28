import { NextResponse } from "next/server";
import { getAllBlogs } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  const posts = await getAllBlogs();
  return NextResponse.json({ posts }, { headers: { "Cache-Control": "no-store" } });
}
