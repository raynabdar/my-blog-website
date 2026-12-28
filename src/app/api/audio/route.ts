import { NextResponse } from "next/server";
import { getAudioTracks } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  const tracks = await getAudioTracks();
  return NextResponse.json({ tracks }, { headers: { "Cache-Control": "no-store" } });
}
