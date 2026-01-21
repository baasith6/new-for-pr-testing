"use client";

import { useState } from "react";

type RoadmapItem = {
  title: string;
  desc: string;
  bullets: string[];
};

const ROADMAP: Array<{ phase: "Now" | "Next" | "Later"; items: RoadmapItem[] }> = [
  {
    phase: "Now",
    items: [
      {
        title: "Pilot framework",
        desc: "Repeatable delivery path from discovery to deployment-grade pilot.",
        bullets: ["Requirements + threat modeling", "Evaluation baselines", "Observability and reporting"],
      },
      {
        title: "Core platform foundations",
        desc: "Shared patterns across sub-products for reliability and security.",
        bullets: ["Identity + access patterns", "Telemetry + event pipelines", "Audit-friendly operations"],
      },
    ],
  },
  {
    phase: "Next",
    items: [
      {
        title: "Platform integrations",
        desc: "Integrate with CRMs, analytics, and partner systems without rework.",
        bullets: ["Webhooks + APIs", "RBAC and policy layers", "Partner onboarding workflows"],
      },
      {
        title: "Deployment automation",
        desc: "Safer and faster rollouts for autonomous components.",
        bullets: ["Environment promotion", "Runtime monitoring", "Rollback strategies"],
      },
    ],
  },
  {
    phase: "Later",
    items: [
      {
        title: "Vertical solutions",
        desc: "Productized bundles for targeted industries and repeatability.",
        bullets: ["Industry-specific workflows", "Compliance-aligned templates", "Reference deployments"],
      },
      {
        title: "Advanced autonomy",
        desc: "Higher capability with safety and transparency as requirements.",
        bullets: ["Guardrailed agents", "Explainability and auditing", "Human-in-the-loop controls"],
      },
    ],
  },
];

export function RoadmapTimeline() {
  const [open, setOpen] = useState<"Now" | "Next" | "Later">("Now");

  return (
    <div className="mt-12 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
      <div className="text-xs tracking-wide text-muted-foreground">Roadmap</div>
      <h2 className="mt-2 text-xl font-semibold tracking-tight">Now / Next / Later</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        A concise view of how we turn research into deployable systems and product platforms.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {(["Now", "Next", "Later"] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setOpen(p)}
            className={[
              "rounded-full border px-3 py-1 text-xs transition-colors",
              open === p
                ? "border-border bg-background text-foreground"
                : "border-border/70 bg-card text-muted-foreground hover:bg-muted",
            ].join(" ")}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {ROADMAP.find((r) => r.phase === open)!.items.map((i) => (
          <div key={i.title} className="rounded-2xl border border-border/70 bg-background p-5">
            <div className="text-base font-semibold">{i.title}</div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{i.desc}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {i.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/60" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}


