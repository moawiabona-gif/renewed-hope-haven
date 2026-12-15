import { createFileRoute } from "@tanstack/react-router";
import Services from "@/pages/Services";
import { servicePricesQuery } from "@/features/content/prices.functions";

export const Route = createFileRoute("/services")({
  loader: ({ context }) => context.queryClient.ensureQueryData(servicePricesQuery()),
  head: () => ({
    meta: [
      { title: "Services & Medicines — Peta Pets" },
      { name: "description", content: "Browse veterinary consultations, vaccinations, medicines, surgeries, examinations, grooming, and emergency care." },
      { property: "og:title", content: "Services & Medicines — Peta Pets" },
      { property: "og:description", content: "Browse veterinary consultations, vaccinations, medicines, surgeries, examinations, grooming, and emergency care." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});