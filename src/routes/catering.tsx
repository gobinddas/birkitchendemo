import { createFileRoute } from "@tanstack/react-router";
import CateringPage from "../pages/CateringPage.jsx";

export const Route = createFileRoute("/catering")({
  head: () => ({
    meta: [
      { title: "Catering — Bir Kitchen" },
      { name: "description", content: "Authentic Nepali-Indian catering for offices, celebrations and events in San Francisco." },
      { property: "og:title", content: "Catering — Bir Kitchen" },
      { property: "og:description", content: "Authentic Nepali-Indian catering for offices, celebrations and events in San Francisco." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CateringPage,
});
