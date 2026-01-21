import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;

if (!projectId || !dataset) {
  console.error(
    "Missing env: set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET before seeding."
  );
  process.exit(1);
}

if (!token) {
  console.error(
    "Missing env: set SANITY_WRITE_TOKEN (a Sanity API token with write access) before seeding."
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01",
  token,
  useCdn: false,
});

const siteSettingsId = "siteSettings";

const docs = [
  {
    _id: siteSettingsId,
    _type: "siteSettings",
    companyName: "AIXAU",
    tagline: "Building Intelligent Autonomous Systems for the Future",
    defaultSeoTitle: "AIXAU",
    defaultSeoDescription:
      "AIXAU builds intelligent, autonomous systems across AI, automation, robotics, IoT, and NFC technologies.",
  },
  { _type: "page", title: "About AIXAU", slug: { _type: "slug", current: "about" } },
  { _type: "page", title: "Products & Platforms", slug: { _type: "slug", current: "products" } },
  { _type: "page", title: "Research & Innovation", slug: { _type: "slug", current: "research" } },
  { _type: "page", title: "Contact & Partnerships", slug: { _type: "slug", current: "contact" } },
  {
    _type: "product",
    name: "AIXAU AI",
    slug: { _type: "slug", current: "aixau-ai" },
    comingSoon: true,
  },
  {
    _type: "product",
    name: "AIXAU Automate",
    slug: { _type: "slug", current: "aixau-automate" },
    comingSoon: true,
  },
  {
    _type: "product",
    name: "AIXAU Robotics",
    slug: { _type: "slug", current: "aixau-robotics" },
    comingSoon: true,
  },
  {
    _type: "product",
    name: "AIXAU Connect (IoT)",
    slug: { _type: "slug", current: "aixau-connect" },
    comingSoon: true,
  },
  {
    _type: "product",
    name: "AIXAU ID (NFC)",
    slug: { _type: "slug", current: "aixau-id" },
    comingSoon: true,
  },
];

async function main() {
  console.log("Seeding Sanity dataset:", { projectId, dataset });

  // Upsert siteSettings singleton
  await client.createOrReplace(docs[0]);

  // Create remaining docs if they don't exist (best effort)
  for (const doc of docs.slice(1)) {
    try {
      await client.create(doc);
    } catch (err) {
      // Ignore conflicts (document already exists)
      const msg = String(err?.message || err);
      if (!msg.includes("already exists") && !msg.includes("Conflict")) throw err;
    }
  }

  console.log("Seed complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});


