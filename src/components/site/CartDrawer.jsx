import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { money, useStore } from "../../store/store";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, subtotal, mode } = useStore();
  if (!cartOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={() => setCartOpen(false)}>
      <aside className="flex h-full w-full max-w-md flex-col bg-background" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 className="text-xl font-bold">Your order <span className="text-sm font-normal text-muted-foreground">({mode})</span></h2>
          <button aria-label="Close cart" onClick={() => setCartOpen(false)} className="border border-border p-1.5"><X className="h-5 w-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <p className="py-20 text-center text-muted-foreground">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {cart.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <img src={item.image} alt={item.name} className="h-16 w-16 shrink-0 object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{item.name}</p>
                    {item.note && <p className="text-xs text-muted-foreground">Note: {item.note}</p>}
                    <p className="text-sm text-muted-foreground">{money(item.price * item.qty)}</p>
                  </div>
                  <div className="flex items-center gap-2 self-center">
                    <button aria-label="Decrease" onClick={() => updateQty(i, item.qty - 1)} className="border border-border p-1"><Minus className="h-3.5 w-3.5" /></button>
                    <span className="w-5 text-center text-sm">{item.qty}</span>
                    <button aria-label="Increase" onClick={() => updateQty(i, item.qty + 1)} className="border border-border p-1"><Plus className="h-3.5 w-3.5" /></button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {cart.length > 0 && (
          <div className="border-t border-border p-5">
            <div className="mb-4 flex justify-between font-semibold"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <Link to="/checkout" onClick={() => setCartOpen(false)} className="block bg-primary py-3 text-center font-semibold text-primary-foreground hover:opacity-90">Checkout</Link>
          </div>
        )}
      </aside>
    </div>
  );
}
