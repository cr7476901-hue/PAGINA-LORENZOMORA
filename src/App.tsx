import { useEffect, useMemo, useState } from "react";
import { Check } from "lucide-react";
import {
  PRODUCTS,
  type FinishOption,
  type Product,
  type ProductCategory,
} from "./data/products";
import { fetchProductsWithLivePrices } from "./data/sheetPrices";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { CatalogSection } from "./components/CatalogSection";
import { Manifesto } from "./components/Manifesto";
import { SizeGuide } from "./components/SizeGuide";
import { ProductModal, type CartItemPayload } from "./components/ProductModal";
import { CartDrawer, type CartItem } from "./components/CartDrawer";
import { Footer } from "./components/Footer";

const CART_STORAGE_KEY = "lm_cart_v1";
const THEME_STORAGE_KEY = "lm_theme_v1";
const MAX_CART_ITEMS = 50;
const MAX_ITEM_QTY = 99;

type ThemeMode = "light" | "dark";

function loadInitialTheme(): ThemeMode {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function sanitizeImagePath(value: unknown, fallback?: string): string | undefined {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (trimmed.startsWith("/assets/aistudio/")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") return parsed.toString();
  } catch {
    // Reject invalid or unsafe URL schemes (e.g., javascript:, data:)
  }
  return fallback;
}

function clampQty(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 1;
  return Math.min(MAX_ITEM_QTY, Math.max(1, Math.floor(value)));
}

function sanitizePrice(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 100_000_000) {
    return null;
  }
  return Math.round(value);
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_CART_ITEMS).flatMap((entry, idx) => {
      if (!entry || typeof entry !== "object") return [];
      const record = entry as Record<string, unknown>;
      const rawName = typeof record.name === "string" ? record.name.trim().slice(0, 120) : "Producto";
      const safeName = rawName || "Producto";
      const matched = PRODUCTS.find((p) => p.name === safeName);
      const safeVariant = typeof record.variant === "string" ? record.variant.trim().slice(0, 180) : "";
      const safeProductId = typeof record.productId === "string" && record.productId.trim()
        ? record.productId.trim().slice(0, 64)
        : matched?.id || "custom";
      const safeId =
        typeof record.id === "string" && record.id.trim()
          ? record.id.trim().slice(0, 260)
          : `${safeProductId}-${idx}`;
      return [
        {
          id: safeId,
          productId: safeProductId,
          name: safeName,
          variant: safeVariant,
          price: sanitizePrice(record.price),
          qty: clampQty(record.qty),
          image: sanitizeImagePath(record.image, matched?.naturalImage),
        },
      ];
    });
  } catch {
    return [];
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategory>("all");
  const [selected, setSelected] = useState<{
    productId: string;
    finish: FinishOption;
    colorIndex: number;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchProductsWithLivePrices(PRODUCTS, controller.signal)
      .then((updated) => {
        if (!controller.signal.aborted) {
          setProducts(updated);
        }
      })
      .catch(() => {
        // Keep static catalog prices if spreadsheet cannot be reached
      });
    return () => controller.abort();
  }, []);

  const selectedProduct = useMemo(
    () =>
      selected
        ? products.find((p) => p.id === selected.productId) ?? null
        : null,
    [products, selected]
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#151b1e" : "#eee4d5");
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const handleAddToCart = (item: CartItemPayload) => {
    const id = `${item.productId}::${item.variant}::${item.price ?? "null"}`;
    setCart((prev) =>
      prev.some((existing) => existing.id === id)
        ? prev.map((existing) =>
            existing.id === id
              ? { ...existing, qty: existing.qty + item.qty }
              : existing
          )
        : [...prev, { ...item, id }]
    );
    setToast(`Agregado: ${item.name}`);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleJumpCategory = (category: ProductCategory) => {
    setActiveCategory(category);
    const el = document.getElementById("coleccion");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen text-[var(--ink)]">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
      />

      <main>
        <Hero onJumpCategory={handleJumpCategory} />
        <CatalogSection
          products={products}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProduct={(product, finish, colorIndex) =>
            setSelected({ productId: product.id, finish, colorIndex })
          }
          onQuickAdd={handleAddToCart}
        />
        <Manifesto />
        <SizeGuide
          products={products}
          onSelectProduct={(product) =>
            setSelected({ productId: product.id, finish: "natural", colorIndex: 0 })
          }
        />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        initialFinish={selected?.finish ?? "natural"}
        initialColorIndex={selected?.colorIndex ?? 0}
        onClose={() => setSelected(null)}
        onAddToCart={handleAddToCart}
        onOpenCart={() => setCartOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClear={() => setCart([])}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="acrylic-panel fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full px-5 py-3 text-[var(--ink)]"
        >
          <Check className="h-4 w-4 text-[var(--accent)]" />
          <span className="text-[13px] font-medium">{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setCartOpen(true);
            }}
            className="ml-1 cursor-pointer text-[12px] font-medium text-[var(--accent)] underline underline-offset-4 hover:opacity-80"
          >
            Ver pedido
          </button>
        </div>
      )}
    </div>
  );
}
