import { createFileRoute } from "@tanstack/react-router";
import HomePage from "../pages/HomePage.jsx";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bir Kitchen — Nepali-Indian Restaurant in San Francisco" },
      { name: "description", content: "Family-owned Nepali-Indian restaurant at 3111 24th St. Order momos, biryani and curries online for pickup or delivery." },
      { property: "og:title", content: "Bir Kitchen — Nepali-Indian Restaurant in San Francisco" },
      { property: "og:description", content: "Family-owned Nepali-Indian restaurant at 3111 24th St. Order momos, biryani and curries online for pickup or delivery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
