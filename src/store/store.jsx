import { createContext, useContext, useEffect, useState } from "react";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "../data/seed";

const StoreContext = createContext(null);
const KEYS = { products: "bk_products_npr", categories: "bk_categories", cart: "bk_cart", orders: "bk_orders", mode: "bk_mode" };

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [categories, setCategories] = useState(SEED_CATEGORIES);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [mode, setMode] = useState("pickup");
  const [cartOpen, setCartOpen] = useState(false);

  // localStorage is only available in the browser, so load after mount
  useEffect(() => {
    setProducts(load(KEYS.products, SEED_PRODUCTS));
    setCategories(load(KEYS.categories, SEED_CATEGORIES));
    setCart(load(KEYS.cart, []));
    setOrders(load(KEYS.orders, []));
    setMode(load(KEYS.mode, "pickup"));
    setReady(true);
  }, []);

  useEffect(() => { if (ready) localStorage.setItem(KEYS.products, JSON.stringify(products)); }, [products, ready]);
  useEffect(() => { if (ready) localStorage.setItem(KEYS.categories, JSON.stringify(categories)); }, [categories, ready]);
  useEffect(() => { if (ready) localStorage.setItem(KEYS.cart, JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem(KEYS.orders, JSON.stringify(orders)); }, [orders, ready]);
  useEffect(() => { if (ready) localStorage.setItem(KEYS.mode, JSON.stringify(mode)); }, [mode, ready]);

  const addToCart = (product, qty = 1, note = "") => {
    setCart((c) => {
      const found = c.find((i) => i.id === product.id && i.note === note);
      if (found) return c.map((i) => (i === found ? { ...i, qty: i.qty + qty } : i));
      return [...c, { id: product.id, name: product.name, price: product.price, image: product.image, qty, note }];
    });
  };
  const updateQty = (index, qty) =>
    setCart((c) => (qty <= 0 ? c.filter((_, i) => i !== index) : c.map((it, i) => (i === index ? { ...it, qty } : it))));
  const clearCart = () => setCart([]);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const saveProduct = (p) =>
    setProducts((list) => (p.id && list.some((x) => x.id === p.id) ? list.map((x) => (x.id === p.id ? p : x)) : [...list, { ...p, id: "p" + Date.now() }]));
  const deleteProduct = (id) => setProducts((l) => l.filter((p) => p.id !== id));
  const saveCategory = (c) =>
    setCategories((list) => (c.id && list.some((x) => x.id === c.id) ? list.map((x) => (x.id === c.id ? c : x)) : [...list, { ...c, id: "c" + Date.now() }]));
  const deleteCategory = (id) => setCategories((l) => l.filter((c) => c.id !== id));
  const resetData = () => { setProducts(SEED_PRODUCTS); setCategories(SEED_CATEGORIES); };

  const placeOrder = (customer) => {
    const order = { id: "BK" + Date.now().toString().slice(-6), items: cart, subtotal, mode, customer, createdAt: new Date().toISOString(), status: "Received" };
    setOrders((o) => [order, ...o]);
    setCart([]);
    return order;
  };

  const value = { ready, products, categories, cart, orders, mode, setMode, cartOpen, setCartOpen, addToCart, updateQty, clearCart, subtotal, cartCount, saveProduct, deleteProduct, saveCategory, deleteCategory, resetData, placeOrder };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
export const money = (n) => "NPR " + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
