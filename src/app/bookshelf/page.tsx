import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { BookshelfSection } from "@/components/sections/BookshelfSection";

export const metadata: Metadata = {
  title: "Bookshelf",
  description: "Books that shaped how Rayn Abdar designs systems, writes software, and builds products.",
  alternates: { canonical: "/bookshelf" },
};

export default function BookshelfPage() {
  return (
    <>
      <PageHeader
        title="Books worth keeping close."
        description="Tap any spine to pull it off the shelf and inspect the cover."
      />
      <BookshelfSection standalone />
    </>
  );
}
