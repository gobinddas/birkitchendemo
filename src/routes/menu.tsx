import { createFileRoute } from "@tanstack/react-router";
import MenuPage from "../pages/MenuPage.jsx";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Bir Kitchen" },
      { name: "description", content: "Browse the Bir Kitchen menu and order momos, curries, tandoori and biryani online." },
      { property: "og:title", content: "Menu — Bir Kitchen" },
      { property: "og:description", content: "Browse the Bir Kitchen menu and order momos, curries, tandoori and biryani online." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});
