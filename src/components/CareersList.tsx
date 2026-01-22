"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Job = {
  _id: string;
  title: string;
  slug?: string;
  location?: string;
  type?: string;
  level?: string;
  summary?: string;
  applyUrl?: string;
  applyEmail?: string;
};

function uniq(values: Array<string | undefined>) {
  return Array.from(new Set(values.filter(Boolean) as string[])).sort((a, b) => a.localeCompare(b));
}

export function CareersList({ jobs }: { jobs: Job[] }) {
  const locations = useMemo(() => uniq(jobs.map((j) => j.location)), [jobs]);
  const types = useMemo(() => uniq(jobs.map((j) => j.type)), [jobs]);
  const levels = useMemo(() => uniq(jobs.map((j) => j.level)), [jobs]);

  const [location, setLocation] = useState<string>("All");
  const [type, setType] = useState<string>("All");
  const [level, setLevel] = useState<string>("All");

  const filtered = useMemo(() => {
    return jobs.filter((j) => {
      if (location !== "All" && j.location !== location) return false;
      if (type !== "All" && j.type !== type) return false;
      if (level !== "All" && j.level !== level) return false;
      return true;
    });
  }, [jobs, location, type, level]);

  return (
    <div className="mt-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-border/70 bg-card p-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="space-y-2 text-sm">
            <div className="text-xs tracking-wide text-muted-foreground">Location</div>
            <select
              className="w-full rounded-xl border border-border/70 bg-background px-3 py-2 text-sm text-foreground"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option value="All">All</option>
              {locations.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm">
            <div className="text-xs tracking-wide text-muted-foreground">Type</div>
            <select
              className="w-full rounded-xl border border-border/70 bg-background px-3 py-2 text-sm text-foreground"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="All">All</option>
              {types.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm">
            <div className="text-xs tracking-wide text-muted-foreground">Level</div>
            <select
              className="w-full rounded-xl border border-border/70 bg-background px-3 py-2 text-sm text-foreground"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="All">All</option>
              {levels.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="button"
          onClick={() => {
            setLocation("All");
            setType("All");
            setLevel("All");
          }}
          className="inline-flex h-10 items-center justify-center rounded-full border border-border/70 bg-background px-4 text-sm text-foreground transition-colors hover:bg-muted"
        >
          Reset
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((j) => {
          const detailHref = j.slug ? `/careers/${j.slug}` : undefined;
          const applyHref = j.applyUrl
            ? j.applyUrl
            : `mailto:${j.applyEmail || "careers@aixau.com"}?subject=${encodeURIComponent(
                `AIXAU Application — ${j.title}`
              )}`;

          return (
            <div key={j._id} className="rounded-2xl border border-border/70 bg-card p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold tracking-tight">{j.title}</h3>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                {j.location ? (
                  <span className="rounded-full border border-border/70 bg-background px-3 py-1">
                    {j.location}
                  </span>
                ) : null}
                {j.type ? (
                  <span className="rounded-full border border-border/70 bg-background px-3 py-1">{j.type}</span>
                ) : null}
                {j.level ? (
                  <span className="rounded-full border border-border/70 bg-background px-3 py-1">{j.level}</span>
                ) : null}
              </div>
              {j.summary ? <p className="mt-4 text-sm leading-6 text-muted-foreground">{j.summary}</p> : null}
              <div className="mt-6 flex items-center gap-4">
                {detailHref ? (
                  <Link className="text-sm text-foreground underline underline-offset-4" href={detailHref}>
                    View role
                  </Link>
                ) : null}
                <a
                  href={applyHref}
                  target={j.applyUrl ? "_blank" : undefined}
                  rel={j.applyUrl ? "noopener noreferrer" : undefined}
                  className="text-sm text-foreground underline underline-offset-4"
                >
                  Apply
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {!filtered.length ? (
        <div className="mt-6 rounded-2xl border border-border/70 bg-card p-6 text-sm text-muted-foreground">
          No roles match your filters.
        </div>
      ) : null}
    </div>
  );
}


