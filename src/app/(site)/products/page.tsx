import { Container } from "@/components/Container";
import { sanityFetch } from "@/lib/sanityFetch";
import { productsQuery } from "@/sanity/queries";

type Product = {
  _id: string;
  name: string;
  slug: string;
  comingSoon?: boolean;
  shortDescription?: string;
  highlights?: string[];
};

const fallbackProducts: Product[] = [
  { _id: "aixau-ai", name: "AIXAU AI", slug: "aixau-ai", comingSoon: true },
  { _id: "aixau-automate", name: "AIXAU Automate", slug: "aixau-automate", comingSoon: true },
  { _id: "aixau-robotics", name: "AIXAU Robotics", slug: "aixau-robotics", comingSoon: true },
  { _id: "aixau-connect", name: "AIXAU Connect (IoT)", slug: "aixau-connect", comingSoon: true },
  { _id: "aixau-id", name: "AIXAU ID (NFC)", slug: "aixau-id", comingSoon: true },
];

export default async function ProductsPage() {
  const products = (await sanityFetch<Product[]>(productsQuery)) || fallbackProducts;

  return (
    <Container className="py-14 sm:py-18">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Products & Platforms</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          AIXAU’s platform family spans intelligent AI systems, automation, robotics, IoT
          connectivity, and NFC identity experiences.
        </p>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div
            key={p._id}
            className="group relative rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:bg-muted"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-semibold tracking-tight">{p.name}</h2>
              {p.comingSoon ? (
                <span className="rounded-full border border-border/70 bg-background px-3 py-1 text-xs text-muted-foreground">
                  Coming soon
                </span>
              ) : null}
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {p.shortDescription ||
                "An enterprise-ready platform designed for reliability, security, and scale."}
            </p>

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
    </Container>
  );
}


