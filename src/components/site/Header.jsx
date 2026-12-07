import { Link } from "@tanstack/react-router";
import { ShoppingCart, Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";
import brandLogo from "@/assets/brandlogo.jpg";
import { useStore } from "../../store/store";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/catering", label: "Catering" },
  { to: "/orders", label: "My orders" },
  { to: "/admin", label: "Admin" },
];

export default function Header() {
  const { cartCount, setCartOpen } = useStore();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={brandLogo} alt="Bir Kitchen" className="h-14 w-14 object-contain" />
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm font-medium text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }} activeOptions={{ exact: true }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/menu" className="hidden border border-border px-4 py-2 text-sm font-semibold hover:bg-muted sm:inline-block">Order online</Link>
          <button aria-label="Open cart" onClick={() => setCartOpen(true)} className="relative border border-border p-2.5 hover:bg-muted">
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-primary-foreground">{cartCount}</span>}
          </button>
          <button aria-label="Toggle menu" className="border border-border p-2.5 md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-border px-4 py-2 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-3 font-medium">{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
