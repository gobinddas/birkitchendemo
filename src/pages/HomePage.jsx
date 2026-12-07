import { Link } from "@tanstack/react-router";
import { MapPin, Clock, Star, Phone, ChevronDown } from "lucide-react";
import { useState } from "react";
import { money, useStore } from "../store/store";
import { RESTAURANT, photo } from "../data/seed";
import ProductModal from "../components/site/ProductModal";

const I = (n, w = 960) => photo(n, w);
const story = [15, 6, 11, 2];
const gallery = [0, 1, 2, 3, 4, 5, 7, 8];
const faqs = [
  { q: "Where is the new Bir Kitchen branch?", a: "Our new branch is at Prithvi Chowk, Pokhara, Nepal. Call us at 9808740455." },
  { q: "Do you offer delivery in Pokhara?", a: "Yes. Order online and choose Delivery at checkout, or choose Pickup and collect it from Prithvi Chowk." },
  { q: "Do you have vegetarian options?", a: "Plenty — paneer dishes, vegetable curries, veg momos, biryani and more." },
  { q: "Can you cater events?", a: "Yes, we cater office meetings, weddings and family celebrations. Send a request from our Catering page." },
  { q: "How do I pay?", a: "Prices are in Nepali Rupees (NPR). Payment is collected at pickup or on delivery." },
];
const reviews = [
  { name: "Jordan M.", text: "Everything was absolutely delicious! Momos, tikka chicken and an authentic Nepali paani puri. The presentation and taste were on point." },
  { name: "Priya S.", text: "Best biryani in the Mission. Warm, friendly staff and generous portions. We'll be back every week." },
  { name: "Alex T.", text: "The Gobi Manchurian is addictive and the chai tastes like home. Ordering online was quick and easy." },
];

export default function HomePage() {
  const { products } = useStore();
  const [selected, setSelected] = useState(null);
  const featured = products.filter((p) => p.popular).slice(0, 8);

  return (
    <div>
      <section className="relative flex min-h-[78vh] items-end overflow-hidden">
        <img src={`https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&auto=format&fit=crop`} alt="Nepali-Indian dishes at Bir Kitchen" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 text-white">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">Family-owned · San Francisco</p>
          <h1 className="font-display max-w-3xl text-5xl leading-tight md:text-7xl">Bold Nepali-Indian Flavors</h1>
          <p className="mt-5 max-w-xl text-lg opacity-90">North Indian cuisine meets authentic Nepali traditions, made fresh every day — now at Prithvi Chowk, Pokhara.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/menu" className="bg-primary px-7 py-3.5 font-semibold text-primary-foreground hover:opacity-90">Order online</Link>
            <Link to="/catering" className="border border-white px-7 py-3.5 font-semibold hover:bg-white hover:text-black">Catering</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-3xl md:text-4xl">Featured</h2>
          <Link to="/menu" className="font-semibold underline underline-offset-4">View menu</Link>
        </div>
        <div className="flex snap-x gap-5 overflow-x-auto pb-4">
          {featured.map((p) => (
            <button key={p.id} onClick={() => setSelected(p)} className="w-52 shrink-0 snap-start text-left">
              <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full object-cover transition hover:opacity-90" />
              <p className="mt-2 font-semibold">{p.name}</p>
              <p className="text-sm text-muted-foreground">{money(p.price)}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">Bold Nepali-Indian Flavors in San Francisco</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">Welcome to Bir Kitchen, where North Indian cuisine meets authentic Nepali traditions. Our family-owned restaurant serves fresh daily ingredients with recipes celebrating South Asian heritage. From tandoori specialties to traditional curries, we bring warm hospitality to every meal.</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {story.map((id) => <img key={id} src={I(id, 600)} alt="" loading="lazy" className="aspect-square w-full object-cover" />)}
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2">
          <img src={I(9, 768)} alt="Signature dishes" loading="lazy" className="aspect-square w-full object-cover" />
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Signature Dishes From Our Kitchen</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Try our popular Tandoori Momo, a Nepali favorite. Our Gobi Manchurian offers perfect fusion cooking, while aromatic biryani and tender tandoori chicken showcase traditional techniques.</p>
            <Link to="/menu" className="mt-8 inline-block bg-foreground px-7 py-3.5 font-semibold text-background">View full menu</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h2 className="font-display text-3xl md:text-4xl">Skip the Line, Order Online Today</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Quick pickup or delivery straight to your door. Ordering through our website is the best way to support us!</p>
        <Link to="/menu" className="mt-8 inline-block bg-primary px-7 py-3.5 font-semibold text-primary-foreground">Order online now</Link>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="font-display text-center text-3xl md:text-4xl">A Visual Feast of Flavor</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {gallery.map((id) => <img key={id} src={I(id, 500)} alt="" loading="lazy" className="aspect-square w-full object-cover" />)}
        </div>
      </section>

      <section id="about" className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-primary">About us</p>
          <h2 className="font-display mt-2 text-center text-3xl md:text-4xl">From San Francisco to Pokhara</h2>
          <p className="mx-auto mt-5 max-w-3xl text-center leading-relaxed text-muted-foreground">Bir Kitchen began as a family-owned restaurant on 24th Street in San Francisco, sharing Nepali-Indian flavors far from home. Now we're bringing those same recipes, fresh ingredients and warm hospitality back to Nepal with our new branch in Pokhara.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="border border-border bg-background p-6">
              <span className="bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">New branch</span>
              <h3 className="mt-3 text-xl font-bold">Pokhara, Nepal</h3>
              <p className="mt-2 flex items-center gap-2 text-sm"><MapPin className="h-4 w-4 text-primary" />Prithvi Chowk, Pokhara, Nepal</p>
              <p className="mt-1 flex items-center gap-2 text-sm"><Phone className="h-4 w-4 text-primary" /><a href="tel:9808740455">9808740455</a></p>
            </div>
            <div className="border border-border bg-background p-6">
              <span className="bg-muted px-2 py-0.5 text-xs font-semibold">Where it started</span>
              <h3 className="mt-3 text-xl font-bold">San Francisco, USA</h3>
              <p className="mt-2 flex items-center gap-2 text-sm"><MapPin className="h-4 w-4 text-primary" />3111 24th St, San Francisco, CA 94110</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="font-display text-center text-3xl md:text-4xl">What Guests Say</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="border border-border p-6">
              <div className="flex gap-0.5 text-primary">{[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="mt-3 text-sm leading-relaxed">{r.text}</blockquote>
              <figcaption className="mt-4 font-semibold">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="font-display text-center text-3xl md:text-4xl">Frequently Asked Questions</h2>
        <div className="mt-8 divide-y divide-border border border-border">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-8 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">Find Us in Pokhara</h2>
          <p className="mt-5 flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" />{RESTAURANT.address}</p>
          <p className="mt-2 flex items-center gap-2"><Phone className="h-5 w-5 text-primary" /><a href={`tel:${RESTAURANT.phone}`}>{RESTAURANT.phone}</a></p>
          <p className="mt-2 flex items-center gap-2"><Clock className="h-5 w-5 text-primary" />{RESTAURANT.hours}</p>
          <p className="mt-5 text-muted-foreground">Dine-in, takeout and delivery available.</p>
        </div>
        <iframe title="Map" className="h-80 w-full border-0" loading="lazy" src="https://www.google.com/maps?q=Prithvi+Chowk+Pokhara+Nepal&output=embed" />
      </section>

      <ProductModal key={selected?.id} product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
