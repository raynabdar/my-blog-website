import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} — Portfolio`,
    short_name: PROFILE.handle,
    description:
      "AI-powered web apps, SaaS products, engineering blogs, records, and contact information by Rayn Abdar.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
  };
}
