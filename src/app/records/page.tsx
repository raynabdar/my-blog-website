import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { getAudioTracks } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Records",
  description: "Audio records and music tracks by Rayn Abdar.",
  path: "/records",
});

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
