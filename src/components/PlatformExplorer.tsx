"use client";

import { useMemo, useState } from "react";

export type Domain = "AI" | "Automation" | "Robotics" | "IoT" | "NFC";

export type Platform = {
  _id: string;
  name: string;
  slug: string;
  comingSoon?: boolean;
  shortDescription?: string;
  highlights?: string[];
  domains?: Domain[];
  pilotReady?: boolean;
};

const ALL_DOMAINS: Domain[] = ["AI", "Automation", "Robotics", "IoT", "NFC"];

export function PlatformExplorer({ platforms }: { platforms: Platform[] }) {
  const [selectedDomain, setSelectedDomain] = useState<Domain | "All">("All");
  const [showComingSoon, setShowComingSoon] = useState(true);
  const [showPilotReadyOnly, setShowPilotReadyOnly] = useState(false);

  const filtered = useMemo(() => {
    return platforms.filter((p) => {
      if (!showComingSoon && p.comingSoon) return false;
      if (showPilotReadyOnly && !p.pilotReady) return false;
      if (selectedDomain === "All") return true;
      return (p.domains || []).includes(selectedDomain);
    });
  }, [platforms, selectedDomain, showComingSoon, showPilotReadyOnly]);

  return (
    <div className="mt-10">
      <div className="flex flex-col gap-4 rounded-2xl border border-border/70 bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedDomain("All")}
            className={[
              "rounded-full border px-3 py-1 text-xs transition-colors",
              selectedDomain === "All"
                ? "border-border bg-background text-foreground"
                : "border-border/70 bg-card text-muted-foreground hover:bg-muted",
            ].join(" ")}
          >
            All
          </button>
          {ALL_DOMAINS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setSelectedDomain(d)}
              className={[
                "rounded-full border px-3 py-1 text-xs transition-colors",
                selectedDomain === d
                  ? "border-border bg-background text-foreground"
                  : "border-border/70 bg-card text-muted-foreground hover:bg-muted",
              ].join(" ")}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={showComingSoon}
              onChange={(e) => setShowComingSoon(e.target.checked)}
            />
            Show coming soon
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={showPilotReadyOnly}
              onChange={(e) => setShowPilotReadyOnly(e.target.checked)}
            />
            Pilot-ready only
          </label>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div key={p._id} className="rounded-2xl border border-border/70 bg-card p-6">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-semibold tracking-tight">{p.name}</h2>
              <div className="flex flex-col items-end gap-2">
                {p.pilotReady ? (
                  <span className="rounded-full border border-border/70 bg-background px-3 py-1 text-xs text-foreground">
                    Pilot-ready
                  </span>
                ) : null}
                {p.comingSoon ? (
                  <span className="rounded-full border border-border/70 bg-background px-3 py-1 text-xs text-muted-foreground">
                    Coming soon
                  </span>
                ) : null}
              </div>
            </div>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {p.shortDescription ||
                "A focused platform designed for secure, scalable deployment in real-world environments."}
            </p>

            {p.domains?.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {p.domains.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-border/70 bg-background px-3 py-1 text-xs text-muted-foreground"
                  >
                    {d}
                  </span>
                ))}
              </div>
            ) : null}

            {p.highlights?.length ? (
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {p.highlights.slice(0, 3).map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/60" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>

      {!filtered.length ? (
        <div className="mt-6 rounded-2xl border border-border/70 bg-card p-6 text-sm text-muted-foreground">
          No platforms match these filters.
        </div>
      ) : null}
    </div>
  );
}


