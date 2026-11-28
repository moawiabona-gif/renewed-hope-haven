import { createFileRoute } from "@tanstack/react-router";
import Faq from "@/pages/Faq";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Peta Pets" },
      { name: "description", content: "Frequently asked questions about appointments, home visits, vaccinations, and emergency care at Peta Pets." },
      { property: "og:title", content: "FAQ — Peta Pets" },
      { property: "og:description", content: "Frequently asked questions about appointments, home visits, vaccinations, and emergency care at Peta Pets." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Faq,
});