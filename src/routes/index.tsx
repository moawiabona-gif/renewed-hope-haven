import { createFileRoute } from "@tanstack/react-router";
import Home from "@/pages/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Peta Pets — بيتا بيتس | Veterinary Clinic" },
      { name: "description", content: "Book veterinary consultations, vaccinations, surgeries, grooming, and order pet medicines in Khartoum." },
      { property: "og:title", content: "Peta Pets — بيتا بيتس | Veterinary Clinic" },
      { property: "og:description", content: "Book veterinary consultations, vaccinations, surgeries, grooming, and order pet medicines in Khartoum." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
