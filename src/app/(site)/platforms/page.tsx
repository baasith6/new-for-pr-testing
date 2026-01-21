import { Container } from "@/components/Container";
import { PortableText } from "@/components/PortableText";
import { sanityFetch } from "@/lib/sanityFetch";
import { pageBySlugQuery, productsQuery } from "@/sanity/queries";
import { PlatformExplorer, type Platform } from "@/components/PlatformExplorer";
import { UseCaseConfigurator } from "@/components/UseCaseConfigurator";

type Product = {
  _id: string;
  name: string;
  slug: string;
  comingSoon?: boolean;
  shortDescription?: string;
  highlights?: string[];
  domains?: Array<"AI" | "Automation" | "Robotics" | "IoT" | "NFC">;
  pilotReady?: boolean;
};

export default async function PlatformsPage() {
  const page = await sanityFetch<any>(pageBySlugQuery, { slug: "platforms" });
  const products = (await sanityFetch<Product[]>(productsQuery)) || [];
  const platformList: Product[] =
    products.length > 0
      ? products
      : [
          { _id: "aixau-ai", name: "AIXAU AI", slug: "aixau-ai", comingSoon: true, domains: ["AI"], pilotReady: false },
          {
            _id: "aixau-automate",
            name: "AIXAU Automate",
            slug: "aixau-automate",
            comingSoon: true,
            domains: ["Automation"],
            pilotReady: false,
          },
          {
            _id: "aixau-robotics",
            name: "AIXAU Robotics",
            slug: "aixau-robotics",
            comingSoon: true,
            domains: ["Robotics"],
            pilotReady: false,
          },
          {
            _id: "aixau-connect",
            name: "AIXAU Connect (IoT)",
            slug: "aixau-connect",
            comingSoon: true,
            domains: ["IoT"],
            pilotReady: false,
          },
          { _id: "aixau-id", name: "AIXAU ID (NFC)", slug: "aixau-id", comingSoon: true, domains: ["NFC"], pilotReady: false },
        ];

  return (
    <Container className="py-14 sm:py-18">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {page?.title || "Platforms"}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          {page?.summary ||
            "AIXAU is the parent company for a family of platforms across AI, automation, robotics, IoT, and NFC. Products may be marked as coming soon while we onboard partners and pilots."}
        </p>
      </header>

      {page?.content ? (
        <div className="mt-10 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
          <PortableText value={page.content} />
        </div>
      ) : null}

      <PlatformExplorer platforms={platformList as Platform[]} />

      <UseCaseConfigurator />
    </Container>
  );
}


