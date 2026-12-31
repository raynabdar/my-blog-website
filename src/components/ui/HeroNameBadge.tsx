"use client";

import { useEffect, useState } from "react";

interface HeroNameBadgeProps {
  name: string;
  handle: string;
  aliases?: string[];
  avatarSrc?: string;
  initialUnlocked?: boolean;
}

const COOKIE_NAME = "rayn_avatar_unlocked";

function readCookieUnlocked(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie.split(";").some((part) => part.trim() === `${COOKIE_NAME}=1`);
}

function persistUnlockedCookie() {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE_NAME}=1; path=/; max-age=31536000; SameSite=Lax${secure}`;
}

export function HeroNameBadge({
  name,
  handle,
  aliases = [],
  avatarSrc = "/images/me.jpeg",
  initialUnlocked = false,
}: HeroNameBadgeProps) {
  const [unlocked, setUnlocked] = useState(initialUnlocked);

  useEffect(() => {
    if (!unlocked && readCookieUnlocked()) {
      setUnlocked(true);
    }
  }, [unlocked]);

  const handleUnlock = () => {
    if (unlocked) return;
    setUnlocked(true);
    persistUnlockedCookie();
  };

  return (
    <div className="mb-5 flex items-center gap-3.5 sm:gap-4">
      <div
        onMouseEnter={handleUnlock}
        onFocus={handleUnlock}
        tabIndex={0}
        role="img"
        aria-label={`${name} portrait`}
        className={`h-14 w-14 shrink-0 overflow-hidden rounded-[14px] border outline-none transition-all duration-500 sm:h-16 sm:w-16 ${
          unlocked
            ? "border-[#ededed]/40 grayscale-0 brightness-100 contrast-100"
            : "border-[#3a3a3e] grayscale brightness-75 contrast-90"
        }`}
      >
        <img
          src={avatarSrc}
          alt={name}
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#ededed] sm:text-[40px]">
            {name}
          </h1>
          <span className="font-mono text-[12.5px] font-normal text-[#737373] sm:text-[13px]">
            @{handle}
          </span>
        </div>
        {aliases.length > 0 ? (
          <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#737373] sm:text-[11.5px]">
            Also known as {aliases.join(" · ")}
          </p>
        ) : null}
      </div>
    </div>
  );
}
