"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export function SystemDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasSection, setHasSection] = useState(false);

  useEffect(() => {
    // Find the parent section (hero section with id="overview")
    const section = containerRef.current?.closest("section#overview") as HTMLElement;
    if (section) {
      sectionRef.current = section;
      setHasSection(true);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: hasSection ? (sectionRef as React.RefObject<HTMLElement>) : containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  // Map scroll to explode amount (0 = together, 1 = fully exploded)
  const explodeProgress = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  
  // Input layer positions
  const inputX = useTransform(explodeProgress, [0, 1], [0, -40]);
  const inputY = useTransform(explodeProgress, [0, 1], [0, -20]);
  
  // Core scale and position
  const coreScale = useTransform(explodeProgress, [0, 1], [1, 1.1]);
  const coreY = useTransform(explodeProgress, [0, 1], [0, 10]);
  
  // Output platforms positions
  const outputX = useTransform(explodeProgress, [0, 1], [0, 40]);
  const outputY = useTransform(explodeProgress, [0, 1], [0, -30]);
  
  // Arrow opacity
  const arrowOpacity = useTransform(explodeProgress, [0, 0.3, 0.7, 1], [1, 0.3, 0.3, 1]);

  const platforms = ["AI", "Automate", "Robotics", "Connect", "ID"];

  return (
    <div ref={containerRef} className="relative rounded-2xl border border-border/70 bg-card p-6">
      <div className="mb-4 text-xs tracking-wide text-muted-foreground">System architecture</div>
      <div className="relative h-[280px] w-full">
        {/* Input layer */}
        <motion.div
          className="absolute left-0 top-0 flex flex-col gap-2"
          style={{ x: inputX, y: inputY }}
        >
          <div className="rounded-lg border border-border/70 bg-background px-3 py-2 text-xs font-medium">
            Devices
          </div>
          <div className="rounded-lg border border-border/70 bg-background px-3 py-2 text-xs font-medium">
            Data
          </div>
        </motion.div>

        {/* Arrow 1 */}
        <motion.svg
          className="absolute left-20 top-8 h-12 w-24"
          viewBox="0 0 100 20"
          style={{ opacity: arrowOpacity }}
        >
          <motion.path
            d="M 0 10 L 80 10"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            className="text-accent/60"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.3 }}
          />
          <motion.polygon
            points="80,10 75,5 75,15"
            fill="currentColor"
            className="text-accent/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.8 }}
          />
        </motion.svg>

        {/* AIXAU Core */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-accent/40 bg-gradient-to-br from-accent/10 to-accent-2/10 px-4 py-3 backdrop-blur-sm"
          style={{ scale: coreScale, y: coreY }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-xs font-semibold text-foreground">AIXAU Core</div>
          <div className="mt-1 text-[10px] text-muted-foreground">Platforms & Infrastructure</div>
        </motion.div>

        {/* Arrow 2 */}
        <motion.svg
          className="absolute right-20 top-1/2 h-12 w-24 -translate-y-1/2"
          viewBox="0 0 100 20"
          style={{ opacity: arrowOpacity }}
        >
          <motion.path
            d="M 0 10 L 80 10"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            className="text-accent/60"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 1 }}
          />
          <motion.polygon
            points="80,10 75,5 75,15"
            fill="currentColor"
            className="text-accent/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 2.5 }}
          />
        </motion.svg>

        {/* Output platforms */}
        <div className="absolute right-0 top-0 flex flex-col gap-2">
          {platforms.map((p, i) => {
            const platformX = useTransform(explodeProgress, [0, 1], [0, 40 + i * 5]);
            const platformY = useTransform(explodeProgress, [0, 1], [0, -30 - i * 8]);
            
            return (
              <motion.div
                key={p}
                className="rounded-lg border border-border/70 bg-background px-3 py-2 text-xs font-medium"
                style={{ x: platformX, y: platformY }}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2 + i * 0.1 }}
              >
                {p}
              </motion.div>
            );
          })}
        </div>

        {/* Outcomes label */}
        <div className="absolute bottom-0 right-0 text-right">
          <div className="text-[10px] text-muted-foreground">→ Outcomes</div>
        </div>
      </div>
    </div>
  );
}

