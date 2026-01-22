"use client";

import { motion } from "framer-motion";

export function SystemDiagram() {
  return (
    <div className="relative rounded-2xl border border-border/70 bg-card p-6">
      <div className="mb-4 text-xs tracking-wide text-muted-foreground">System architecture</div>
      <div className="relative h-[280px] w-full">
        {/* Input layer */}
        <div className="absolute left-0 top-0 flex flex-col gap-2">
          <div className="rounded-lg border border-border/70 bg-background px-3 py-2 text-xs font-medium">
            Devices
          </div>
          <div className="rounded-lg border border-border/70 bg-background px-3 py-2 text-xs font-medium">
            Data
          </div>
        </div>

        {/* Arrow 1 */}
        <svg className="absolute left-20 top-8 h-12 w-24" viewBox="0 0 100 20">
          <motion.path
            d="M 0 10 L 80 10"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            className="text-accent/60"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
          />
          <motion.polygon
            points="80,10 75,5 75,15"
            fill="currentColor"
            className="text-accent/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          />
        </svg>

        {/* AIXAU Core */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-accent/40 bg-gradient-to-br from-accent/10 to-accent-2/10 px-4 py-3 backdrop-blur-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-xs font-semibold text-foreground">AIXAU Core</div>
          <div className="mt-1 text-[10px] text-muted-foreground">Platforms & Infrastructure</div>
        </motion.div>

        {/* Arrow 2 */}
        <svg className="absolute right-20 top-1/2 h-12 w-24 -translate-y-1/2" viewBox="0 0 100 20">
          <motion.path
            d="M 0 10 L 80 10"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            className="text-accent/60"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
          />
          <motion.polygon
            points="80,10 75,5 75,15"
            fill="currentColor"
            className="text-accent/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
          />
        </svg>

        {/* Output platforms */}
        <div className="absolute right-0 top-0 flex flex-col gap-2">
          {["AI", "Automate", "Robotics", "Connect", "ID"].map((p, i) => (
            <motion.div
              key={p}
              className="rounded-lg border border-border/70 bg-background px-3 py-2 text-xs font-medium"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.1 }}
            >
              {p}
            </motion.div>
          ))}
        </div>

        {/* Outcomes label */}
        <div className="absolute bottom-0 right-0 text-right">
          <div className="text-[10px] text-muted-foreground">→ Outcomes</div>
        </div>
      </div>
    </div>
  );
}

