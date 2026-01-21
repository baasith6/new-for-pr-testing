import { Container } from "@/components/Container";
import { sanityFetch } from "@/lib/sanityFetch";
import { jobsQuery, pageBySlugQuery } from "@/sanity/queries";
import { PortableText } from "@/components/PortableText";

type Job = {
  _id: string;
  title: string;
  location?: string;
  type?: string;
  level?: string;
  summary?: string;
  applyUrl?: string;
  applyEmail?: string;
};

const fallbackJobs: Job[] = [
  {
    _id: "founding-fullstack",
    title: "Founding Full‑Stack Engineer",
    location: "Remote / On-site (TBD)",
    type: "Full-time",
    level: "Senior",
    summary: "Build the AIXAU web and internal platform foundations with high ownership.",
    applyEmail: "careers@aixau.com",
  },
  {
    _id: "ml-engineer",
    title: "ML / AI Engineer",
    location: "Remote / On-site (TBD)",
    type: "Full-time",
    level: "Mid/Senior",
    summary: "Work on applied AI systems, evaluation, and deployment-grade pipelines.",
    applyEmail: "careers@aixau.com",
  },
  {
    _id: "robotics-engineer",
    title: "Robotics Engineer",
    location: "On-site (TBD)",
    type: "Full-time",
    level: "Mid/Senior",
    summary: "Prototype and ship reliable autonomy—sensing, control, and system integration.",
    applyEmail: "careers@aixau.com",
  },
];

export default async function CareersPage() {
  const page = await sanityFetch<any>(pageBySlugQuery, { slug: "careers" });
  const jobs = (await sanityFetch<Job[]>(jobsQuery)) || fallbackJobs;

  return (
    <Container className="py-14 sm:py-18">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {page?.title || "Careers"}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          {page?.summary ||
            "Join AIXAU to build deployable intelligent autonomy. We value engineering excellence, fast iteration, and real-world reliability."}
        </p>
      </header>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/70 bg-card p-6 lg:col-span-2">
          <h2 className="text-base font-semibold">Culture</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>High ownership, low bureaucracy</li>
            <li>Engineering excellence and clear communication</li>
            <li>Ethical development and security mindset</li>
            <li>Build for reliability, monitoring, and scale</li>
          </ul>
          {page?.content ? (
            <div className="mt-6">
              <PortableText value={page.content} />
            </div>
          ) : null}
        </div>

        <div className="rounded-2xl border border-border/70 bg-card p-6">
          <h2 className="text-base font-semibold">Apply</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Email your resume (and optionally GitHub/portfolio). Tell us what you want to build.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="mailto:careers@aixau.com?subject=AIXAU%20Careers%20Application"
              className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:opacity-90"
            >
              Email careers@aixau.com
            </a>
            <a
              href="mailto:careers@aixau.com?subject=AIXAU%20Careers%20Application&body=Role%3A%0ALinkedIn%3A%0AGitHub%2FPortfolio%3A%0A"
              className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Use template email
            </a>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Open roles</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((j) => (
            <div key={j._id} className="rounded-2xl border border-border/70 bg-card p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold tracking-tight">{j.title}</h3>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                {j.location ? (
                  <span className="rounded-full border border-border/70 bg-background px-3 py-1">
                    {j.location}
                  </span>
                ) : null}
                {j.type ? (
                  <span className="rounded-full border border-border/70 bg-background px-3 py-1">
                    {j.type}
                  </span>
                ) : null}
                {j.level ? (
                  <span className="rounded-full border border-border/70 bg-background px-3 py-1">
                    {j.level}
                  </span>
                ) : null}
              </div>
              {j.summary ? (
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{j.summary}</p>
              ) : null}
              <div className="mt-6">
                {j.applyUrl ? (
                  <a
                    href={j.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-foreground underline underline-offset-4"
                  >
                    Apply
                  </a>
                ) : (
                  <a
                    href={`mailto:${j.applyEmail || "careers@aixau.com"}?subject=AIXAU%20Application%20-%20${encodeURIComponent(
                      j.title
                    )}`}
                    className="text-sm text-foreground underline underline-offset-4"
                  >
                    Apply via email
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}


