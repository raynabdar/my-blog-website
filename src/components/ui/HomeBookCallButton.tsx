"use client";

import { useRouter } from "next/navigation";
import { BookACallButton } from "@/components/ui/BookACallButton";

export function HomeBookCallButton() {
  const router = useRouter();

  return (
    <BookACallButton
      label="BOOK A CALL"
      hoverLabel="Let's talk!"
      badgeText="YOU"
      avatarSrc="/images/me.jpeg"
      avatarAlt="Rayn Abdar"
      onBookCall={() => router.push("/contact")}
      className="w-full sm:w-auto"
    />
  );
}
