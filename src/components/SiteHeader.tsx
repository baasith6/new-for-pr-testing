import Link from "next/link";
import { Container } from "@/components/Container";

const navItems: Array<{ href: string; label: string }> = [
  { href: "/about", label: "About" },
  { href: "/platforms", label: "Platforms" },
  { href: "/research", label: "Research" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
  { href: "/investors", label: "Investors" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="group inline-flex items-center gap-2">
          <span className="text-sm font-semibold tracking-[0.2em]">AIXAU</span>
          <span className="hidden text-xs text-muted-foreground md:inline">
            Intelligent Autonomous Systems
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-border/70 bg-card px-4 py-2 text-sm text-foreground shadow-sm transition-colors hover:border-border hover:bg-muted"
          >
            Partner with us
          </Link>
        </nav>

        <div className="md:hidden">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-border/70 bg-card px-3 py-2 text-sm text-foreground shadow-sm transition-colors hover:border-border hover:bg-muted"
          >
            Contact
          </Link>
        </div>
      </Container>
    </header>
  );
}


