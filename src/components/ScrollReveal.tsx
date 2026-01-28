"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  direction?: "left" | "right" | "center";
  className?: string;
};

export function ScrollReveal({ children, direction = "center", className = "" }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "start 0.2"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.5, 1, 1]);
  
  let x = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0, 0, 0]);
  let scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.96, 0.98, 1, 1]);

  if (direction === "left") {
    x = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [-50, -20, 0, 0]);
  } else if (direction === "right") {
    x = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [50, 20, 0, 0]);
  }

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

