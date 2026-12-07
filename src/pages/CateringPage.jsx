import { useState } from "react";
import { toast } from "sonner";

export default function CateringPage() {
  const [form, setForm] = useState({ name: "", email: "", date: "", guests: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const list = JSON.parse(localStorage.getItem("bk_catering") || "[]");
    localStorage.setItem("bk_catering", JSON.stringify([{ ...form, createdAt: new Date().toISOString() }, ...list]));
    toast.success("Thanks! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", date: "", guests: "", message: "" });
  };
  const input = "mt-1 w-full border border-input px-3 py-2 font-normal";
  return (
    <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-12 md:grid-cols-2">
      <div>
        <img src="https://images.unsplash.com/photo-1555244162-803834f70033?w=768&h=768&fit=crop&auto=format" alt="Catering spread" className="aspect-square w-full object-cover" />
      </div>
      <div>
        <h1 className="font-display text-4xl">We Cater Too!</h1>
        <p className="mt-4 text-muted-foreground">Make your gathering special with authentic Nepali-Indian catering — perfect for office meetings, family celebrations and large events.</p>
        <form onSubmit={submit} className="mt-8 grid gap-4">
          <label className="text-sm font-semibold">Name<input required value={form.name} onChange={set("name")} className={input} /></label>
          <label className="text-sm font-semibold">Email<input required type="email" value={form.email} onChange={set("email")} className={input} /></label>
          <div className="grid grid-cols-2 gap-4">
            <label className="text-sm font-semibold">Event date<input required type="date" value={form.date} onChange={set("date")} className={input} /></label>
            <label className="text-sm font-semibold">Guests<input required type="number" min="1" value={form.guests} onChange={set("guests")} className={input} /></label>
          </div>
          <label className="text-sm font-semibold">Details<textarea rows={4} value={form.message} onChange={set("message")} className={input} /></label>
          <button className="bg-primary py-3 font-semibold text-primary-foreground hover:opacity-90">Send request</button>
        </form>
      </div>
    </div>
  );
}
