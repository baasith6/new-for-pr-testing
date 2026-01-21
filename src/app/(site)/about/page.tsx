import { Container } from "@/components/Container";
import { PortableText } from "@/components/PortableText";
import { sanityFetch } from "@/lib/sanityFetch";
import { pageBySlugQuery } from "@/sanity/queries";

export default async function AboutPage() {
  const page = await sanityFetch<any>(pageBySlugQuery, { slug: "about" });

  return (
    <Container className="py-14 sm:py-18">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {page?.title || "About AIXAU"}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          {page?.summary ||
            "AIXAU is a technology company building intelligent, autonomous systems across AI, automation, robotics, IoT, and NFC."}
        </p>
      </header>

      <div className="mt-10 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
        {page?.content ? (
          <PortableText value={page.content} />
        ) : (
          <div className="space-y-6 text-sm leading-7 text-muted-foreground">
            <div>
              <h2 className="text-base font-semibold text-foreground">Vision</h2>
              <p className="mt-2">
                To accelerate the world’s transition to intelligent autonomy through ethical,
                scalable technology.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">Mission</h2>
              <p className="mt-2">
                Build reliable platforms that enable organizations to automate, connect, and operate
                with clarity, security, and measurable impact.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">Core values</h2>
              <ul className="mt-2 list-disc pl-5">
                <li>Ethical development and responsible AI</li>
                <li>Reliability and engineering excellence</li>
                <li>Security, privacy, and trust</li>
                <li>Scalability for real-world deployment</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </Container>
  );
}


