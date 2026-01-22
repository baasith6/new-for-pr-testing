"use client";

import { useEffect, useMemo, useState } from "react";

type HomeSection = { id: string; label: string };

const DEFAULT_SECTIONS: HomeSection[] = [
  { id: "overview", label: "Overview" },
  { id: "highlights", label: "Highlights" },
  { id: "platforms", label: "Platforms" },
  { id: "usecases", label: "Use cases" },
  { id: "research", label: "Research" },
  { id: "updates", label: "Updates" },
];

export function HomeSectionNav({ sections = DEFAULT_SECTIONS }: { sections?: HomeSection[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "overview");

  const ids = useMemo(() => sections.map((s) => s.id), [sections]);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the most visible entry that is intersecting.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      {
        root: null,
        threshold: [0.1, 0.2, 0.4, 0.6],
        // account for sticky header
        rootMargin: "-96px 0px -60% 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="sticky top-16 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto py-3">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollTo(s.id)}
              className={[
                "whitespace-nowrap rounded-full border px-3 py-1 text-xs transition-colors",
                active === s.id
                  ? "border-border bg-card text-foreground"
                  : "border-border/70 bg-background text-muted-foreground hover:bg-muted",
              ].join(" ")}
            >
              {s.label}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <a
              href="/contact"
              className="hidden rounded-full border border-border/70 bg-card px-3 py-1 text-xs text-foreground transition-colors hover:bg-muted sm:inline"
            >
              Partner
            </a>
            <a
              href="/careers"
              className="hidden rounded-full border border-border/70 bg-card px-3 py-1 text-xs text-foreground transition-colors hover:bg-muted sm:inline"
            >
              Careers
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


