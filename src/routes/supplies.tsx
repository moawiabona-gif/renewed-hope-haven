import { createFileRoute } from "@tanstack/react-router";
import SuppliesPage from "@/components/peta/SuppliesPage";
import { catalogQuery } from "@/features/store/catalog.functions";

export const Route = createFileRoute("/supplies")({
  loader: ({ context }) => context.queryClient.ensureQueryData(catalogQuery()),
  validateSearch: (search: Record<string, unknown>): { cat?: string } => {
    const cat = search["cat"];
    return typeof cat === "string" && cat ? { cat } : {};
  },
  head: () => ({
    meta: [
      { title: "المستلزمات — Peta Pets" },
      { name: "description", content: "Pet accessories, dry food and cat litter from Peta Pets, with prices in SDG and ordering on WhatsApp." },
      { property: "og:title", content: "المستلزمات — Peta Pets" },
      { property: "og:description", content: "Pet accessories, dry food and cat litter from Peta Pets, with prices in SDG and ordering on WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SuppliesRoute,
});

function SuppliesRoute() {
  const { cat } = Route.useSearch();
  return <SuppliesPage {...(cat ? { categoryId: cat } : {})} />;
}
