import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { NewsletterSection } from "@/components/sections/NewsletterSection";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Subscribe to quiet engineering dispatches on AI web apps, SaaS architecture, and product craft.",
  alternates: { canonical: "/newsletter" },
};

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
