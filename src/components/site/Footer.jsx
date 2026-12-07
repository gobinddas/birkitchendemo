import { Link } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";
import brandLogo from "@/assets/brandlogo.jpg";
import { RESTAURANT } from "../../data/seed";

export default function Footer() {
  return (
    <footer className="mt-20 bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <img src={brandLogo} alt="Bir Kitchen" className="h-20 w-20 rounded bg-white object-contain p-1" />
          <p className="mt-4 text-sm opacity-70">Bold Nepali-Indian flavors in San Francisco.</p>
        </div>
        <div>
          <h4 className="font-display text-lg">Visit</h4>
          <p className="mt-3 text-sm opacity-80">{RESTAURANT.address}</p>
          <p className="text-sm opacity-80"><a href={`tel:${RESTAURANT.phone}`}>{RESTAURANT.phone}</a></p>
          <div className="mt-4 flex gap-3">
            <a href={RESTAURANT.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="border border-white/20 p-2 hover:bg-white/10"><Facebook className="h-5 w-5" /></a>
            <a href={RESTAURANT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="border border-white/20 p-2 hover:bg-white/10"><Instagram className="h-5 w-5" /></a>
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg">Hours</h4>
          <p className="mt-3 text-sm opacity-80">{RESTAURANT.hours}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <h4 className="font-display text-lg">Explore</h4>
          <Link to="/menu" className="opacity-80 hover:opacity-100">Menu</Link>
          <Link to="/catering" className="opacity-80 hover:opacity-100">Catering</Link>
          <Link to="/orders" className="opacity-80 hover:opacity-100">My orders</Link>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs opacity-60">© {new Date().getFullYear()} Bir Kitchen. All rights reserved.</p>
    </footer>
  );
}
