import { Container } from "@/components/Container";

export default function ContactPage() {
  return (
    <Container className="py-14 sm:py-18">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Contact & Partnerships</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          Business inquiries, collaborations, pilots, and research partnerships.
        </p>
      </header>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/70 bg-card p-6 lg:col-span-2">
          <h2 className="text-base font-semibold">Get in touch</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            For now, we’re starting with email-based contact while we integrate CRM and structured
            partner workflows.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:business@aixau.com?subject=AIXAU%20Inquiry"
              className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:opacity-90"
            >
              Email business@aixau.com
            </a>
            <a
              href="mailto:partnerships@aixau.com?subject=AIXAU%20Partnership"
              className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Partnerships
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-border/70 bg-card p-6">
          <h2 className="text-base font-semibold">What to include</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Company / organization</li>
            <li>Use case or problem statement</li>
            <li>Timeline and success criteria</li>
            <li>Preferred collaboration model</li>
          </ul>
        </div>
      </div>
    </Container>
  );
}


