"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { SystemDiagram } from "./SystemDiagram";
import { Card3D } from "./Card3D";

export function HeroStorytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Story beats: 0-0.15 (intro), 0.15-0.4 (explode), 0.4-0.65 (mid), 0.65-0.85 (reassemble), 0.85-1 (final)
  
  // Intro phase (0-15%)
  const introOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.15], [0, -30]);
  
  // Explode phase (15-40%)
  const explodeOpacity = useTransform(scrollYProgress, [0.1, 0.25, 0.4], [0, 1, 1]);
  const explodeY = useTransform(scrollYProgress, [0.15, 0.4], [30, 0]);
  
  // Mid phase (40-65%)
  const midOpacity = useTransform(scrollYProgress, [0.35, 0.5, 0.65], [0, 1, 1]);
  const midY = useTransform(scrollYProgress, [0.4, 0.65], [30, 0]);
  
  // Reassemble phase (65-85%)
  const reassembleOpacity = useTransform(scrollYProgress, [0.6, 0.75, 0.85], [0, 1, 1]);
  const reassembleY = useTransform(scrollYProgress, [0.65, 0.85], [30, 0]);
  
  // Final phase (85-100%)
  const finalOpacity = useTransform(scrollYProgress, [0.8, 0.95, 1], [0, 1, 1]);
  const finalY = useTransform(scrollYProgress, [0.85, 1], [30, 0]);

  // Background gradient intensity
  const bgIntensity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 0.8]);

  return (
    <section ref={containerRef} id="overview" className="relative h-[400vh] overflow-hidden">
      <div className="sticky top-0 flex h-screen items-center justify-center">
        {/* Advanced background lighting */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ opacity: bgIntensity }}
        >
          <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
          <div className="absolute -right-40 top-10 h-80 w-80 rounded-full bg-accent-2/15 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-3xl" />
          <div className="absolute inset-0 aixau-grid-bg opacity-50" />
        </motion.div>

        <div className="relative z-10 w-full max-w-7xl px-6 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left column - Text content */}
            <div className="relative lg:col-span-7 min-h-[400px]">
              {/* Story beat 1: Intro (0-15%) */}
              <motion.div
                style={{ opacity: introOpacity, y: introY }}
                className="absolute inset-0"
              >
                <p className="inline-flex items-center rounded-full border border-border/70 bg-card px-4 py-2 text-xs tracking-wide text-muted-foreground">
                  AIXAU · AI · Automation · Robotics · IoT · NFC
                </p>
                <h1 className="mt-6 text-balance bg-gradient-to-b from-foreground to-accent bg-clip-text text-4xl font-semibold leading-tight tracking-tight text-transparent sm:text-5xl">
                  Building Intelligent Autonomous Systems for the Future
                </h1>
                <p className="mt-6 text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
                  AIXAU is the parent company for a new generation of platforms—designed for
                  reliability, scalability, and ethical deployment across industries.
                </p>
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                        <Link
                          href="/platforms"
                          className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-accent/20 to-accent-2/20 px-6 text-sm font-medium text-foreground ring-1 ring-accent/30 transition-all hover:from-accent/30 hover:to-accent-2/30 hover:ring-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-background"
                          aria-label="Start a pilot conversation about AIXAU platforms"
                        >
                          Start a pilot conversation
                        </Link>
                        <Link
                          href="/investors"
                          className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-background"
                          aria-label="Review AIXAU investor roadmap"
                        >
                          Review our roadmap
                        </Link>
                      </div>
              </motion.div>

              {/* Story beat 2: Explode (15-40%) */}
              <motion.div
                style={{ opacity: explodeOpacity, y: explodeY }}
                className="absolute inset-0"
              >
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Precision-engineered for scale
                </h2>
                <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
                  Custom architectures, sealed systems, and optimized workflows deliver
                  production-grade reliability. Every component is tuned for balance, power, and
                  performance—hour after hour.
                </p>
              </motion.div>

              {/* Story beat 3: Mid (40-65%) */}
              <motion.div
                style={{ opacity: midOpacity, y: midY }}
                className="absolute inset-0"
              >
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Adaptive intelligence, redefined
                </h2>
                <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
                  Multi-layer monitoring listens in every direction. Real-time analysis adapts to
                  your environment. Your systems stay pure—complexity, noise, and chaos fade away.
                </p>
              </motion.div>

              {/* Story beat 4: Reassemble (65-85%) */}
              <motion.div
                style={{ opacity: reassembleOpacity, y: reassembleY }}
                className="absolute inset-0"
              >
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Immersive, lifelike performance
                </h2>
                <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
                  High-performance platforms unlock detail, depth, and texture in every operation.
                  AI-enhanced optimization restores clarity to complex workflows, so every process
                  feels alive.
                </p>
              </motion.div>

              {/* Story beat 5: Final (85-100%) */}
              <motion.div
                style={{ opacity: finalOpacity, y: finalY }}
                className="absolute inset-0"
              >
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Build everything. Feel nothing else.
                </h2>
                <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
                  AIXAU. Designed for focus, crafted for reliability. Engineered for enterprises,
                  offices, and everything in between.
                </p>
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                        <Link
                          href="/platforms"
                          className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-accent/20 to-accent-2/20 px-6 text-sm font-medium text-foreground ring-1 ring-accent/30 transition-all hover:from-accent/30 hover:to-accent-2/30 hover:ring-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-background"
                          aria-label="Experience AIXAU platforms"
                        >
                          Experience AIXAU
                        </Link>
                        <Link
                          href="/investors"
                          className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-background"
                          aria-label="See full AIXAU specifications"
                        >
                          See full specs
                        </Link>
                      </div>
              </motion.div>
            </div>

            {/* Right column - SystemDiagram */}
            <div className="lg:col-span-5">
              <SystemDiagram />
            </div>
          </div>

          {/* Domain cards - integrated into hero */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["AI", "Automation", "Robotics", "IoT", "NFC"].map((d) => (
              <div key={d} className="[perspective:1000px]">
                <Card3D intensity={10} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card px-4 py-5 text-sm text-muted-foreground transition-all hover:border-accent/30 aixau-shadow-premium hover:aixau-shadow-premium-hover aixau-rim-light aixau-ambient-glow">
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent/20 via-accent-2/20 to-accent/20 blur-sm" />
                      <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
                      <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
                    </div>
                    <div className="relative">
                      <div className="text-xs tracking-wide">Domain</div>
                      <div className="mt-2 text-base font-medium text-foreground">{d}</div>
                    </div>
                  </div>
                </Card3D>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

