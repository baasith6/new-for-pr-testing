"use client";

import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { useRef, ReactNode, useEffect, useState } from "react";

type Card3DProps = {
  children: ReactNode;
  className?: string;
  intensity?: number;
};

export function Card3D({ children, className = "", intensity = 15 }: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || "ontouchstart" in window);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const shouldDisable3D = prefersReducedMotion || isMobile;

  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], shouldDisable3D ? [0, 0] : [intensity, -intensity]),
    {
      stiffness: 300,
      damping: 30,
    }
  );
  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], shouldDisable3D ? [0, 0] : [-intensity, intensity]),
    {
      stiffness: 300,
      damping: 30,
    }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldDisable3D || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / (rect.width / 2));
    y.set((e.clientY - centerY) / (rect.height / 2));
  };

  const handleMouseLeave = () => {
    if (!shouldDisable3D) {
      x.set(0);
      y.set(0);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: shouldDisable3D ? 0 : rotateX,
        rotateY: shouldDisable3D ? 0 : rotateY,
        transformStyle: shouldDisable3D ? undefined : "preserve-3d",
      }}
      className={className}
    >
      <div style={{ transform: shouldDisable3D ? undefined : "translateZ(20px)" }}>{children}</div>
    </motion.div>
  );
}

