import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { getAudioTracks } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Records",
  description: "Audio records and music tracks published directly from public/audio/.",
  alternates: { canonical: "/records" },
};

export default async function RecordsPage() {
  const tracks = await getAudioTracks();

  return (
    <>
      <PageHeader
        title="Records."
        description="Audio tracks loaded straight from public/audio/. Push new files to GitHub to publish them live."
      />
      <MusicPlayer tracks={tracks} standalone />
    </>
  );
}
