import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { formatDate } from "@/lib/format";
import { sanityFetch } from "@/lib/sanityFetch";
import { productsQuery, postsQuery } from "@/sanity/queries";
import { urlFor } from "@/sanity/lib/image";
import { SystemDiagram } from "@/components/SystemDiagram";
import { HowWeBuild } from "@/components/HowWeBuild";
import { ProcessDiagram } from "@/components/ProcessDiagram";
import { UseCaseConfigurator } from "@/components/UseCaseConfigurator";
import { HomeSectionNav } from "@/components/HomeSectionNav";
import { ScrollReveal } from "@/components/ScrollReveal";
import { StickyPlatformShowcase } from "@/components/StickyPlatformShowcase";
import { HeroStorytelling } from "@/components/HeroStorytelling";
import { Card3D } from "@/components/Card3D";
import { Sparkles, TrendingUp, Users, Cpu, Zap, Network, Radio, FlaskConical, Microscope } from "lucide-react";

type Product = {
  _id: string;
  name: string;
  slug: string;
  comingSoon?: boolean;
  shortDescription?: string;
  image?: unknown;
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
    icon: Cpu,
    gradient: "from-accent/20 to-accent-2/20",
  },
  {
    title: "Autonomous Automation",
    desc: "Reliable orchestration for repeatable processes and intelligent control loops.",
    icon: Zap,
    gradient: "from-accent-2/20 to-accent/20",
  },
  {
    title: "Robotics Operations",
    desc: "From prototypes to deployable autonomy with safety and monitoring built in.",
    icon: Radio,
    gradient: "from-accent/20 to-accent-2/20",
  },
  {
    title: "Connected Assets (IoT)",
    desc: "Edge + cloud telemetry for real-time visibility, alerts, and optimization.",
    icon: Network,
    gradient: "from-accent-2/20 to-accent/20",
  },
  {
    title: "Identity & Interaction (NFC)",
    desc: "Secure tap-to-identify experiences for access, devices, and product journeys.",
    icon: Sparkles,
    gradient: "from-accent/20 to-accent-2/20",
  },
  {
    title: "Applied Research",
    desc: "Turning emerging capabilities into production-grade systems and platforms.",
    icon: FlaskConical,
    gradient: "from-accent-2/20 to-accent/20",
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
      <main id="main-content">
        <HeroStorytelling />

      <HomeSectionNav />

      <HowWeBuild />

      <section id="highlights" className="border-y border-border/60 bg-background scroll-mt-28">
        <Container className="py-12">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="[perspective:1000px]">
              <Card3D intensity={8} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all hover:border-accent/30 aixau-shadow-premium hover:aixau-shadow-premium-hover aixau-rim-light aixau-ambient-glow">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent/20 via-accent-2/20 to-accent/20 blur-sm" />
                    <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
                    <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent-2/5 opacity-50" />
                  <div className="relative">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20">
                      <Sparkles className="h-6 w-6 text-accent" />
                    </div>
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
                </div>
              </Card3D>
            </div>

            <div className="[perspective:1000px]">
              <Card3D intensity={8} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all hover:border-accent/30 aixau-shadow-premium hover:aixau-shadow-premium-hover aixau-rim-light aixau-ambient-glow">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent/20 via-accent-2/20 to-accent/20 blur-sm" />
                    <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
                    <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-2/5 via-transparent to-accent/5 opacity-50" />
                  <div className="relative">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-2/20 to-accent/20">
                      <TrendingUp className="h-6 w-6 text-accent-2" />
                    </div>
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
                </div>
              </Card3D>
            </div>

            <div className="[perspective:1000px]">
              <Card3D intensity={8} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all hover:border-accent/30 aixau-shadow-premium hover:aixau-shadow-premium-hover aixau-rim-light aixau-ambient-glow">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent/20 via-accent-2/20 to-accent/20 blur-sm" />
                    <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
                    <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent-2/5 opacity-50" />
                  <div className="relative">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20">
                      <Users className="h-6 w-6 text-accent" />
                    </div>
                    <div className="text-xs tracking-wide text-muted-foreground">Careers</div>
                <h2 className="mt-2 text-lg font-semibold tracking-tight">Build the future with us</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  We're assembling a small, high-agency team of engineers and researchers to ship
                  production-grade autonomy.
                </p>
                <div className="mt-5">
                  <Link className="text-sm text-foreground underline underline-offset-4" href="/careers">
                    View careers
                  </Link>
                </div>
                  </div>
                </div>
              </Card3D>
            </div>
          </div>
        </Container>
      </section>

      <section id="platforms" className="scroll-mt-28">
        <StickyPlatformShowcase platforms={platformList} />
      </section>

      <section id="usecases" className="border-y border-border/60 bg-background scroll-mt-28">
        <Container className="py-14 sm:py-18">
          <ScrollReveal direction="right">
            <header className="max-w-3xl">
              <h2 className="bg-gradient-to-b from-foreground to-accent/80 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
                Use cases
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                We collaborate with teams to ship deployable autonomy—starting from clear outcomes,
                then engineering the safest path to production.
              </p>
            </header>
          </ScrollReveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.title} className="[perspective:1000px]">
                  <Card3D intensity={10} className="h-full">
                    <div className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all hover:border-accent/30 aixau-shadow-premium hover:aixau-shadow-premium-hover aixau-rim-light aixau-ambient-glow">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent/20 via-accent-2/20 to-accent/20 blur-sm" />
                    <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
                    <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
                  </div>
                  <div className={`absolute inset-0 bg-gradient-to-br ${c.gradient} opacity-30`} />
                      <div className="relative">
                        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-accent-2/20">
                          <Icon className="h-5 w-5 text-accent" />
                        </div>
                        <h3 className="text-base font-semibold tracking-tight">{c.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-muted-foreground">{c.desc}</p>
                      </div>
                    </div>
                  </Card3D>
                </div>
              );
            })}
          </div>

          <UseCaseConfigurator compact />
        </Container>
      </section>

      <ProcessDiagram />

      <section id="research" className="scroll-mt-28">
        <Container className="py-14 sm:py-18">
          <div className="grid gap-4 lg:grid-cols-3">
            <ScrollReveal direction="left" className="lg:col-span-2 [perspective:1000px]">
              <Card3D intensity={8} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all hover:border-accent/30 aixau-shadow-premium hover:aixau-shadow-premium-hover aixau-rim-light aixau-ambient-glow">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent/20 via-accent-2/20 to-accent/20 blur-sm" />
                    <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
                    <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent-2/5 opacity-50" />
                  <div className="relative">
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20">
                      <Microscope className="h-7 w-7 text-accent" />
                    </div>
                <div className="text-xs tracking-wide text-muted-foreground">Research & roadmap</div>
                <h2 className="mt-2 bg-gradient-to-b from-foreground to-accent/80 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
                  Turning research into deployable systems
                </h2>
                <p className="mt-4 text-base leading-7 text-muted-foreground">
                  We invest in practical research, safety, observability, and deployment patterns—so
                  partners can go from prototype to production with confidence.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/research"
                    className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-accent/20 to-accent-2/20 px-5 text-sm font-medium text-foreground ring-1 ring-accent/30 transition-all hover:from-accent/30 hover:to-accent-2/30 hover:ring-accent/50"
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
                </div>
              </Card3D>
            </ScrollReveal>

            <ScrollReveal direction="right" className="[perspective:1000px]">
              <Card3D intensity={8} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all hover:border-accent/30 aixau-shadow-premium hover:aixau-shadow-premium-hover aixau-rim-light aixau-ambient-glow">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent/20 via-accent-2/20 to-accent/20 blur-sm" />
                    <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
                    <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
                  </div>
                  <div className="relative">
                    <div className="text-xs tracking-wide text-muted-foreground">We're hiring</div>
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
              </Card3D>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section id="updates" className="border-y border-border/60 bg-background scroll-mt-28">
        <Container className="py-14 sm:py-18">
          <ScrollReveal direction="center">
            <header className="max-w-3xl">
              <h2 className="bg-gradient-to-b from-foreground to-accent/80 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
                Latest updates
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Research, product development, and perspectives on autonomous systems.
              </p>
            </header>
          </ScrollReveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {latestPosts.length ? (
              latestPosts.map((p) => (
                <Link
                  key={p._id}
                  href={`/blog/${p.slug}`}
                  className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all hover:border-accent/30 hover:bg-muted hover:shadow-[0_0_30px_-10px_rgba(110,243,255,0.4)]"
                >
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent/20 via-accent-2/20 to-accent/20 blur-sm" />
                    <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
                  <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
                  </div>
                  <div className="relative">
                  {p.coverImage ? (
                    <div className="mb-5 overflow-hidden rounded-xl border border-border/70 bg-background">
                      <Image
                        src={urlFor(p.coverImage as any).width(1200).height(630).fit("crop").url()}
                        alt={p.title}
                        width={1200}
                        height={630}
                        loading="lazy"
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
                  </div>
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
      </main>
    </>
  );
}


