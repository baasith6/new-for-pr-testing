import { createClient } from "@sanity/client";
import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from "@/sanity/env";

export const sanityClient = createClient({
  projectId: SANITY_PROJECT_ID || "missing",
  dataset: SANITY_DATASET || "missing",
  apiVersion: SANITY_API_VERSION,
  useCdn: true,
});


