import { createFileRoute } from "@tanstack/react-router";
import Doctors from "@/pages/Doctors";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title: "Doctors — Peta Pets" },
      { name: "description", content: "Meet the veterinary specialists at Peta Pets Clinic and book directly with your preferred doctor." },
      { property: "og:title", content: "Doctors — Peta Pets" },
      { property: "og:description", content: "Meet the veterinary specialists at Peta Pets Clinic and book directly with your preferred doctor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Doctors,
});