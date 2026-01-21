import { Container } from "@/components/Container";
import { PortableText } from "@/components/PortableText";
import { sanityFetch } from "@/lib/sanityFetch";
import { pageBySlugQuery } from "@/sanity/queries";
import { RoadmapTimeline } from "@/components/RoadmapTimeline";

export default async function ResearchPage() {
  const page = await sanityFetch<any>(pageBySlugQuery, { slug: "research" });

  return (
    <Container className="py-14 sm:py-18">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {page?.title || "Research & Innovation"}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          {page?.summary ||
            "We invest in practical research and engineering that turns emerging capabilities into deployable autonomous systems."}
        </p>
      </header>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/70 bg-card p-6">
          <h2 className="text-base font-semibold">Innovation focus</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Agentic AI workflows and decision support</li>
            <li>Robust automation orchestration</li>
            <li>Edge + cloud IoT intelligence</li>
            <li>Secure identity and device interaction via NFC</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card p-6">
          <h2 className="text-base font-semibold">Roadmap themes</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Safety, monitoring, and explainability</li>
            <li>Scalable deployment patterns</li>
            <li>Interoperability across platforms</li>
            <li>Compliance-aligned engineering</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card p-6">
          <h2 className="text-base font-semibold">Collaboration</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            We collaborate with enterprises, startups, and research partners to deliver real-world
            solutions. Reach out for co-development, pilots, and applied research.
          </p>
        </div>
      </div>

      {page?.content ? (
        <div className="mt-10 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
          <PortableText value={page.content} />
        </div>
      ) : null}

      <RoadmapTimeline />
    </Container>
  );
}


