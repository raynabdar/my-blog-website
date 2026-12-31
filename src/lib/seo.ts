import type { Metadata } from "next";
import { PROFILE, SITE_URL } from "@/data/portfolio";

export const DEFAULT_OG_IMAGE = {
  url: "/images/me.jpeg",
  width: 460,
  height: 460,
  alt: `${PROFILE.name} (@${PROFILE.handle})`,
};

export const SITE_DESCRIPTION = PROFILE.bio;

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = path === "/" ? `${PROFILE.name} (@${PROFILE.handle})` : title;

  return {
    title: path === "/" ? { absolute: `${fullTitle} — ${PROFILE.role}` } : title,
    description,
    authors: [{ name: PROFILE.name, url: SITE_URL }],
    creator: PROFILE.name,
    publisher: PROFILE.name,
    keywords: [
      PROFILE.name,
      PROFILE.handle,
      ...PROFILE.aliases,
      "Miux Studio",
      "Qorlif",
      "Wefix.codes",
      "CLOI",
      "HeyTrua",
      "Webfrel",
      "Keybird",
      ...keywords,
    ],
    alternates: { canonical: path },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: PROFILE.name,
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: `@${PROFILE.handle}`,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export function personJsonLd() {
  const organizations = [
    { name: "Qorlif", url: "https://qorlif.tech" },
    { name: "Miux Studio", url: "https://miux.studio" },
    { name: "Wefix.codes", url: "https://wefix.codes" },
    { name: "CLOI" },
    { name: "HeyTrua" },
    { name: "Webfrel" },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.name,
        alternateName: [PROFILE.handle, ...PROFILE.aliases],
        url: SITE_URL,
        image: `${SITE_URL}/images/me.jpeg`,
        email: PROFILE.email,
        jobTitle: PROFILE.role,
        description: PROFILE.bio,
        worksFor: organizations.map((org) => ({
          "@type": "Organization",
          name: org.name,
          ...(org.url ? { url: org.url } : {}),
        })),
        sameAs: [PROFILE.socials.x, PROFILE.socials.github, PROFILE.socials.linkedin],
      },
      ...organizations.map((org) => ({
        "@type": "Organization",
        name: org.name,
        ...(org.url ? { url: org.url } : {}),
        founder: { "@id": `${SITE_URL}/#person` },
      })),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: `${PROFILE.name} — Portfolio`,
        url: SITE_URL,
        description: PROFILE.bio,
        inLanguage: "en-US",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };
}
