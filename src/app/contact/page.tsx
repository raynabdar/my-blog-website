import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Rayn Abdar about AI web apps, SaaS product builds, and engineering collaborations.",
  alternates: { canonical: "/contact" },
};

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
