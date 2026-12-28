import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { BlogsBrowser } from "@/components/sections/BlogsBrowser";
import { getAllBlogs } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Engineering essays, code snippets, and architecture diagrams on science, tech, nanotech, and hardware.",
  alternates: { canonical: "/blogs" },
};

export default async function BlogsPage() {
  const posts = await getAllBlogs();

  return (
    <>
      <PageHeader
        title="Blogs."
        description="Engineering essays, code snippets, and diagrams across science, tech, nanotech, and hardware. Recommendations only."
      />
      <BlogsBrowser initialPosts={posts} />
    </>
  );
}
