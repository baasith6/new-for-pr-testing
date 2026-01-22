"use client";

import { useState } from "react";
import Link from "next/link";

type HeroPlatform = {
  id: string;
  label: string;
  name: string;
  status: "Coming soon" | "Pilot-ready";
  summary: string;
  bullets: string[];
  primaryHref: string;
};

const HERO_PLATFORMS: HeroPlatform[] = [
  {
    id: "ai",
    label: "AIXAU AI",
    name: "AIXAU AI",
    status: "Coming soon",
    summary:
      "Applied AI for decision support, evaluation, and research workflows—with reliability and monitoring as first-class concerns.",
    bullets: [
      "Evaluation-first workflows and observability",
      "Agentic assistants with clear guardrails",
      "Designed to plug into existing systems, not replace them overnight",
    ],
    primaryHref: "/platforms",
  },
  {
    id: "automate",
    label: "AIXAU Automate",
    name: "AIXAU Automate",
    status: "Coming soon",
    summary:
      "Orchestration and automation you can depend on, from low-risk tasks to business‑critical flows.",
    bullets: [
      "Workflow engine with explicit safety rails",
      "Monitoring, retries, and predictable rollouts",
      "Built for integration with both AI and traditional systems",
    ],
    primaryHref: "/platforms",
  },
  {
    id: "robotics",
    label: "AIXAU Robotics",
    name: "AIXAU Robotics",
    status: "Coming soon",
    summary:
      "A path from prototype robots to deployable autonomy, with safety, logging, and control at the center.",
    bullets: [
      "Sense–plan–act pipelines with observability",
      "Simulation and real‑world feedback loops",
      "Operational dashboards for autonomy in the field",
    ],
    primaryHref: "/platforms",
  },
  {
    id: "connect",
    label: "AIXAU Connect (IoT)",
    name: "AIXAU Connect (IoT)",
    status: "Coming soon",
    summary:
      "Secure device connectivity, telemetry, and alerting for fleets of assets—edge to cloud.",
    bullets: [
      "Device identity and lifecycle management patterns",
      "Time‑series telemetry and eventing",
      "Play nicely with existing OT/IT and cloud stacks",
    ],
    primaryHref: "/platforms",
  },
  {
    id: "id",
    label: "AIXAU ID (NFC)",
    name: "AIXAU ID (NFC)",
    status: "Coming soon",
    summary:
      "Tap‑based identity and interaction flows for people, devices, and products—with privacy in mind.",
    bullets: [
      "Secure NFC patterns for access and interactions",
      "Event trails suitable for compliance and analytics",
      "Composable journeys that can span multiple products",
    ],
    primaryHref: "/platforms",
  },
];

export function HeroPlatformSwitcher() {
  const [activeId, setActiveId] = useState<string>("ai");
  const active = HERO_PLATFORMS.find((p) => p.id === activeId) ?? HERO_PLATFORMS[0];

  return (
    <div className="rounded-2xl border border-border/70 bg-card p-6 sm:p-7 lg:p-8">
      <div className="flex flex-wrap gap-2">
        {HERO_PLATFORMS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActiveId(p.id)}
            className={[
              "rounded-full border px-3 py-1 text-xs transition-colors",
              p.id === activeId
                ? "border-border bg-background text-foreground"
                : "border-border/70 bg-card text-muted-foreground hover:bg-muted",
            ].join(" ")}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-border/70 bg-background p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs tracking-wide text-muted-foreground">Platform</div>
            <div className="mt-1 text-base font-semibold tracking-tight">{active.name}</div>
          </div>
          <span className="rounded-full border border-border/70 bg-card px-3 py-1 text-xs text-muted-foreground">
            {active.status}
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{active.summary}</p>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          {active.bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/60" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <Link
            href={active.primaryHref}
            className="inline-flex h-9 items-center justify-center rounded-full border border-border/70 bg-card px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            Learn more about platforms
          </Link>
        </div>
      </div>
    </div>
  );
}


