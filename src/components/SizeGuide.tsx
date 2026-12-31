import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SIZE_GUIDE_ROWS, type Product } from "../data/products";

interface SizeGuideProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function SizeGuide({ products, onSelectProduct }: SizeGuideProps) {
  const [activeId, setActiveId] = useState<string>("medianos");
  const activeRow =
    SIZE_GUIDE_ROWS.find((row) => row.id === activeId) ?? SIZE_GUIDE_ROWS[2];

  const activeScale = activeRow.scaleGroup;

  const suggestedProduct =
    activeScale === "sk"
      ? products.find((p) => p.id === "cucha-super-king")
      : products.find((p) => p.id === "cucha-nordico");

  return (
    <section
      id="tamanos"
      aria-labelledby="tamanos-heading"
      className="px-4 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-medium text-[var(--accent)]">
              Guía por mascota
            </p>
            <h2
              id="tamanos-heading"
              className="font-display mt-2 text-[clamp(2rem,3.4vw,2.9rem)] font-light leading-[1.08] tracking-[-0.025em] text-[var(--ink)]"
            >
              Elegí el tamaño correcto
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-[1.65] text-[var(--ink-muted)]">
              Medí desde el hocico hasta la base de la cola y sumá entre{" "}
              <span className="font-mono-data font-medium text-[var(--ink)]">10 y 15 cm</span>.
              Para casitas, agregá al menos{" "}
              <span className="font-mono-data font-medium text-[var(--ink)]">10 cm</span>{" "}
              de altura para que gire cómodo.
            </p>

            {/* Translucent frosted selector list */}
            <div className="mt-8 border-t border-[var(--border-strong)]">
              {SIZE_GUIDE_ROWS.map((row) => {
                const isActive = row.id === activeId;
                return (
                  <button
                    key={row.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(row.id)}
                    className={`flex w-full cursor-pointer items-baseline justify-between gap-4 border-b border-[var(--border)] px-3 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? "rounded-[10px] bg-[var(--surface-pill-active)] text-[var(--ink)] shadow-[var(--glass-shadow)]"
                        : "text-[var(--ink-subtle)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span
                      className={`font-display text-[19px] tracking-[-0.015em] transition-colors ${
                        isActive ? "font-medium text-[var(--accent)]" : "font-normal"
                      }`}
                    >
                      {row.petType}
                    </span>
                    <span className="font-mono-data shrink-0 text-[12px]">
                      {row.weightRange}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Luminous frosted acrylic blueprint plate */}
          <div className="lg:col-span-7">
            <div className="acrylic-panel rounded-[24px] p-6 md:p-10">
              <div className="mb-6 flex items-center justify-between text-[12px] text-[var(--ink-subtle)]">
                <span className="font-medium text-[var(--ink)]">Escala comparativa</span>
                <span className="font-mono-data">M · XL · XXL · Super King</span>
              </div>

              <svg
                viewBox="0 0 680 250"
                className="h-auto w-full"
                role="img"
                aria-label="Comparativa de proporciones entre Tamaño M, XL, XXL y Cucha Super King"
                fill="none"
              >
                <line
                  x1="16"
                  y1="208"
                  x2="664"
                  y2="208"
                  stroke="var(--blueprint-guide)"
                  strokeWidth="1"
                />

                {/* M */}
                <g
                  onClick={() => setActiveId("chicos")}
                  className="cursor-pointer transition-opacity duration-200"
                  opacity={activeScale === "m" ? 1 : 0.4}
                >
                  <polygon
                    points="76,128 32,158 120,158"
                    fill={activeScale === "m" ? "var(--blueprint-fill-active)" : "var(--blueprint-fill-idle)"}
                    stroke={activeScale === "m" ? "var(--accent)" : "var(--blueprint-stroke-muted)"}
                    strokeWidth={activeScale === "m" ? 2 : 1.2}
                  />
                  <rect
                    x="42"
                    y="158"
                    width="68"
                    height="44"
                    fill={activeScale === "m" ? "var(--blueprint-fill-active-soft)" : "var(--blueprint-fill-idle-soft)"}
                    stroke={activeScale === "m" ? "var(--accent)" : "var(--blueprint-stroke-muted)"}
                    strokeWidth={activeScale === "m" ? 2 : 1.2}
                  />
                  <rect x="64" y="172" width="24" height="30" fill="var(--blueprint-door)" stroke={activeScale === "m" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} strokeWidth="1.2" />
                  <rect x="46" y="202" width="8" height="6" fill={activeScale === "m" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} />
                  <rect x="98" y="202" width="8" height="6" fill={activeScale === "m" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} />
                  <text x="76" y="232" textAnchor="middle" fill={activeScale === "m" ? "var(--blueprint-label)" : "var(--blueprint-stroke-muted)"} fontSize="11.5" fontWeight={activeScale === "m" ? "500" : "400"} fontFamily="IBM Plex Mono, monospace">
                    M · 50×70
                  </text>
                </g>

                {/* XL */}
                <g
                  onClick={() => setActiveId("medianos")}
                  className="cursor-pointer transition-opacity duration-200"
                  opacity={activeScale === "xl" ? 1 : 0.4}
                >
                  <polygon
                    points="210,102 156,142 264,142"
                    fill={activeScale === "xl" ? "var(--blueprint-fill-active)" : "var(--blueprint-fill-idle)"}
                    stroke={activeScale === "xl" ? "var(--accent)" : "var(--blueprint-stroke-muted)"}
                    strokeWidth={activeScale === "xl" ? 2 : 1.2}
                  />
                  <rect
                    x="166"
                    y="142"
                    width="88"
                    height="60"
                    fill={activeScale === "xl" ? "var(--blueprint-fill-active-soft)" : "var(--blueprint-fill-idle-soft)"}
                    stroke={activeScale === "xl" ? "var(--accent)" : "var(--blueprint-stroke-muted)"}
                    strokeWidth={activeScale === "xl" ? 2 : 1.2}
                  />
                  <rect x="194" y="160" width="32" height="42" fill="var(--blueprint-door)" stroke={activeScale === "xl" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} strokeWidth="1.2" />
                  <rect x="170" y="202" width="10" height="6" fill={activeScale === "xl" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} />
                  <rect x="240" y="202" width="10" height="6" fill={activeScale === "xl" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} />
                  <text x="210" y="232" textAnchor="middle" fill={activeScale === "xl" ? "var(--blueprint-label)" : "var(--blueprint-stroke-muted)"} fontSize="11.5" fontWeight={activeScale === "xl" ? "500" : "400"} fontFamily="IBM Plex Mono, monospace">
                    XL · 60×90
                  </text>
                </g>

                {/* XXL */}
                <g
                  onClick={() => setActiveId("grandes")}
                  className="cursor-pointer transition-opacity duration-200"
                  opacity={activeScale === "xxl" ? 1 : 0.4}
                >
                  <polygon
                    points="360,76 298,124 422,124"
                    fill={activeScale === "xxl" ? "var(--blueprint-fill-active)" : "var(--blueprint-fill-idle)"}
                    stroke={activeScale === "xxl" ? "var(--accent)" : "var(--blueprint-stroke-muted)"}
                    strokeWidth={activeScale === "xxl" ? 2 : 1.2}
                  />
                  <rect
                    x="310"
                    y="124"
                    width="100"
                    height="78"
                    fill={activeScale === "xxl" ? "var(--blueprint-fill-active-soft)" : "var(--blueprint-fill-idle-soft)"}
                    stroke={activeScale === "xxl" ? "var(--accent)" : "var(--blueprint-stroke-muted)"}
                    strokeWidth={activeScale === "xxl" ? 2 : 1.2}
                  />
                  <rect x="342" y="146" width="36" height="56" fill="var(--blueprint-door)" stroke={activeScale === "xxl" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} strokeWidth="1.2" />
                  <rect x="316" y="202" width="12" height="6" fill={activeScale === "xxl" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} />
                  <rect x="392" y="202" width="12" height="6" fill={activeScale === "xxl" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} />
                  <text x="360" y="232" textAnchor="middle" fill={activeScale === "xxl" ? "var(--blueprint-label)" : "var(--blueprint-stroke-muted)"} fontSize="11.5" fontWeight={activeScale === "xxl" ? "500" : "400"} fontFamily="IBM Plex Mono, monospace">
                    XXL · 70×100
                  </text>
                </g>

                {/* Super King */}
                <g
                  onClick={() => setActiveId("gigantes")}
                  className="cursor-pointer transition-opacity duration-200"
                  opacity={activeScale === "sk" ? 1 : 0.4}
                >
                  <polygon
                    points="460,86 646,86 636,70 470,70"
                    fill={activeScale === "sk" ? "var(--blueprint-fill-active)" : "var(--blueprint-fill-idle)"}
                    stroke={activeScale === "sk" ? "var(--accent)" : "var(--blueprint-stroke-muted)"}
                    strokeWidth={activeScale === "sk" ? 2 : 1.2}
                  />
                  <rect
                    x="470"
                    y="86"
                    width="166"
                    height="116"
                    fill={activeScale === "sk" ? "var(--blueprint-fill-active-soft)" : "var(--blueprint-fill-idle-soft)"}
                    stroke={activeScale === "sk" ? "var(--accent)" : "var(--blueprint-stroke-muted)"}
                    strokeWidth={activeScale === "sk" ? 2 : 1.2}
                  />
                  <rect x="526" y="130" width="54" height="72" fill="var(--blueprint-door)" stroke={activeScale === "sk" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} strokeWidth="1.2" />
                  <rect x="476" y="202" width="12" height="6" fill={activeScale === "sk" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} />
                  <rect x="618" y="202" width="12" height="6" fill={activeScale === "sk" ? "var(--accent)" : "var(--blueprint-stroke-muted)"} />
                  <text x="553" y="232" textAnchor="middle" fill={activeScale === "sk" ? "var(--blueprint-label)" : "var(--blueprint-stroke-muted)"} fontSize="11.5" fontWeight={activeScale === "sk" ? "500" : "400"} fontFamily="IBM Plex Mono, monospace">
                    Super King · 75×150
                  </text>
                </g>
              </svg>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-12 sm:items-end">
                <div className="space-y-1.5 text-[13px] leading-[1.6] text-[var(--ink-muted)] sm:col-span-8">
                  <p>
                    <span className="font-medium text-[var(--ink)]">Casita sugerida:</span>{" "}
                    {activeRow.casitaRecommendation} · {activeRow.casitaDimensions}
                  </p>
                  <p>
                    <span className="font-medium text-[var(--ink)]">Descanso:</span>{" "}
                    {activeRow.camitaRecommendation}
                  </p>
                  <p className="text-[12px] text-[var(--ink-subtle)]">
                    Razas de referencia: {activeRow.examples}.
                  </p>
                </div>

                {suggestedProduct && (
                  <div className="sm:col-span-4 sm:flex sm:justify-end">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(suggestedProduct)}
                      className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-5 py-2.5 text-[13px] font-medium text-[var(--accent-ink)] shadow-[var(--accent-shadow)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Ver modelo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
