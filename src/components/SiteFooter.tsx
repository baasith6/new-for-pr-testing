import Link from "next/link";
import { Container } from "@/components/Container";

const footerLinks: Array<{ href: string; label: string }> = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/research", label: "Research" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <Container className="py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="text-sm font-medium tracking-wide">
              <span className="text-foreground">AIXAU</span>
              <span className="text-muted-foreground"> · Intelligent Autonomous Systems</span>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Building intelligent, autonomous systems across AI, automation, robotics, IoT, and NFC.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {footerLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {year} AIXAU. All rights reserved.</p>
          <p className="tracking-wide">Ethical technology · Reliability · Scalability</p>
        </div>
      </Container>
    </footer>
  );
}


