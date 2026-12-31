import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AmbientMusic } from "@/components/ui/AmbientMusic";
import { BackgroundVeil } from "@/components/ui/BackgroundVeil";
import { PROFILE, SITE_URL } from "@/data/portfolio";
import { DEFAULT_OG_IMAGE, personJsonLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} (@${PROFILE.handle}) — ${PROFILE.role}`,
    template: `%s · ${PROFILE.handle}`,
  },
  description: PROFILE.bio,
  applicationName: `${PROFILE.handle} portfolio`,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "technology",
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: PROFILE.name,
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.bio,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} (@${PROFILE.handle})`,
    description: PROFILE.bio,
    creator: `@${PROFILE.handle}`,
    images: [DEFAULT_OG_IMAGE.url],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="me" href={PROFILE.socials.x} />
        <link rel="me" href={PROFILE.socials.github} />
        <link rel="me" href={PROFILE.socials.linkedin} />
      </head>
      <body className="relative flex min-h-screen flex-col bg-black font-sans text-[15px] leading-relaxed text-[#ededed]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c"),
          }}
        />
        <BackgroundVeil />
        <AmbientMusic />
        <a
          href="#main"
          className="fixed top-2 -left-[9999px] z-50 bg-[#ededed] px-2.5 py-1.5 font-mono text-xs text-[#0a0a0a] focus:left-4"
        >
          Skip to content
        </a>
        <div className="site-shell relative z-10 mx-auto w-full max-w-[760px] flex-1 px-4 pt-3 pb-12 sm:px-6 sm:pt-4 sm:pb-14">
          <Header />
          <main id="main">{children}</main>
        </div>
        <div className="relative z-[1] w-full">
          <Footer />
        </div>
      </body>
    </html>
  );
}
