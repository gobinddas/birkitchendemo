import { useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { money, useStore } from "../../store/store";

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useStore();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  if (!product) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="w-full max-w-lg bg-background" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <img src={product.image} alt={product.name} className="aspect-video w-full object-cover" />
          <button aria-label="Close" onClick={onClose} className="absolute right-3 top-3 bg-background p-1.5"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold">{product.name}</h3>
          <p className="mt-1 font-semibold text-primary">{money(product.price)}</p>
          <p className="mt-3 text-sm text-muted-foreground">{product.description}</p>
          <label className="mt-5 block text-sm font-semibold">Special instructions
            <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. extra spicy" className="mt-1 w-full border border-input p-2 text-sm font-normal" rows={2} />
          </label>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex items-center border border-border">
              <button aria-label="Decrease quantity" className="p-3" onClick={() => setQty(Math.max(1, qty - 1))}><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center">{qty}</span>
              <button aria-label="Increase quantity" className="p-3" onClick={() => setQty(qty + 1)}><Plus className="h-4 w-4" /></button>
            </div>
            <button
              className="flex-1 bg-primary py-3 font-semibold text-primary-foreground hover:opacity-90"
              onClick={() => { addToCart(product, qty, note.trim()); toast.success(`${product.name} added to cart`); onClose(); }}
            >
              Add to cart · {money(product.price * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
