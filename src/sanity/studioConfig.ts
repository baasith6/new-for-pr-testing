import { defineConfig } from "sanity";
import { visionTool } from "@sanity/vision";
import { structureTool } from "sanity/structure";
import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID, isSanityConfigured } from "@/sanity/env";
import { schemaTypes } from "@/sanity/schemaTypes";

export const sanityEnvError = !isSanityConfigured;

export const studioConfig = defineConfig({
  name: "aixau-studio",
  title: "AIXAU Studio",
  projectId: SANITY_PROJECT_ID || "missing",
  dataset: SANITY_DATASET || "missing",
  apiVersion: SANITY_API_VERSION,
  basePath: "/studio",
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});


