import { createFileRoute } from "@tanstack/react-router";
import Profile from "@/pages/Profile";

export const Route = createFileRoute("/profile")({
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
  component: Profile,
});