import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Book a Call",
  description:
    "Book a 30-minute call via Cal.com or send a project brief for AI web apps, SaaS product builds, and engineering collaborations.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Let's make something useful."
        description="Pick a live Cal.com slot or send a short note for select builds, AI integrations, and engineering collaborations."
      />
      <ContactSection />
    </>
  );
}
