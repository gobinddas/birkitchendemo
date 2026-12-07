import { createFileRoute } from "@tanstack/react-router";
import CheckoutPage from "../pages/CheckoutPage.jsx";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Bir Kitchen" },
      { name: "description", content: "Review your Bir Kitchen order and place it for pickup or delivery." },
      { property: "og:title", content: "Checkout — Bir Kitchen" },
      { property: "og:description", content: "Review your Bir Kitchen order and place it for pickup or delivery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});
