import { createFileRoute } from "@tanstack/react-router";
import OrdersPage from "../pages/OrdersPage.jsx";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "My Orders — Bir Kitchen" },
      { name: "description", content: "See your recent Bir Kitchen orders." },
      { property: "og:title", content: "My Orders — Bir Kitchen" },
      { property: "og:description", content: "See your recent Bir Kitchen orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrdersPage,
});
