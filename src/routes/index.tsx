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
      { property: "og:image", content: "https://api.whacka.app/storage/v1/object/public/app-images/projects/3ffcba02-ca55-4aae-8f0e-c7c758579b11/gen-75b51991-1795876075723.webp" },
      { name: "twitter:image", content: "https://api.whacka.app/storage/v1/object/public/app-images/projects/3ffcba02-ca55-4aae-8f0e-c7c758579b11/gen-75b51991-1795876075723.webp" },
    ],
  }),
  component: Home,
});
