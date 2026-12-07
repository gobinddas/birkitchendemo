import { Link } from "@tanstack/react-router";
import { money, useStore } from "../store/store";

export default function OrdersPage() {
  const { orders } = useStore();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">My orders</h1>
      {orders.length === 0 ? (
        <p className="mt-8 text-muted-foreground">No orders yet. <Link to="/menu" className="font-semibold text-primary underline">Start an order</Link></p>
      ) : (
        <ul className="mt-6 space-y-4">
          {orders.map((o) => (
            <li key={o.id} className="border border-border p-5">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="font-bold">Order #{o.id}</p>
                <span className="bg-secondary px-2 py-0.5 text-xs font-semibold">{o.status} · {o.mode}</span>
              </div>
              <p className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleString()} · {o.customer.name}</p>
              <p className="mt-2 text-sm">{o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</p>
              <p className="mt-2 font-semibold">{money(o.customer.total)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
