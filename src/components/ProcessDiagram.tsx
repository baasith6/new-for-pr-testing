"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const steps = [
  { label: "Research", bullets: ["Emerging capabilities", "Safety & evaluation"] },
  { label: "Design", bullets: ["Architecture patterns", "Security & monitoring"] },
  { label: "Systems", bullets: ["Platform development", "Integration & testing"] },
  { label: "Deployment", bullets: ["Pilot programs", "Production operations"] },
];

export function ProcessDiagram() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="border-y border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <div className="mb-12 text-center">
          <h2 className="bg-gradient-to-b from-foreground to-accent/80 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
            From research to deployment
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            A systematic approach to building production-grade autonomy
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Base segmented line with gaps (desktop) */}
          <div className="absolute left-0 right-0 top-12 hidden items-center lg:flex">
            {steps.map((_, i) => (
              <div key={i} className="flex w-full items-center">
                <div className="h-[2px] w-full bg-border/60" />
                {i < steps.length - 1 ? <div className="w-10" /> : null}
              </div>
            ))}
          </div>

          {/* Animated curved path (desktop) */}
          <div className="pointer-events-none absolute left-0 right-0 top-0 hidden lg:block">
            <svg
              className="h-28 w-full"
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="aixauTimelineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(110,243,255,0.55)" />
                  <stop offset="50%" stopColor="rgba(110,243,255,0.30)" />
                  <stop offset="100%" stopColor="rgba(138,91,255,0.45)" />
                </linearGradient>
              </defs>

              {/* base path */}
              <path
                d="M 40 60
                   C 160 5, 260 5, 320 60
                   S 480 115, 560 60
                   S 720 5, 800 60
                   S 920 115, 960 60"
                stroke="rgba(231,238,252,0.18)"
                strokeWidth="2"
                fill="none"
              />

              {/* animated gradient path */}
              <motion.path
                d="M 40 60
                   C 160 5, 260 5, 320 60
                   S 480 115, 560 60
                   S 720 5, 800 60
                   S 920 115, 960 60"
                stroke="url(#aixauTimelineGradient)"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 1.6, ease: "easeOut" }}
              />
            </svg>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {steps.map((step, i) => {
              const isActive = active === i;
              const curveOffset =
                i === 0 ? "lg:-translate-y-6" : i === 1 ? "lg:translate-y-6" : i === 2 ? "lg:-translate-y-2" : "lg:translate-y-10";
              return (
                <motion.div
                  key={step.label}
                  className={[
                    "relative rounded-2xl border border-border/70 bg-card p-6 transition-all",
                    "hover:-translate-y-0.5 hover:border-accent/30 hover:bg-muted/40",
                    isActive ? "border-accent/40 bg-muted/30" : "",
                    curveOffset,
                  ].join(" ")}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                >
                  {/* Step header */}
                  <div className="flex items-center gap-3">
                    <div
                      className={[
                        "flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold",
                        isActive ? "border-accent/50 bg-background" : "border-border/70 bg-background",
                      ].join(" ")}
                    >
                      {i + 1}
                    </div>
                    <h3 className="text-base font-semibold tracking-tight">{step.label}</h3>
                  </div>

                  {/* Bullets */}
                  <ul className="mt-5 space-y-2">
                    {step.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span
                          className={[
                            "mt-1.5 h-1.5 w-1.5 rounded-full",
                            isActive ? "bg-accent/70" : "bg-accent/40",
                          ].join(" ")}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

