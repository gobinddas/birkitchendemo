import { createFileRoute } from "@tanstack/react-router";
import AdminPage from "../pages/AdminPage.jsx";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Bir Kitchen" },
      { name: "description", content: "Manage Bir Kitchen products, categories and orders." },
      { property: "og:title", content: "Admin — Bir Kitchen" },
      { property: "og:description", content: "Manage Bir Kitchen products, categories and orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdminPage,
});
