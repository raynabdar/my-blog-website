import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book a Call",
  description: "Book a call with Rayn Abdar or send a project brief. Contact: hey@raynabdar.me.",
  path: "/contact",
});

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
