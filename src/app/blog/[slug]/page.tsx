import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import headshot from "../../../../public/images/headshot.jpg";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllSlugs, getPostBySlug } from "@/lib/posts";
import AudioNarration from "@/components/AudioNarration";
import NewsletterForm from "@/components/NewsletterForm";
import ReadModeToggle from "@/components/ReadModeToggle";
import MonkUnderNeemTreeScene from "@/components/heroes/MonkUnderNeemTreeScene";
import DividingCellScene from "@/components/heroes/DividingCellScene";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = getPostBySlug(slug);
    const shareImage = post.ogImage ?? post.coverImage;
    return {
      title: post.seoTitle ?? post.title,
      description: post.description,
      alternates: { canonical: `/blog/${post.slug}` },
      openGraph: {
        title: post.title,
        description: post.description,
        type: "article",
        publishedTime: post.date,
        modifiedTime: post.updated ?? post.date,
        authors: ["Anantha Nanduri"],
        images: shareImage
          ? [{ url: shareImage, width: 1200, height: 630 }]
          : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: post.description,
        images: shareImage ? [shareImage] : undefined,
      },
    };
  } catch {
    return {};
  }
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    url: `https://insightconsole.in/blog/${post.slug}`,
    mainEntityOfPage: `https://insightconsole.in/blog/${post.slug}`,
    keywords: post.tags.join(", "),
    ...(post.ogImage || post.coverImage
      ? { image: `https://insightconsole.in${post.ogImage ?? post.coverImage}` }
      : {}),
    author: {
      "@type": "Person",
      "@id": "https://insightconsole.in/#anantha",
      name: "Anantha Nanduri",
      url: "https://insightconsole.in/about",
      jobTitle: "SEO and AI-search consultant",
      sameAs: [
        "https://www.linkedin.com/in/ananthananduri/",
        "https://www.upwork.com/freelancers/~01fb69bae19d0b54bb",
      ],
    },
    publisher: { "@id": "https://insightconsole.in/#anantha" },
  };

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {post.heroVisual === "monk-neem-tree" && (
        <div className="mb-10">
          <MonkUnderNeemTreeScene />
        </div>
      )}
      {post.heroVisual === "dividing-cell" && (
        <div className="mb-10">
          <DividingCellScene />
        </div>
      )}
      {!post.heroVisual && post.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element -- static public asset, not a next/image candidate here
        <img
          src={post.coverImage}
          alt=""
          className="mb-10 w-full rounded-lg"
          style={{ border: "1px solid var(--border)" }}
        />
      )}

      <header className="mb-8">
        <div
          className="mb-3 flex items-center gap-3"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            color: "var(--text-tertiary)",
          }}
        >
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span aria-hidden="true">&middot;</span>
          <span>{post.readingTime}</span>
        </div>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: "clamp(26px, 4vw, 38px)",
            lineHeight: 1.18,
            color: "var(--text-primary)",
            textWrap: "balance",
            margin: 0,
          }}
        >
          {post.title}
        </h1>
        <div className="mt-5 flex items-center gap-3">
          <Image
            src={headshot}
            alt=""
            width={40}
            height={40}
            className="grayscale-media"
            style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover", border: "1px solid var(--border)" }}
          />
          <div style={{ fontSize: "14px", lineHeight: 1.45, color: "var(--text-secondary)" }}>
            <div>
              By{" "}
              <Link href="/about" rel="author" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                Anantha Nanduri
              </Link>
              , former pharma R&amp;D scientist, now in SEO and AI search
            </div>
            {post.updated && post.updated !== post.date && (
              <div style={{ color: "var(--text-tertiary)" }}>
                Updated{" "}
                <time dateTime={post.updated}>
                  {new Date(post.updated).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </div>
            )}
          </div>
        </div>
        <p style={{ marginTop: "16px", fontSize: "17px", lineHeight: 1.6, color: "var(--text-secondary)" }}>
          {post.description}
        </p>
        {!post.tldr && (
          <div className="mt-5">
            <AudioNarration title={post.title} content={post.content} />
          </div>
        )}
      </header>
      {post.tldr ? (
        <ReadModeToggle title={post.title} content={post.content} tldr={post.tldr}>
          <div className="hud-prose prose max-w-[68ch] prose-headings:font-semibold">
            <MDXRemote
            source={post.content}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
          </div>
        </ReadModeToggle>
      ) : (
        <div className="hud-prose prose max-w-[68ch] prose-headings:font-semibold">
          <MDXRemote
            source={post.content}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>
      )}

      <div className="mt-14 pt-10" style={{ borderTop: "1px solid var(--border)" }}>
        <NewsletterForm compact />
      </div>
    </article>
  );
}
