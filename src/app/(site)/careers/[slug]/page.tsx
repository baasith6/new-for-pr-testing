import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PortableText } from "@/components/PortableText";
import { sanityFetch } from "@/lib/sanityFetch";
import { jobBySlugQuery } from "@/sanity/queries";

type Job = {
  title: string;
  slug: string;
  location?: string;
  type?: string;
  level?: string;
  summary?: string;
  body?: unknown;
  applyUrl?: string;
  applyEmail?: string;
};

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = await sanityFetch<Job>(jobBySlugQuery, { slug });
  if (!job) notFound();

  const applyHref = job.applyUrl
    ? job.applyUrl
    : `mailto:${job.applyEmail || "careers@aixau.com"}?subject=${encodeURIComponent(
        `AIXAU Application — ${job.title}`
      )}`;

  return (
    <Container className="py-14 sm:py-18">
      <div className="mb-8">
        <Link className="text-sm text-muted-foreground hover:text-foreground" href="/careers">
          ← Back to careers
        </Link>
      </div>

      <header className="max-w-3xl">
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{job.title}</h1>
        {job.summary ? (
          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">{job.summary}</p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">
          {job.location ? (
            <span className="rounded-full border border-border/70 bg-card px-3 py-1">{job.location}</span>
          ) : null}
          {job.type ? (
            <span className="rounded-full border border-border/70 bg-card px-3 py-1">{job.type}</span>
          ) : null}
          {job.level ? (
            <span className="rounded-full border border-border/70 bg-card px-3 py-1">{job.level}</span>
          ) : null}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={applyHref}
            target={job.applyUrl ? "_blank" : undefined}
            rel={job.applyUrl ? "noopener noreferrer" : undefined}
            className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:opacity-90"
          >
            Apply
          </a>
          <a
            href={`mailto:${job.applyEmail || "careers@aixau.com"}?subject=${encodeURIComponent(
              `Question — ${job.title}`
            )}`}
            className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Ask a question
          </a>
        </div>
      </header>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/70 bg-card p-6 lg:col-span-2">
          {job.body ? (
            <PortableText value={job.body} />
          ) : (
            <p className="text-sm text-muted-foreground">
              Add the role description in Sanity Studio (Job → Description).
            </p>
          )}
        </div>
        <aside className="rounded-2xl border border-border/70 bg-card p-6">
          <h2 className="text-base font-semibold">What to send</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Resume / CV</li>
            <li>LinkedIn</li>
            <li>GitHub / portfolio</li>
            <li>Short note: what you want to build at AIXAU</li>
          </ul>
        </aside>
      </div>
    </Container>
  );
}


