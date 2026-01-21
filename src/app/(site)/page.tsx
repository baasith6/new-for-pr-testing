import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { formatDate } from "@/lib/format";
import { sanityFetch } from "@/lib/sanityFetch";
import { productsQuery, postsQuery } from "@/sanity/queries";
import { urlFor } from "@/sanity/lib/image";

type Product = {
  _id: string;
  name: string;
  slug: string;
  comingSoon?: boolean;
  shortDescription?: string;
};

type Post = {
  _id: string;
  title: string;
  slug: string;
  author?: string;
  excerpt?: string;
  publishedAt?: string;
  coverImage?: unknown;
};

const trustPoints = [
  "Security-first engineering",
  "Ethical AI practices",
  "Scalable architectures",
  "Research-driven delivery",
  "Partner-ready execution",
];

const useCases = [
  {
    title: "AI Decision Support",
    desc: "High-signal insights and agentic workflows for complex operations.",
  },
  {
    title: "Autonomous Automation",
    desc: "Reliable orchestration for repeatable processes and intelligent control loops.",
  },
  {
    title: "Robotics Operations",
    desc: "From prototypes to deployable autonomy with safety and monitoring built in.",
  },
  {
    title: "Connected Assets (IoT)",
    desc: "Edge + cloud telemetry for real-time visibility, alerts, and optimization.",
  },
  {
    title: "Identity & Interaction (NFC)",
    desc: "Secure tap-to-identify experiences for access, devices, and product journeys.",
  },
  {
    title: "Applied Research",
    desc: "Turning emerging capabilities into production-grade systems and platforms.",
  },
];

