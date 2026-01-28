"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Card3D } from "./Card3D";

type Platform = {
  _id: string;
  name: string;
  slug: string;
  comingSoon?: boolean;
  shortDescription?: string;
};

type StickyPlatformShowcaseProps = {
  platforms: Platform[];
};

export function StickyPlatformShowcase({ platforms }: StickyPlatformShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Map scroll progress to rotation and scale
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 15, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.8]);

  return (
    <section ref={containerRef} className="relative h-[200vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div
          className="w-full max-w-4xl px-6 sm:px-8"
          style={{ opacity, scale }}
        >
          <motion.div
            className="mb-12 text-center"
            style={{ rotateY }}
          >
            <h2 className="bg-gradient-to-b from-foreground to-accent/80 bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl">
              Platform Showcase
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Scroll to explore our platform ecosystem
            </p>
          </motion.div>

          {/* Stack layout instead of grid */}
          <div className="relative mx-auto max-w-2xl" style={{ minHeight: "500px" }}>
            {platforms.slice(0, 5).map((platform, i) => {
              // Each card appears sequentially as you scroll
              const cardStart = i * 0.15;
              const cardMid = cardStart + 0.1;
              const cardEnd = cardStart + 0.25;
              
              const cardProgress = useTransform(
                scrollYProgress,
                [cardStart, cardMid, cardEnd],
                [0, 1, 1]
              );
              
              // Stack effect: each card slightly offset and scaled
              const cardY = useTransform(cardProgress, [0, 1], [100, i * 8]);
              const cardOpacity = useTransform(cardProgress, [0, 0.3, 1], [0, 1, 1]);
              const cardScale = useTransform(cardProgress, [0, 1], [0.9, 1 - i * 0.03]);
              const cardZ = useTransform(cardProgress, [0, 1], [-i * 20, 0]);

              return (
                <motion.div
                  key={platform._id}
                  style={{ 
                    y: cardY, 
                    opacity: cardOpacity, 
                    scale: cardScale,
                    zIndex: platforms.length - i,
                    translateZ: cardZ,
                  }}
                  className="absolute left-0 right-0 [perspective:1000px]"
                >
                  <div className="relative">
                    <Card3D intensity={12} className="h-full">
                      <div className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all hover:border-accent/30 hover:shadow-[0_0_40px_-10px_rgba(110,243,255,0.5)]">
                        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-accent/20 via-accent-2/20 to-accent/20 blur-sm" />
                          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
                          <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
                        </div>
                        <div className="relative">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-base font-semibold tracking-tight">{platform.name}</h3>
                            {platform.comingSoon ? (
                              <span className="rounded-full border border-border/70 bg-background px-3 py-1 text-xs text-muted-foreground">
                                Coming soon
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-3 text-sm leading-6 text-muted-foreground">
                            {platform.shortDescription ||
                              "A focused platform designed for secure, scalable deployment in real-world environments."}
                          </p>
                        </div>
                      </div>
                    </Card3D>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="mt-12 text-center"
            style={{ opacity: useTransform(scrollYProgress, [0.6, 0.9], [0, 1]) }}
          >
            <Link
              href="/platforms"
              className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Explore all platforms
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

