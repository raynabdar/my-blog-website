import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownBlocks } from "@/components/ui/MarkdownBlocks";
import { RecommendButton } from "@/components/ui/RecommendButton";
import { getBlogBySlug, getRecommendedBlogs } from "@/lib/content";
import { PROFILE, SITE_URL } from "@/data/portfolio";
import { DEFAULT_OG_IMAGE, pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return { title: "Post not found" };

  const image = post.coverImage
    ? { url: post.coverImage, alt: post.title }
    : DEFAULT_OG_IMAGE;

  return {
    ...pageMetadata({
      title: post.title,
      description: post.excerpt,
      path: `/blogs/${post.slug}`,
    }),
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blogs/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [PROFILE.name],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [image.url],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) notFound();

  const related = await getRecommendedBlogs(post.slug, 3);
  const dateLabel = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    url: `${SITE_URL}/blogs/${post.slug}`,
    image: post.coverImage || `${SITE_URL}/images/me.jpeg`,
    author: {
      "@type": "Person",
      name: PROFILE.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: PROFILE.name,
      url: SITE_URL,
    },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mb-5 flex items-center justify-between gap-3 font-mono text-[11.5px] text-[#737373]">
        <Link href="/blogs" className="hover:text-[#ededed]">
          &lt;- back to blogs
        </Link>
        <span>{post.readingTime}</span>
      </div>

      <header className="mb-7 border-b border-[#262626] pb-6">
        <h1 className="display-title text-[32px] leading-[1.08] font-semibold text-[#ededed] sm:text-[44px]">
          {post.title}
        </h1>
        <p className="mt-3.5 max-w-[640px] text-[15px] leading-relaxed text-[#a1a1a1]">
          {post.excerpt}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[11.5px] text-[#737373]">
          <time dateTime={post.publishedAt}>{dateLabel}</time>
          <span>·</span>
          <span>{PROFILE.name}</span>
        </div>

        {post.coverImage && (
          <div className="mt-6 overflow-hidden rounded-[12px] border border-[#262626] bg-[#111113]">
            <img
              src={post.coverImage}
              alt={post.title}
              className="block max-h-[380px] w-full object-cover"
            />
          </div>
        )}
      </header>

      <MarkdownBlocks content={post.content} />

      <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-y border-[#262626] py-5">
        <div>
          <p className="text-[14px] font-medium text-[#ededed]">Found this useful?</p>
          <p className="mt-0.5 text-[12.5px] text-[#737373]">
            No comments here—recommend it quietly to help others find it.
          </p>
        </div>
        <RecommendButton slug={post.slug} initialCount={post.recommendations} />
      </div>

      {related.length > 0 && (
        <section aria-label="Recommended reading" className="mt-9">
          <h2 className="mb-3 font-mono text-[13px] font-medium lowercase tracking-wide text-[#737373]">
            recommended reading
          </h2>
          <div className="divide-y divide-[#262626] border-y border-[#262626]">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blogs/${item.slug}`}
                className="group flex items-baseline justify-between gap-4 py-3"
              >
                <span className="text-[14px] font-medium text-[#ededed] group-hover:underline group-hover:underline-offset-3">
                  {item.title}
                </span>
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#737373]">
                  ▲ {item.recommendations}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
