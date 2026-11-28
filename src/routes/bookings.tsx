import { createFileRoute } from "@tanstack/react-router";
import MyBookings from "@/pages/MyBookings";

export const Route = createFileRoute("/bookings")({
  head: () => ({
    meta: [
      { title: "My Bookings — Peta Pets" },
      { name: "description", content: "View, manage, and follow up on your Peta Pets veterinary appointments." },
      { property: "og:title", content: "My Bookings — Peta Pets" },
      { property: "og:description", content: "View, manage, and follow up on your Peta Pets veterinary appointments." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MyBookings,
});