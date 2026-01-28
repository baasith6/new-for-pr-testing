"use client";

import Link from "next/link";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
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
  const { scrollY } = useScroll();
  const [opacity, setOpacity] = useState(0.1);
  const [bgOpacity, setBgOpacity] = useState(0.1);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Fade in from 0-100px scroll
    const newOpacity = Math.min(0.95, 0.1 + (latest / 100) * 0.85);
    const newBgOpacity = Math.min(0.75, 0.1 + (latest / 100) * 0.65);
    setOpacity(newOpacity);
    setBgOpacity(newBgOpacity);
  });

  return (
    <header
      role="banner"
      className="sticky top-0 z-50 border-b border-border/60 backdrop-blur-xl transition-opacity duration-300"
      style={{
        opacity,
        backgroundColor: `rgba(5, 5, 5, ${bgOpacity})`,
      }}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="group inline-flex items-center gap-2">
          <span className="text-sm font-semibold tracking-[0.2em]">AIXAU</span>
          <span className="hidden text-xs text-muted-foreground md:inline">
            Intelligent Autonomous Systems
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-background rounded"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-accent/30 bg-gradient-to-r from-accent/10 to-accent-2/10 px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-all hover:border-accent/50 hover:from-accent/20 hover:to-accent-2/20 hover:shadow-[0_0_20px_rgba(110,243,255,0.3)] focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-background"
            aria-label="Partner with AIXAU"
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


