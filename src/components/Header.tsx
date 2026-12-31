import { useEffect, useState } from "react";
import { Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import { BRAND } from "../data/brand";

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: "#coleccion", label: "Catálogo" },
  { href: "#tamanos", label: "Tamaños" },
  { href: "#manifiesto", label: "Taller" },
  { href: "#contacto", label: "Contacto" },
];

export function Header({ cartCount, onOpenCart, theme, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? "acrylic-bar"
          : "border-b border-[var(--surface-chip-border)] bg-[var(--surface-header)] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-6 md:h-[72px] md:gap-8 md:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          className="font-display shrink-0 whitespace-nowrap text-[20px] font-medium tracking-[-0.03em] text-[var(--ink)] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:text-[22px]"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-[14px] font-medium text-[var(--ink-muted)] underline-offset-8 transition-colors hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle + primary cart action */}
        <div className="flex shrink-0 items-center gap-2.5 md:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
            aria-pressed={isDark}
            title={isDark ? "Modo claro" : "Modo oscuro"}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-chip-border)] bg-[var(--surface-pill)] text-[var(--ink)] backdrop-blur-md transition-colors hover:bg-[var(--surface-pill-hover)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {isDark ? <Sun className="h-[17px] w-[17px]" /> : <Moon className="h-[17px] w-[17px]" />}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir pedido (${cartCount} productos)`}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-[var(--accent-ink)] shadow-[var(--accent-shadow)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Pedido</span>
            <span className="font-mono-data text-[12px]">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--surface-pill-hover)] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile frosted acrylic panel */}
      {mobileOpen && (
        <div className="acrylic-bar px-6 pb-6 pt-2 md:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[var(--border)] py-3.5 text-[15px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
