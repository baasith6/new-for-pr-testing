"use client";

import { NextStudio } from "next-sanity/studio";
import { studioConfig, sanityEnvError } from "@/sanity/studioConfig";

export const dynamic = "force-dynamic";

export default function StudioPage() {
  if (sanityEnvError) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="text-2xl font-semibold tracking-tight">Sanity is not configured yet</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Set <code className="rounded bg-card px-2 py-1">NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
          <code className="rounded bg-card px-2 py-1">NEXT_PUBLIC_SANITY_DATASET</code> in your{" "}
          <code className="rounded bg-card px-2 py-1">.env.local</code>, then restart the dev server.
        </p>
      </div>
    );
  }

  return <NextStudio config={studioConfig} />;
}


