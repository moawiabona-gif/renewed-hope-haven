import { createFileRoute } from "@tanstack/react-router";
import Book from "@/pages/Book";

export const Route = createFileRoute("/book")({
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