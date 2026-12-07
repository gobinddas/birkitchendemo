import { useMemo, useState } from "react";
import { Search, MapPin, Clock, Plus } from "lucide-react";
import { money, useStore } from "../store/store";
import { RESTAURANT } from "../data/seed";
import ProductModal from "../components/site/ProductModal";

export default function MenuPage() {
  const { products, categories, mode, setMode } = useStore();
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(null);

  const sections = useMemo(() => {
    const term = q.trim().toLowerCase();
    const match = (p) => !term || p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term);
    const popular = { id: "most-ordered", name: "Most ordered", items: products.filter((p) => p.popular && match(p)) };
    return [popular, ...categories.map((c) => ({ ...c, items: products.filter((p) => p.categoryId === c.id && match(p)) }))].filter((s) => s.items.length);
  }, [products, categories, q]);

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="md:sticky md:top-24 md:h-[calc(100vh-7rem)] md:overflow-y-auto">
        <label className="flex items-center gap-2 border border-input px-3 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search menu" aria-label="Search menu" className="w-full bg-transparent outline-hidden" />
        </label>
        <nav className="mt-3 flex gap-1 overflow-x-auto md:flex-col">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{s.name}</a>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">
        <h1 className="text-2xl font-bold">Bir Kitchen Menu</h1>
        <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{RESTAURANT.address}</span>
          <span className="flex items-center gap-1"><Clock className="h-4 w-4" />Opens 11 AM</span>
        </p>
        <div className="mt-4 inline-flex">
          {["pickup", "delivery"].map((m) => (
            <button key={m} onClick={() => setMode(m)} className={`px-5 py-2 text-sm font-semibold capitalize ${mode === m ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}>{m}</button>
          ))}
        </div>
        {sections.length === 0 && <p className="py-20 text-center text-muted-foreground">No dishes match “{q}”.</p>}
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24 pt-10">
            <h2 className="mb-4 text-xl font-bold">{s.name}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.items.map((p) => (
                <button key={p.id} onClick={() => setSelected(p)} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border border-border p-3 text-left hover:shadow-md">
                  <div className="min-w-0">
                    <p className="font-semibold">{p.name}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{p.description}</p>
                    <p className="mt-2 text-sm font-medium">{money(p.price)}</p>
                  </div>
                  <div className="relative h-24 w-24 shrink-0">
                    <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute bottom-1 right-1 bg-background p-1"><Plus className="h-4 w-4" /></span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <ProductModal key={selected?.id} product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
