import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { formatDate } from "@/lib/format";
import { sanityFetch } from "@/lib/sanityFetch";
import { postsQuery } from "@/sanity/queries";
import { urlFor } from "@/sanity/lib/image";

type PostListItem = {
  _id: string;
  title: string;
  slug: string;
  author?: string;
  excerpt?: string;
  publishedAt?: string;
  coverImage?: unknown;
  categories?: Array<{ title: string; slug: string }>;
};

export default async function BlogIndexPage() {
  const posts = (await sanityFetch<PostListItem[]>(postsQuery)) || [];

  return (
    <Container className="py-14 sm:py-18">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Blog</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          Updates on research, product development, and autonomous systems engineering.
        </p>
      </header>

      {posts.length ? (
        <div className="mt-10 grid gap-4">
          {posts.map((p) => (
            <Link
              key={p._id}
              href={`/blog/${p.slug}`}
              className="group rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:bg-muted"
            >
              {p.coverImage ? (
                <div className="mb-5 overflow-hidden rounded-xl border border-border/70 bg-background">
                  <Image
                    src={urlFor(p.coverImage as any).width(1200).height(630).fit("crop").url()}
                    alt={p.title}
                    width={1200}
                    height={630}
                    loading="lazy"
                    className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              ) : null}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-base font-semibold tracking-tight">{p.title}</h2>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  {p.author && <span>{p.author}</span>}
                  {p.author && p.publishedAt && <span>•</span>}
                  {p.publishedAt && <span>{formatDate(p.publishedAt)}</span>}
                </div>
              </div>
              {p.excerpt ? (
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{p.excerpt}</p>
              ) : null}
              {p.categories?.length ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.categories.slice(0, 3).map((c) => (
                    <span
                      key={c.slug}
                      className="rounded-full border border-border/70 bg-background px-3 py-1 text-xs text-muted-foreground"
                    >
                      {c.title}
                    </span>
                  ))}
                </div>
              ) : null}
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-border/70 bg-card p-6 text-sm text-muted-foreground">
          No posts yet. Publish your first post in <code className="rounded bg-background px-2 py-1">/studio</code>.
        </div>
      )}
    </Container>
  );
}


