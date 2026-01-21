import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { PortableText } from "@/components/PortableText";
import { formatDate } from "@/lib/format";
import { sanityFetch } from "@/lib/sanityFetch";
import { postBySlugQuery } from "@/sanity/queries";
import { urlFor } from "@/sanity/lib/image";

type Post = {
  title: string;
  author?: string;
  excerpt?: string;
  publishedAt?: string;
  coverImage?: unknown;
  body?: unknown;
  categories?: Array<{ title: string; slug: string }>;
  seo?: { title?: string; description?: string };
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await sanityFetch<Post>(postBySlugQuery, { slug });
  const title = post?.seo?.title || post?.title || "Blog";
  const description = post?.seo?.description || post?.excerpt;

  return {
    title,
    description,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const post = await sanityFetch<Post>(postBySlugQuery, { slug });
  if (!post) notFound();

  return (
    <Container className="py-14 sm:py-18">
      <article className="mx-auto max-w-3xl">
        <header>
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            {post.author && <span>{post.author}</span>}
            {post.author && post.publishedAt && <span>•</span>}
            {post.publishedAt && <span>{formatDate(post.publishedAt)}</span>}
          </div>
          {post.excerpt ? (
            <p className="mt-5 text-base leading-7 text-muted-foreground">{post.excerpt}</p>
          ) : null}
          {post.categories?.length ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.categories.map((c) => (
                <span
                  key={c.slug}
                  className="rounded-full border border-border/70 bg-card px-3 py-1 text-xs text-muted-foreground"
                >
                  {c.title}
                </span>
              ))}
            </div>
          ) : null}
        </header>

        {post.coverImage ? (
          <div className="mt-10 overflow-hidden rounded-2xl border border-border/70 bg-background">
            <Image
              src={urlFor(post.coverImage as any).width(1600).height(840).fit("crop").url()}
              alt={post.title}
              width={1600}
              height={840}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        ) : null}

        <div className="mt-10 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
          {post.body ? (
            <PortableText value={post.body} />
          ) : (
            <p className="text-sm text-muted-foreground">No content.</p>
          )}
        </div>
      </article>
    </Container>
  );
}


