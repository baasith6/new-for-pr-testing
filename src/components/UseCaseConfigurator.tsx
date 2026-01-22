"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const INDUSTRIES = [
  "Manufacturing",
  "Logistics & Warehousing",
  "Healthcare",
  "Retail",
  "Energy",
  "Smart Buildings",
  "Research Labs",
] as const;

const GOALS = [
  "Reduce operational cost",
  "Increase reliability & monitoring",
  "Automate repetitive workflows",
  "Enable connected assets & tracking",
  "Improve identity/access experiences",
  "Accelerate research & analysis",
] as const;

type Recommendation = {
  title: string;
  platforms: string[];
  note: string;
};

function getRecommendation(industry: string, goal: string): Recommendation {
  // Corporate-safe heuristic mapping (no overpromises).
  if (goal.includes("identity") || goal.includes("access")) {
    return {
      title: "Identity + Interaction stack",
      platforms: ["AIXAU ID (NFC)", "AIXAU Connect (IoT)"],
      note: "Secure tap-to-identify and device interactions with audit-friendly patterns.",
    };
  }
  if (goal.includes("connected") || goal.includes("tracking")) {
    return {
      title: "Connected assets stack",
      platforms: ["AIXAU Connect (IoT)", "AIXAU Automate"],
      note: "Telemetry + orchestration for visibility, alerts, and repeatable operations.",
    };
  }
  if (goal.includes("Automate")) {
    return {
      title: "Automation-first stack",
      platforms: ["AIXAU Automate", "AIXAU AI"],
      note: "Workflow orchestration enhanced with AI decision support where appropriate.",
    };
  }
  if (goal.includes("research") || industry.includes("Research")) {
    return {
      title: "AI research assistance stack",
      platforms: ["AIXAU AI"],
      note: "Evaluation-driven AI workflows to accelerate analysis and knowledge work.",
    };
  }
  if (industry.includes("Logistics") || industry.includes("Manufacturing")) {
    return {
      title: "Operations autonomy stack",
      platforms: ["AIXAU Automate", "AIXAU Robotics", "AIXAU Connect (IoT)"],
      note: "Orchestrate automation, integrate robotics where needed, and connect assets for observability.",
    };
  }

  return {
    title: "Platform starter set",
    platforms: ["AIXAU AI", "AIXAU Automate"],
    note: "A practical baseline for pilots: decision support + orchestration.",
  };
}

export function UseCaseConfigurator({ compact = false }: { compact?: boolean }) {
  const [industry, setIndustry] = useState<(typeof INDUSTRIES)[number]>(INDUSTRIES[0]);
  const [goal, setGoal] = useState<(typeof GOALS)[number]>(GOALS[0]);

  const rec = useMemo(() => getRecommendation(industry, goal), [industry, goal]);

  const mailto = useMemo(() => {
    const subject = `AIXAU Pilot Inquiry — ${industry}`;
    const body = [
      `Industry: ${industry}`,
      `Goal: ${goal}`,
      `Recommended stack: ${rec.platforms.join(", ")}`,
      "",
      "Context:",
      "- Company / org:",
      "- Timeline:",
      "- Current systems:",
      "- Success criteria:",
    ].join("\n");

    return `mailto:partnerships@aixau.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }, [industry, goal, rec.platforms]);

  return (
    <div className="mt-12 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs tracking-wide text-muted-foreground">Interactive</div>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">Use‑case configurator</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Choose your industry and goal to see a suggested platform stack for a pilot conversation.
          </p>
        </div>
      </div>

      <div className={`mt-6 grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="space-y-2 text-sm">
          <div className="text-xs tracking-wide text-muted-foreground">Industry</div>
          <select
            className="w-full rounded-xl border border-border/70 bg-background px-3 py-2 text-sm text-foreground"
            value={industry}
            onChange={(e) => setIndustry(e.target.value as any)}
          >
            {INDUSTRIES.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm">
          <div className="text-xs tracking-wide text-muted-foreground">Primary goal</div>
          <select
            className="w-full rounded-xl border border-border/70 bg-background px-3 py-2 text-sm text-foreground"
            value={goal}
            onChange={(e) => setGoal(e.target.value as any)}
          >
            {GOALS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
      </div>

        <div className={`mt-6 rounded-2xl border border-border/70 bg-background p-5 ${compact ? "" : ""}`}>
        <div className="text-xs tracking-wide text-muted-foreground">Recommendation</div>
        <div className="mt-2 text-base font-semibold">{rec.title}</div>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{rec.note}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {rec.platforms.map((p) => (
            <span
              key={p}
              className="rounded-full border border-border/70 bg-card px-3 py-1 text-xs text-muted-foreground"
            >
              {p}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={mailto}
          className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:opacity-90"
        >
          Request a pilot
        </a>
        <Link
          href="/contact"
          className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          Contact & partnerships
        </Link>
      </div>
    </div>
  );
}


