import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { BlogsBrowser } from "@/components/sections/BlogsBrowser";
import { getAllBlogs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Blogs",
  description: "Notes and essays by Rayn Abdar.",
  path: "/blogs",
});

export default async function BlogsPage() {
  const posts = await getAllBlogs();

  return (
    <>
      <PageHeader
        title="Blogs."
        description="Notes and essays. Recommendations only."
      />
      <BlogsBrowser initialPosts={posts} />
    </>
  );
}
