import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contact Rayn Abdar about AI product builds and engineering collaborations. Email: hey@raynabdar.me.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Let's make something useful."
        description="For select builds, AI integrations, and engineering collaborations, reach out by email."
      />
      <ContactSection />
    </>
  );
}
