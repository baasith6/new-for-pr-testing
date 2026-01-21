import { Container } from "@/components/Container";
import { PortableText } from "@/components/PortableText";
import { sanityFetch } from "@/lib/sanityFetch";
import { pageBySlugQuery } from "@/sanity/queries";
import Link from "next/link";

export default async function InvestorsPage() {
  const page = await sanityFetch<any>(pageBySlugQuery, { slug: "investors" });

  return (
    <Container className="py-14 sm:py-18">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {page?.title || "Investors"}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          {page?.summary ||
            "AIXAU is building a defensible platform roadmap across AI, automation, robotics, IoT, and NFC—productized into focused sub-brands with repeatable deployment patterns."}
        </p>
      </header>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/70 bg-card p-6 lg:col-span-2">
          <h2 className="text-base font-semibold">Thesis</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            We believe intelligent autonomy will be delivered by systems that are safe, observable,
            and deployable—integrating AI reasoning, automation orchestration, robotics execution,
            and connected sensing.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              ["Platform-first", "Shared core engineering across multiple products and verticals."],
              ["Deployment-grade", "Security, monitoring, and reliability from day one."],
              ["Ethical by design", "Clear guardrails, accountability, and transparency."],
              ["Partner-led growth", "Pilots, co-development, and strategic integration pathways."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-border/70 bg-background p-4">
                <div className="text-sm font-medium">{t}</div>
                <div className="mt-2 text-sm text-muted-foreground">{d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border/70 bg-card p-6">
          <h2 className="text-base font-semibold">Request deck</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            For strategic investors and partners. Share your context and we’ll schedule a call.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="mailto:investors@aixau.com?subject=AIXAU%20Investor%20Deck%20Request"
              className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:opacity-90"
            >
              Email investors@aixau.com
            </a>
            <a
              href="mailto:partnerships@aixau.com?subject=AIXAU%20Strategic%20Partnership"
              className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Strategic partnerships
            </a>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Tip: include your investment focus, ticket size, and timeline.
          </p>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
        <div className="text-xs tracking-wide text-muted-foreground">Roadmap</div>
        <h2 className="mt-2 text-xl font-semibold tracking-tight">Now / Next / Later</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          A concise roadmap view is available on the Research page.
        </p>
        <div className="mt-6">
          <Link
            href="/research"
            className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            View roadmap in Research
          </Link>
        </div>
      </div>

      {page?.content ? (
        <div className="mt-10 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
          <PortableText value={page.content} />
        </div>
      ) : null}
    </Container>
  );
}


