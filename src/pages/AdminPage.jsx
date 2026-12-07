import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { money, useStore } from "../store/store";

const emptyProduct = { id: "", name: "", price: "", categoryId: "", image: "", description: "", popular: false };

export default function AdminPage() {
  const { products, categories, saveProduct, deleteProduct, saveCategory, deleteCategory, resetData, orders } = useStore();
  const [tab, setTab] = useState("products");
  const [form, setForm] = useState(emptyProduct);
  const [cat, setCat] = useState({ id: "", name: "" });
  const input = "mt-1 w-full border border-input px-3 py-2 font-normal";

  const submitProduct = (e) => {
    e.preventDefault();
    saveProduct({ ...form, price: Number(form.price), categoryId: form.categoryId || categories[0]?.id || "" });
    toast.success(form.id ? "Product updated" : "Product added");
    setForm(emptyProduct);
  };
  const submitCat = (e) => {
    e.preventDefault();
    saveCategory(cat);
    toast.success(cat.id ? "Category updated" : "Category added");
    setCat({ id: "", name: "" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Admin</h1>
        <button onClick={() => { if (confirm("Reset products and categories to demo data?")) resetData(); }} className="border border-border px-4 py-2 text-sm">Reset demo data</button>
      </div>
      <div className="mt-6 flex gap-1">
        {["products", "categories", "orders"].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-semibold capitalize ${tab === t ? "bg-foreground text-background" : "bg-muted"}`}>{t}</button>
        ))}
      </div>

      {tab === "products" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <form onSubmit={submitProduct} className="grid h-fit gap-3 border border-border p-5">
            <h2 className="font-bold">{form.id ? "Edit product" : "Add product"}</h2>
            <label className="text-sm font-semibold">Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} /></label>
            <label className="text-sm font-semibold">Price<input required type="number" step="0.01" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={input} /></label>
            <label className="text-sm font-semibold">Category
              <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className={input}>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
            <label className="text-sm font-semibold">Image URL<input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className={input} /></label>
            <label className="text-sm font-semibold">Description<textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={input} /></label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.popular} onChange={(e) => setForm({ ...form, popular: e.target.checked })} /> Most ordered / featured</label>
            <div className="flex gap-2">
              <button className="flex-1 bg-primary py-2 font-semibold text-primary-foreground">Save</button>
              {form.id && <button type="button" onClick={() => setForm(emptyProduct)} className="border border-border px-4">Cancel</button>}
            </div>
          </form>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border text-left"><th className="py-2">Product</th><th>Category</th><th>Price</th><th /></tr></thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-border">
                    <td className="flex items-center gap-3 py-2"><img src={p.image} alt="" className="h-10 w-10 object-cover" />{p.name}</td>
                    <td>{categories.find((c) => c.id === p.categoryId)?.name || "—"}</td>
                    <td>{money(p.price)}</td>
                    <td className="whitespace-nowrap text-right">
                      <button aria-label="Edit" onClick={() => setForm({ ...p, price: String(p.price) })} className="p-2"><Pencil className="h-4 w-4" /></button>
                      <button aria-label="Delete" onClick={() => deleteProduct(p.id)} className="p-2 text-destructive"><Trash2 className="h-4 w-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "categories" && (
        <div className="mt-6 grid gap-8 md:grid-cols-[360px_minmax(0,1fr)]">
          <form onSubmit={submitCat} className="grid h-fit gap-3 border border-border p-5">
            <h2 className="font-bold">{cat.id ? "Edit category" : "Add category"}</h2>
            <label className="text-sm font-semibold">Name<input required value={cat.name} onChange={(e) => setCat({ ...cat, name: e.target.value })} className={input} /></label>
            <button className="bg-primary py-2 font-semibold text-primary-foreground">Save</button>
          </form>
          <ul className="divide-y divide-border border border-border">
            {categories.map((c) => (
              <li key={c.id} className="flex items-center justify-between px-4 py-2 text-sm">
                <span>{c.name} <span className="text-muted-foreground">({products.filter((p) => p.categoryId === c.id).length})</span></span>
                <span>
                  <button aria-label="Edit" onClick={() => setCat(c)} className="p-2"><Pencil className="h-4 w-4" /></button>
                  <button aria-label="Delete" onClick={() => deleteCategory(c.id)} className="p-2 text-destructive"><Trash2 className="h-4 w-4" /></button>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "orders" && (
        <ul className="mt-6 space-y-3">
          {orders.length === 0 && <p className="text-muted-foreground">No orders yet.</p>}
          {orders.map((o) => (
            <li key={o.id} className="border border-border p-4 text-sm">
              <p className="font-bold">#{o.id} · {o.customer.name} · {o.customer.phone} · {o.mode}</p>
              <p>{o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</p>
              <p className="font-semibold">{money(o.customer.total)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
