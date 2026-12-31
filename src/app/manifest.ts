import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} — Portfolio`,
    short_name: PROFILE.handle,
    description:
      `${PROFILE.name} (@${PROFILE.handle}), also known as ${PROFILE.aliases.join(", ")}. Co-founder and CTO of Qorlif and Founder and CEO of Miux Studio. Contact: ${PROFILE.email}.`,
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
  };
}
