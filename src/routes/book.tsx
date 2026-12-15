import { createFileRoute } from "@tanstack/react-router";
import Book from "@/pages/Book";
import { servicePricesQuery } from "@/features/content/prices.functions";

export const Route = createFileRoute("/book")({
  loader: ({ context }) => context.queryClient.ensureQueryData(servicePricesQuery()),
  head: () => ({
    meta: [
      { title: "Book Appointment — Peta Pets" },
      { name: "description", content: "Schedule a clinic or home veterinary visit at Peta Pets." },
      { property: "og:title", content: "Book Appointment — Peta Pets" },
      { property: "og:description", content: "Schedule a clinic or home veterinary visit at Peta Pets." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Book,
});