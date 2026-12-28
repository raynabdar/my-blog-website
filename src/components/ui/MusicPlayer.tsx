"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Track } from "@/types/portfolio";

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

interface MusicPlayerProps {
  tracks: Track[];
  standalone?: boolean;
}

export function MusicPlayer({ tracks, standalone = false }: MusicPlayerProps) {
  const [playlistOpen, setPlaylistOpen] = useState(true);
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = tracks[trackIdx] ?? null;

  const switchTrack = useCallback(
    (nextIdx: number, autoPlay: boolean) => {
      if (tracks.length === 0) return;
      const normalized = (nextIdx + tracks.length) % tracks.length;
      setTrackIdx(normalized);
      setElapsed(0);
      setDuration(0);
      setIsPlaying(autoPlay);
    },
    [tracks.length]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track) return;
    audio.load();
    if (isPlaying) {
      void audio.play().catch(() => setIsPlaying(false));
    }
  }, [track, isPlaying]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !track) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <section id="records" aria-label="Records" className={standalone ? "" : "mb-12"}>
      {!standalone && (
        <div className="mb-3.5 flex items-baseline justify-between gap-3">
          <h2 className="font-mono text-[13px] font-medium lowercase tracking-wide text-[#737373]">
            records
          </h2>
          <Link
            href="/records"
            className="font-mono text-[11.5px] text-[#737373] transition-colors hover:text-[#ededed]"
          >
            open page -&gt;
          </Link>
        </div>
      )}

      <div
        role="region"
        aria-label="Audio records player"
        className="surface-card rounded-[14px] border border-[#262626] px-4 py-4"
      >
        {!track ? (
          <div className="py-4 text-center">
            <p className="text-[14px] font-medium text-[#ededed]">No audio records uploaded yet.</p>
            <p className="mt-1.5 font-mono text-[12px] text-[#737373]">
              Push .mp3, .wav, .ogg, .m4a, or .flac files into public/audio/ on GitHub to make them live here.
            </p>
          </div>
        ) : (
          <>
            <audio
              ref={audioRef}
              src={track.src}
              preload="metadata"
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
              onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime || 0)}
              onEnded={() => switchTrack(trackIdx + 1, true)}
            />

            <div className="mb-2.5 flex items-baseline justify-between gap-3">
              <div className="flex min-w-0 items-baseline gap-2 overflow-hidden">
                <span className="truncate text-[14px] font-medium text-[#ededed]">{track.title}</span>
                <span className="whitespace-nowrap text-[12.5px] text-[#a1a1a1]">{track.artist}</span>
              </div>
              <span className="shrink-0 rounded-[7px] border border-[#2a2a2e] bg-[#161618]/80 px-2 py-0.5 font-mono text-[11px] text-[#a1a1a1]">
                {isPlaying ? "[playing]" : "[ready]"}
              </span>
            </div>

            <div
              onClick={(e) => {
                const audio = audioRef.current;
                if (!audio || !duration) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                audio.currentTime = ratio * duration;
                setElapsed(ratio * duration);
              }}
              title="Seek"
              className="mb-3 h-[4px] w-full cursor-pointer overflow-hidden rounded-full bg-[#2a2a2e]"
            >
              <div
                className="h-full rounded-full bg-[#ededed] transition-all duration-150"
                style={{ width: duration > 0 ? `${Math.min(100, (elapsed / duration) * 100)}%` : "0%" }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[11.5px] tabular-nums text-[#a1a1a1]">
                {formatTime(elapsed)} / {formatTime(duration)}
              </span>

              <div className="flex items-center gap-2 font-mono text-[12px] text-[#a1a1a1]">
                <button
                  type="button"
                  onClick={() => switchTrack(trackIdx - 1, isPlaying)}
                  className="cursor-pointer rounded-[8px] px-2 py-1 transition-colors hover:bg-[#1f1f24] hover:text-[#ededed]"
                >
                  [prev]
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="cursor-pointer rounded-[8px] border border-[#2e2e34] bg-[#18181c]/90 px-2.5 py-1 text-[#ededed] transition-colors hover:border-[#ededed]"
                >
                  {isPlaying ? "[pause]" : "[play]"}
                </button>
                <button
                  type="button"
                  onClick={() => switchTrack(trackIdx + 1, isPlaying)}
                  className="cursor-pointer rounded-[8px] px-2 py-1 transition-colors hover:bg-[#1f1f24] hover:text-[#ededed]"
                >
                  [skip]
                </button>
                <button
                  type="button"
                  onClick={() => setPlaylistOpen((o) => !o)}
                  className="cursor-pointer rounded-[8px] px-2 py-1 transition-colors hover:bg-[#1f1f24] hover:text-[#ededed]"
                >
                  {playlistOpen ? "[hide]" : "[playlist]"}
                </button>
              </div>
            </div>

            <div className="collapse-panel" data-open={playlistOpen ? "true" : "false"}>
              <div className="collapse-inner">
                <div className="mt-3 border-t border-[#262626]/80 pt-2.5">
                  {tracks.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => switchTrack(i, true)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-[9px] px-2.5 py-1.5 text-left text-[12.5px] transition-colors hover:bg-[#1f1f24]/85 hover:text-[#ededed] ${
                        i === trackIdx ? "bg-[#1a1a1f]/80 font-medium text-[#ededed]" : "text-[#a1a1a1]"
                      }`}
                    >
                      <span>{t.title} — {t.artist}</span>
                      <span className="font-mono text-[11px] text-[#737373]">{t.filename}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
