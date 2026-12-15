import { createFileRoute } from "@tanstack/react-router";
import AdminPage from "@/features/admin/AdminPage";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Peta Pets" },
      { name: "description", content: "Private Peta Pets clinic administration." },
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { property: "og:title", content: "Admin Dashboard — Peta Pets" },
      { property: "og:description", content: "Private clinic administration." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});
