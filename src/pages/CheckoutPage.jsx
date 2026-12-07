import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { money, useStore } from "../store/store";

export default function CheckoutPage() {
  const { cart, subtotal, mode, setMode, placeOrder } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", tip: 0 });
  const tax = subtotal * 0.08625;
  const delivery = mode === "delivery" ? 100 : 0;
  const total = subtotal + tax + delivery + Number(form.tip);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (cart.length === 0)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link to="/menu" className="mt-6 inline-block bg-primary px-6 py-3 font-semibold text-primary-foreground">Browse menu</Link>
      </div>
    );

  const submit = (e) => {
    e.preventDefault();
    placeOrder({ ...form, tax, delivery, total });
    navigate({ to: "/orders" });
  };
  const input = "mt-1 w-full border border-input px-3 py-2";

  return (
    <form onSubmit={submit} className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-[minmax(0,1fr)_380px]">
      <div>
        <h1 className="text-3xl font-bold">Checkout</h1>
        <div className="mt-6 inline-flex">
          {["pickup", "delivery"].map((m) => (
            <button type="button" key={m} onClick={() => setMode(m)} className={`px-5 py-2 text-sm font-semibold capitalize ${mode === m ? "bg-foreground text-background" : "bg-muted"}`}>{m}</button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">Full name<input required value={form.name} onChange={set("name")} className={input} /></label>
          <label className="text-sm font-semibold">Phone<input required value={form.phone} onChange={set("phone")} className={input} /></label>
          <label className="text-sm font-semibold sm:col-span-2">Email<input type="email" value={form.email} onChange={set("email")} className={input} /></label>
          {mode === "delivery" && <label className="text-sm font-semibold sm:col-span-2">Delivery address<input required value={form.address} onChange={set("address")} className={input} /></label>}
          <label className="text-sm font-semibold">Tip
            <select value={form.tip} onChange={set("tip")} className={input}>
              {[0, 50, 100, 200].map((t) => <option key={t} value={t}>{money(t)}</option>)}
            </select>
          </label>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Payment is collected at {mode === "pickup" ? "pickup" : "the door"} (demo).</p>
      </div>
      <aside className="h-fit border border-border p-6">
        <h2 className="text-lg font-bold">Order summary</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {cart.map((i, idx) => <li key={idx} className="flex justify-between gap-2"><span>{i.qty} × {i.name}</span><span>{money(i.qty * i.price)}</span></li>)}
        </ul>
        <div className="mt-4 space-y-1 border-t border-border pt-4 text-sm">
          <p className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></p>
          <p className="flex justify-between"><span>Tax</span><span>{money(tax)}</span></p>
          {mode === "delivery" && <p className="flex justify-between"><span>Delivery fee</span><span>{money(delivery)}</span></p>}
          <p className="flex justify-between"><span>Tip</span><span>{money(form.tip)}</span></p>
          <p className="flex justify-between pt-2 text-base font-bold"><span>Total</span><span>{money(total)}</span></p>
        </div>
        <button type="submit" className="mt-6 w-full bg-primary py-3 font-semibold text-primary-foreground hover:opacity-90">Place order</button>
      </aside>
    </form>
  );
}
