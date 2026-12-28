import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackgroundVeil } from "@/components/ui/BackgroundVeil";
import { PROFILE, SITE_URL } from "@/data/portfolio";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} (@${PROFILE.handle}) — AI Product & Software Engineer`,
    template: `%s · ${PROFILE.handle}`,
  },
  description:
    "Rayn Abdar (@raynabdar) is a software developer building AI-powered web apps, SaaS products, developer tools, and fast minimal interfaces.",
  applicationName: `${PROFILE.handle} portfolio`,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "technology",
  keywords: [
    "Rayn Abdar",
    "raynabdar",
    "AI software developer",
    "Next.js engineer",
    "TypeScript",
    "SaaS builder",
    "LLM pipelines",
    "full-stack developer portfolio",
  ],
  alternates: { canonical: "/" },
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
    url: SITE_URL,
    siteName: PROFILE.name,
    title: `${PROFILE.name} — AI Product & Software Engineer`,
    description:
      "Software developer building AI-powered web apps, SaaS products, developer tools, and clean monochrome interfaces.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} (@${PROFILE.handle})`,
    description:
      "Building AI-powered web apps, SaaS products, and developer tools with TypeScript and Next.js.",
    creator: `@${PROFILE.handle}`,
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: PROFILE.name,
      alternateName: PROFILE.handle,
      jobTitle: PROFILE.role,
      url: SITE_URL,
      email: `mailto:${PROFILE.email}`,
      sameAs: [PROFILE.socials.github, PROFILE.socials.x, PROFILE.socials.linkedin],
      knowsAbout: [
        "TypeScript",
        "Next.js",
        "React",
        "Artificial Intelligence",
        "LLM Workflows",
        "SaaS Architecture",
        "Web Security",
      ],
    },
    {
      "@type": "WebSite",
      name: `${PROFILE.name} — Portfolio`,
      url: SITE_URL,
      description:
        "Portfolio, projects, startups, experience, realtime engineering blogs, journals, records, and newsletter of Rayn Abdar.",
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="relative flex min-h-screen flex-col bg-[#0b0b0c] font-sans text-[15px] leading-relaxed text-[#ededed]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <BackgroundVeil />
        <a
          href="#main"
          className="fixed top-2 -left-[9999px] z-50 bg-[#ededed] px-2.5 py-1.5 font-mono text-xs text-[#0a0a0a] focus:left-4"
        >
          Skip to content
        </a>
        <div className="relative z-10 mx-auto w-full max-w-[760px] flex-1 px-4 pt-3 pb-12 sm:px-6 sm:pt-4 sm:pb-14">
          <Header />
          <main id="main">{children}</main>
        </div>
        <div className="relative z-10 w-full">
          <Footer />
        </div>
      </body>
    </html>
  );
}
