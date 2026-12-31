import { useState } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { BRAND } from "../data/brand";
import { CATEGORIES, PRODUCTS, type ProductCategory } from "../data/products";

interface HeroProps {
  onJumpCategory: (category: ProductCategory) => void;
}

export function Hero({ onJumpCategory }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [finish, setFinish] = useState<"natural" | "pintura">("natural");

  const lines = CATEGORIES.filter((c) => c.id !== "all") as Array<{
    id: ProductCategory;
    num: string;
    label: string;
    fullTitle: string;
  }>;

  return (
    <section
      id="inicio"
      aria-label="Presentación Lorenzo Mora"
      className="px-4 pb-10 pt-24 md:px-10 md:pb-14 md:pt-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Frosted acrylic split showcase */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:min-h-[72svh] lg:grid-cols-12">
          {/* Left luminous frosted acrylic panel */}
          <div className="acrylic-panel flex flex-col justify-between rounded-[24px] p-7 sm:p-9 md:p-12 lg:col-span-5">
            <div>
              <p className="text-[12px] font-medium tracking-[0.04em] text-[var(--accent)]">
                Taller de carpintería · {BRAND.location}
              </p>
              <h1 className="font-display mt-5 text-[clamp(2.25rem,4vw,3.65rem)] font-light leading-[1.04] tracking-[-0.03em] text-[var(--ink)]">
                Carpintería en pino para tu casa y tus mascotas
              </h1>
              <p className="mt-5 max-w-[38ch] text-[15px] leading-[1.65] text-[var(--ink-muted)]">
                Casitas de machimbre de pino G1, camitas antidesgarro y mesas plegables. Medidas estándar, lijadas a mano y pensadas para durar.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href="#coleccion"
                  className="group inline-flex min-h-[46px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-3 text-[14px] font-medium text-[var(--accent-ink)] shadow-[var(--accent-shadow)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>Ver catálogo</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href="#tamanos"
                  className="shrink-0 whitespace-nowrap border-b border-[var(--ink)]/25 pb-1 text-[14px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  Guía de tamaños
                </a>
              </div>
            </div>

            {/* Clean translucent stats strip */}
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-6">
              <div>
                <p className="font-mono-data text-[22px] font-medium text-[var(--ink)]">
                  {PRODUCTS.length}
                </p>
                <p className="mt-1 text-[12px] text-[var(--ink-subtle)]">Productos en catálogo</p>
              </div>
              <div>
                <p className="font-mono-data text-[22px] font-medium text-[var(--accent)]">
                  5.0
                </p>
                <p className="mt-1 text-[12px] text-[var(--ink-subtle)]">Google y Facebook</p>
              </div>
              <div>
                <p className="font-mono-data text-[22px] font-medium text-[var(--ink)]">
                  G1
                </p>
                <p className="mt-1 text-[12px] text-[var(--ink-subtle)]">Pino machimbrado</p>
              </div>
            </div>
          </div>

          {/* Right luminous acrylic-framed garden showcase */}
          <div className="acrylic-panel relative min-h-[360px] overflow-hidden rounded-[24px] p-2 sm:min-h-[440px] lg:col-span-7 lg:min-h-0">
            <div className="relative h-full w-full overflow-hidden rounded-[17px] bg-[var(--surface-hero-frame)]">
              {!imageError ? (
                <>
                  <img
                    src={BRAND.heroImage}
                    alt={BRAND.heroAlt}
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                    onError={() => setImageError(true)}
                    className={`editorial-image absolute inset-0 h-full w-full object-cover object-[center_45%] ${
                      finish === "natural" ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <img
                    src={BRAND.heroImagePainted}
                    alt={BRAND.heroAltPainted}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className={`editorial-image absolute inset-0 h-full w-full object-cover object-[center_45%] ${
                      finish === "pintura" ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </>
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-[#d9eff2] via-[#eef6f7] to-[#cfe5ea]"
                />
              )}

              {/* Frosted floating caption + finish switcher */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 md:bottom-5 md:left-5 md:right-5">
                <span className="rounded-full border border-[var(--surface-chip-border)] bg-[var(--surface-caption)] px-4 py-2 text-[12px] font-medium text-[var(--ink)] backdrop-blur-md">
                  Cucha estilo nórdico ·{" "}
                  {finish === "natural" ? "Pino natural" : "Pintura protectora"}
                </span>

                <div
                  role="radiogroup"
                  aria-label="Terminación en portada"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--surface-chip-border)] bg-[var(--surface-caption)] p-1 backdrop-blur-xl shadow-[var(--glass-shadow)]"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={finish === "natural"}
                    onClick={() => setFinish("natural")}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors ${
                      finish === "natural"
                        ? "bg-[var(--surface-pill-active)] text-[var(--ink)] shadow-sm"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span aria-hidden="true" className="swatch-natural h-3 w-3 rounded-full border border-[var(--swatch-ring)]" />
                    <span>Natural</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={finish === "pintura"}
                    onClick={() => setFinish("pintura")}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors ${
                      finish === "pintura"
                        ? "bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span aria-hidden="true" className="swatch-painted h-3 w-3 rounded-full border border-white/40" />
                    <span>Con pintura</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating frosted acrylic quick-jump strip */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {lines.map((line) => (
            <button
              key={line.id}
              type="button"
              onClick={() => onJumpCategory(line.id)}
              className="acrylic-card group flex cursor-pointer items-center justify-between gap-4 rounded-[16px] px-6 py-4 text-left"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono-data text-[12px] font-medium text-[var(--accent)]">
                  {line.num}
                </span>
                <span className="text-[14px] font-medium text-[var(--ink)]">
                  {line.fullTitle}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-subtle)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