export default async function Home() {
  const products = (await sanityFetch<Product[]>(productsQuery)) || [];
  const latestPosts = (await sanityFetch<Post[]>(postsQuery))?.slice(0, 3) || [];
  const platformList: Product[] =
    products.length > 0
      ? products
      : [
          { _id: "aixau-ai", name: "AIXAU AI", slug: "aixau-ai", comingSoon: true },
          { _id: "aixau-automate", name: "AIXAU Automate", slug: "aixau-automate", comingSoon: true },
          { _id: "aixau-robotics", name: "AIXAU Robotics", slug: "aixau-robotics", comingSoon: true },
          { _id: "aixau-connect", name: "AIXAU Connect (IoT)", slug: "aixau-connect", comingSoon: true },
          { _id: "aixau-id", name: "AIXAU ID (NFC)", slug: "aixau-id", comingSoon: true },
        ];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -right-40 top-10 h-80 w-80 rounded-full bg-accent-2/10 blur-3xl" />
        </div>

        <Container className="relative py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center rounded-full border border-border/70 bg-card px-4 py-2 text-xs tracking-wide text-muted-foreground">
                AIXAU · AI · Automation · Robotics · IoT · NFC
              </p>

              <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Building Intelligent Autonomous Systems for the Future
              </h1>

              <p className="mt-6 text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
                AIXAU is the parent company for a new generation of platforms—designed for
                reliability, scalability, and ethical deployment across industries.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/platforms"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:opacity-90"
                >
                  Explore platforms
                </Link>
                <Link
                  href="/investors"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Investor overview
                </Link>
                <Link
                  href="/careers"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Careers
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-border/70 bg-card p-6">
                <div className="text-xs tracking-wide text-muted-foreground">What we optimize for</div>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {trustPoints.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/60" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center justify-between rounded-xl border border-border/70 bg-background px-4 py-3 text-xs text-muted-foreground">
                  <span>Partnerships · Pilots · Research</span>
                  <Link className="text-foreground underline underline-offset-4" href="/contact">
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["AI", "Automation", "Robotics", "IoT", "NFC"].map((d) => (
              <div
                key={d}
                className="rounded-2xl border border-border/70 bg-card px-4 py-5 text-sm text-muted-foreground"
              >
                <div className="text-xs tracking-wide">Domain</div>
                <div className="mt-2 text-base font-medium text-foreground">{d}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-background">
        <Container className="py-12">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-border/70 bg-card p-6">
              <div className="text-xs tracking-wide text-muted-foreground">Platforms</div>
              <h2 className="mt-2 text-lg font-semibold tracking-tight">A product family under one roof</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                AIXAU launches and supports focused sub-products while maintaining a consistent core
                of security, reliability, and systems engineering.
              </p>
              <div className="mt-5">
                <Link className="text-sm text-foreground underline underline-offset-4" href="/platforms">
                  View platforms
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card p-6">
              <div className="text-xs tracking-wide text-muted-foreground">Investors</div>
              <h2 className="mt-2 text-lg font-semibold tracking-tight">Long-term, defensible roadmap</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                We build foundational capability across AI, automation, robotics, IoT, and NFC—then
                productize into vertical solutions and repeatable deployments.
              </p>
              <div className="mt-5">
                <Link className="text-sm text-foreground underline underline-offset-4" href="/investors">
                  Investor overview
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card p-6">
              <div className="text-xs tracking-wide text-muted-foreground">Careers</div>
              <h2 className="mt-2 text-lg font-semibold tracking-tight">Build the future with us</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                We’re assembling a small, high-agency team of engineers and researchers to ship
                production-grade autonomy.
              </p>
              <div className="mt-5">
                <Link className="text-sm text-foreground underline underline-offset-4" href="/careers">
                  View careers
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-14 sm:py-18">
          <header className="max-w-3xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Platforms</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              AIXAU is the parent company for a family of specialized platforms. Products may be
              marked as coming soon while we onboard partners and pilots.
            </p>
          </header>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {platformList.slice(0, 6).map((p) => (
              <div key={p._id} className="rounded-2xl border border-border/70 bg-card p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold tracking-tight">{p.name}</h3>
                  {p.comingSoon ? (
                    <span className="rounded-full border border-border/70 bg-background px-3 py-1 text-xs text-muted-foreground">
                      Coming soon
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {p.shortDescription ||
                    "A focused platform designed for secure, scalable deployment in real-world environments."}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/platforms"
              className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Explore all platforms
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-background">
        <Container className="py-14 sm:py-18">
          <header className="max-w-3xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Use cases</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              We collaborate with teams to ship deployable autonomy—starting from clear outcomes,
              then engineering the safest path to production.
            </p>
          </header>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((c) => (
              <div key={c.title} className="rounded-2xl border border-border/70 bg-card p-6">
                <h3 className="text-base font-semibold tracking-tight">{c.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{c.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-14 sm:py-18">
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-border/70 bg-card p-6 lg:col-span-2">
              <div className="text-xs tracking-wide text-muted-foreground">Research & roadmap</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Turning research into deployable systems
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                We invest in practical research, safety, observability, and deployment patterns—so
                partners can go from prototype to production with confidence.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/research"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:opacity-90"
                >
                  Research & innovation
                </Link>
                <Link
                  href="/investors"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Investor overview
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card p-6">
              <div className="text-xs tracking-wide text-muted-foreground">We’re hiring</div>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">Join a high-agency team</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Engineers, researchers, and builders who care about real-world reliability.
              </p>
              <div className="mt-5">
                <Link className="text-sm text-foreground underline underline-offset-4" href="/careers">
                  View careers
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-background">
        <Container className="py-14 sm:py-18">
          <header className="max-w-3xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Latest updates</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Research, product development, and perspectives on autonomous systems.
            </p>
          </header>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {latestPosts.length ? (
              latestPosts.map((p) => (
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
                        className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : null}
                  <h3 className="text-base font-semibold tracking-tight">{p.title}</h3>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    {p.author ? <span>{p.author}</span> : null}
                    {p.author && p.publishedAt ? <span>•</span> : null}
                    {p.publishedAt ? <span>{formatDate(p.publishedAt)}</span> : null}
                  </div>
                  {p.excerpt ? (
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{p.excerpt}</p>
                  ) : null}
                </Link>
              ))
            ) : (
              <div className="rounded-2xl border border-border/70 bg-card p-6 text-sm text-muted-foreground lg:col-span-3">
                Publish your first post in <code className="rounded bg-background px-2 py-1">/studio</code>.
              </div>
            )}
          </div>

          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Read the blog
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}


