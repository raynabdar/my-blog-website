import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { getAudioTracks } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Records",
  description: "Audio records and music tracks by Rayn Abdar.",
  alternates: { canonical: "/records" },
};

export default async function RecordsPage() {
  const tracks = await getAudioTracks();

  return (
    <>
      <PageHeader
        title="Records."
        description="Selected audio tracks and recordings."
      />
      <MusicPlayer tracks={tracks} standalone />
    </>
  );
}
