import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/profile")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard", replace: true });
  },
  head: () => ({
    meta: [
      { title: "My Pets & Profile — Peta Pets" },
      { name: "description", content: "Manage your pets, vaccination history, reminders, and language preferences at Peta Pets." },
      { property: "og:title", content: "My Pets & Profile — Peta Pets" },
      { property: "og:description", content: "Manage your pets, vaccination history, reminders, and language preferences at Peta Pets." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});