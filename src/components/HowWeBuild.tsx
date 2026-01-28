"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, BarChart3, Rocket } from "lucide-react";
import { Card3D } from "./Card3D";

const principles = [
  {
    Icon: CheckCircle2,
    title: "Reliability first",
    desc: "SLAs, monitoring, rollback",
  },
  {
    Icon: ShieldCheck,
    title: "Security by design",
    desc: "Threat modeling, least privilege",
  },
  {
    Icon: BarChart3,
    title: "Evaluation over guesswork",
    desc: "Metrics, experiments",
  },
  {
    Icon: Rocket,
    title: "Partner-grade delivery",
    desc: "Pilots → rollout → operate",
  },
];

export function HowWeBuild() {
  return (
    <section className="border-y border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <div className="mb-8 text-center">
          <h2 className="bg-gradient-to-b from-foreground to-accent/80 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
            How we build
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Engineering principles that guide every system we ship
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              className="[perspective:1000px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card3D intensity={10} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-xl border border-border/70 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-accent/30 hover:bg-muted/50 aixau-shadow-premium hover:aixau-shadow-premium-hover aixau-rim-light aixau-ambient-glow">
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-accent/20 via-accent-2/20 to-accent/20 blur-sm" />
                <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
                <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-2/10 blur-2xl" />
              </div>
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-background">
                <p.Icon className="h-5 w-5 text-foreground" />
              </div>
                  <h3 className="text-sm font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{p.desc}</p>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

