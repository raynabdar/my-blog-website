import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Newsletter",
  description: "Subscribe to quiet engineering dispatches from Rayn Abdar.",
  path: "/newsletter",
});

export default function NewsletterPage() {
  return (
    <>
      <PageHeader
        title="Newsletter."
        description="Occasional field notes on building fast AI software, shipping solo products, and lessons worth keeping."
      />
      <NewsletterSection standalone />
    </>
  );
}
