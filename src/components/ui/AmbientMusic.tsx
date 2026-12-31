"use client";

import { useEffect, useRef, useState } from "react";

const TRACK_SRC = "/ambient/forest-ambience.mp3";
const TARGET_VOLUME = 0.18;
const FADE_MS = 1500;
const MUTE_KEY = "ambient-muted";
export const SITE_MEDIA_EVENT = "site-media-change";

function readMuted(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}

function writeMuted(muted: boolean) {
  try {
    window.localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {
    // Ignore storage restrictions.
  }
}

function isAmbient(node: EventTarget | null): boolean {
  return node instanceof HTMLMediaElement && node.dataset.ambient === "true";
}

function otherMediaPlaying(): boolean {
  return [...document.querySelectorAll("audio, video")].some((node) => {
    const media = node as HTMLMediaElement;
    return media.dataset.ambient !== "true" && !media.paused && !media.ended;
  });
}

export function AmbientMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number>(0);
  const startedRef = useRef(false);
  const duckedRef = useRef(false);
  const mutedRef = useRef(false);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const initialMuted = readMuted();
    mutedRef.current = initialMuted;
    setMuted(initialMuted);
    setReady(true);
    audio.volume = 0;
    audio.dataset.ambient = "true";

    const cancelFade = () => {
      if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
      fadeRef.current = 0;
    };

    const fadeTo = (target: number, onDone?: () => void) => {
      cancelFade();
      const from = audio.volume;
      const started = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - started) / FADE_MS));
        audio.volume = Math.min(1, Math.max(0, from + (target - from) * progress));
        if (progress < 1) {
          fadeRef.current = requestAnimationFrame(step);
          return;
        }
        fadeRef.current = 0;
        onDone?.();
      };
      fadeRef.current = requestAnimationFrame(step);
    };

    const startPlayback = async () => {
      if (mutedRef.current || duckedRef.current) return;
      try {
        if (audio.paused) await audio.play();
        startedRef.current = true;
        fadeTo(TARGET_VOLUME);
      } catch {
        startedRef.current = false;
      }
    };

    const pauseWithFade = () => {
      fadeTo(0, () => {
        audio.pause();
      });
    };

    const onEnded = () => {
      audio.currentTime = 0;
      if (!mutedRef.current && !duckedRef.current) {
        void startPlayback();
      }
    };

    const onTimeUpdate = () => {
      if (!audio.duration || mutedRef.current || duckedRef.current) return;
      const remaining = audio.duration - audio.currentTime;
      if (remaining <= FADE_MS / 1000 && audio.volume > 0.02) {
        fadeTo(0);
      }
    };

    const unlock = () => {
      if (startedRef.current || mutedRef.current) return;
      void startPlayback();
    };

    const duck = () => {
      duckedRef.current = true;
      pauseWithFade();
    };

    const unduck = () => {
      if (otherMediaPlaying()) return;
      duckedRef.current = false;
      if (!mutedRef.current) void startPlayback();
    };

    const onMediaPlay = (event: Event) => {
      if (isAmbient(event.target)) return;
      if (event.target instanceof HTMLMediaElement) duck();
    };

    const onMediaStop = (event: Event) => {
      if (isAmbient(event.target)) return;
      if (event.target instanceof HTMLMediaElement) unduck();
    };

    const onCustomMedia = (event: Event) => {
      const detail = (event as CustomEvent<{ playing?: boolean }>).detail;
      if (detail?.playing) duck();
      else unduck();
    };

    audio.addEventListener("ended", onEnded);
    audio.addEventListener("timeupdate", onTimeUpdate);
    document.addEventListener("play", onMediaPlay, true);
    document.addEventListener("pause", onMediaStop, true);
    document.addEventListener("ended", onMediaStop, true);
    window.addEventListener(SITE_MEDIA_EVENT, onCustomMedia);

    const unlockEvents: Array<keyof WindowEventMap> = ["pointerdown", "keydown", "scroll", "touchstart"];
    unlockEvents.forEach((name) => window.addEventListener(name, unlock, { passive: true }));

    if (!initialMuted) void startPlayback();

    return () => {
      cancelFade();
      audio.pause();
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      document.removeEventListener("play", onMediaPlay, true);
      document.removeEventListener("pause", onMediaStop, true);
      document.removeEventListener("ended", onMediaStop, true);
      window.removeEventListener(SITE_MEDIA_EVENT, onCustomMedia);
      unlockEvents.forEach((name) => window.removeEventListener(name, unlock));
    };
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    writeMuted(next);
    if (!audio) return;
    if (next) {
      audio.pause();
      audio.volume = 0;
      return;
    }
    if (!duckedRef.current) {
      audio.volume = 0;
      void audio
        .play()
        .then(() => {
          startedRef.current = true;
          const started = performance.now();
          const step = (now: number) => {
            const progress = Math.min(1, Math.max(0, (now - started) / FADE_MS));
            audio.volume = Math.min(1, Math.max(0, TARGET_VOLUME * progress));
            if (progress < 1) fadeRef.current = requestAnimationFrame(step);
          };
          fadeRef.current = requestAnimationFrame(step);
        })
        .catch(() => {
          startedRef.current = false;
        });
    }
  };

  return (
    <>
      <audio ref={audioRef} src={TRACK_SRC} preload="auto" data-ambient="true" />
      {ready ? (
        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? "Unmute ambient music" : "Mute ambient music"}
          className="fixed right-3 bottom-3 z-40 border border-[#303034] bg-black/80 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#a1a1a1] transition-colors hover:border-[#ededed] hover:text-[#ededed]"
        >
          {muted ? "sound off" : "sound on"}
        </button>
      ) : null}
    </>
  );
}
