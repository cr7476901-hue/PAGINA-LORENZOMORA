import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import {
  CATEGORIES,
  getLowestPrice,
  type FinishOption,
  type Product,
  type ProductCategory,
} from "../data/products";
import { formatArs } from "../data/brand";
import { FinishSelector } from "./FinishSelector";
import { ArchitecturalDrawing } from "./ArchitecturalDrawing";
import type { CartItemPayload } from "./ProductModal";

interface CatalogSectionProps {
  products: Product[];
  activeCategory: "all" | ProductCategory;
  onCategoryChange: (cat: "all" | ProductCategory) => void;
  onSelectProduct: (
    product: Product,
    finish: FinishOption,
    colorIndex: number
  ) => void;
  onQuickAdd: (item: CartItemPayload) => void;
}

interface ProductCardProps {
  product: Product;
  finish: FinishOption;
  colorIndex: number;
  onFinishChange: (finish: FinishOption) => void;
  onColorChange: (idx: number) => void;
  onOpen: () => void;
  onQuickAdd: () => void;
  featuredLayout?: boolean;
}

function ProductCard({
  product,
  finish,
  colorIndex,
  onFinishChange,
  onColorChange,
  onOpen,
  onQuickAdd,
  featuredLayout = false,
}: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const hasPhotos = Boolean(product.naturalImage);
  const sizeSlides = (product.sizes ?? []).filter(
    (s) => Boolean(s.naturalImage || s.paintedImage)
  );
  const hasSizePhotos = sizeSlides.length > 0;

  const isContain = product.imageFit === "contain";
  const showPaintedPhoto =
    finish === "pintura" && Boolean(product.paintedImage);
  const activeColor = product.colors ? product.colors[colorIndex] : null;

  interface CardSlide {
    key: string;
    naturalSrc: string;
    paintedSrc?: string;
    alt: string;
    paintedAlt: string;
    caption?: string;
  }

  const cardSlides: CardSlide[] = hasSizePhotos
    ? [
        ...(product.naturalImage
          ? [
              {
                key: "base",
                naturalSrc: product.naturalImage,
                paintedSrc: product.paintedImage,
                alt: product.naturalAlt,
                paintedAlt: product.paintedAlt || product.naturalAlt,
              },
            ]
          : []),
        ...sizeSlides.map((size) => ({
          key: size.id,
          naturalSrc: size.naturalImage || product.naturalImage || "",
          paintedSrc:
            size.paintedImage || size.naturalImage || product.paintedImage,
          alt: `${product.name} ${size.label}${
            size.breedReference ? ` — perro de referencia: ${size.breedReference}` : ""
          }`,
          paintedAlt: `${product.name} ${size.label} con pintura protectora${
            size.breedReference ? ` — perro de referencia: ${size.breedReference}` : ""
          }`,
          caption: size.breedReference
            ? `${size.label} · ${size.breedReference}`
            : size.label,
        })),
      ]
    : (product.naturalGallery && product.naturalGallery.length > 0
        ? product.naturalGallery
        : product.naturalImage
          ? [product.naturalImage]
          : []
      ).map((src, idx, arr) => ({
        key: src,
        naturalSrc: src,
        alt: `${product.naturalAlt}${
          arr.length > 1 ? ` (${idx + 1} de ${arr.length})` : ""
        }`,
        paintedAlt: product.paintedAlt || product.naturalAlt,
      }));

  const hasMultipleSlides = cardSlides.length > 1;
  const safeGalleryIndex = galleryIndex % Math.max(1, cardSlides.length);
  const activeSlide = cardSlides[safeGalleryIndex];
  const showGalleryControls =
    hasMultipleSlides && (hasSizePhotos || !showPaintedPhoto) && !imageError;

  const baseLow = getLowestPrice(product);
  const paintBonus =
    finish === "pintura" && product.sizes?.[0]?.paintPrice
      ? product.sizes[0].paintPrice
      : 0;
  const displayPrice = baseLow !== null ? baseLow + paintBonus : null;

  const canQuickAdd =
    !product.hasFinishToggle &&
    !product.supportsPetName &&
    !product.colors &&
    (!product.sizes || product.sizes.length === 0) &&
    product.basePrice !== null;

  return (
    <article className="group flex h-full flex-col">
      {/* Frosted acrylic vitrine enclosing the real 4:3 photograph */}
      <div className="acrylic-card flex h-full flex-col rounded-[20px] p-3">
        <div
          className={`relative overflow-hidden rounded-[12px] ${
            showPaintedPhoto && product.paintedBackdropClass
              ? product.paintedBackdropClass
              : isContain
                ? "bg-[#faf8f4]"
                : "bg-[var(--surface-media)]"
          }`}
        >
          <button
            type="button"
            onClick={onOpen}
            aria-label={`Ver ficha de ${product.name}`}
            className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
          >
            {hasPhotos && !imageError ? (
              product.colors && product.colors.length > 0 ? (
                <>
                  {product.colors.map((color, idx) => (
                    <img
                      key={color.name}
                      src={color.image}
                      alt={`${product.name} color ${color.name} - Lorenzo Mora, Córdoba`}
                      referrerPolicy="no-referrer"
                      loading={featuredLayout && idx === 0 ? "eager" : "lazy"}
                      onError={() => setImageError(true)}
                      className={`editorial-image editorial-image-zoom absolute inset-0 h-full w-full object-cover object-center ${
                        idx === colorIndex ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                </>
              ) : hasSizePhotos ? (
                <>
                  {cardSlides.map((slide, idx) => {
                    const usePainted = showPaintedPhoto && Boolean(slide.paintedSrc);
                    const isActive = idx === safeGalleryIndex;
                    const isBasePainted = slide.key === "base" && usePainted;
                    return (
                      <div
                        key={slide.key}
                        className={`editorial-image editorial-image-zoom absolute inset-0 h-full w-full ${
                          isActive ? "opacity-100" : "opacity-0"
                        } ${isBasePainted ? product.paintedBackdropClass ?? "" : ""}`}
                      >
                        <img
                          src={usePainted ? slide.paintedSrc : slide.naturalSrc}
                          alt={usePainted ? slide.paintedAlt : slide.alt}
                          referrerPolicy="no-referrer"
                          loading={featuredLayout && idx === 0 ? "eager" : "lazy"}
                          onError={() => setImageError(true)}
                          className={`h-full w-full object-cover object-center ${
                            isBasePainted ? product.paintedTransformClass ?? "" : ""
                          }`}
                        />
                      </div>
                    );
                  })}
                </>
              ) : (
                <>
                  {cardSlides.map((slide, idx) => (
                    <img
                      key={slide.key}
                      src={slide.naturalSrc}
                      alt={slide.alt}
                      referrerPolicy="no-referrer"
                      loading={featuredLayout && idx === 0 ? "eager" : "lazy"}
                      onError={() => setImageError(true)}
                      className={`editorial-image editorial-image-zoom absolute inset-0 h-full w-full object-center ${
                        isContain ? "object-contain p-2 mix-blend-multiply" : "object-cover"
                      } ${
                        !showPaintedPhoto && idx === safeGalleryIndex
                          ? "opacity-100"
                          : "opacity-0"
                      } ${
                        finish === "pintura" && !product.paintedImage
                          ? "sepia-[0.35] saturate-[1.35] hue-rotate-[-10deg] brightness-[0.94]"
                          : ""
                      }`}
                    />
                  ))}
                  {product.paintedImage && (
                    <div
                      className={`editorial-image editorial-image-zoom absolute inset-0 h-full w-full ${
                        showPaintedPhoto ? "opacity-100" : "opacity-0"
                      } ${product.paintedBackdropClass ?? ""}`}
                    >
                      <img
                        src={product.paintedImage}
                        alt={product.paintedAlt || product.naturalAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() => setImageError(true)}
                        className={`h-full w-full object-center ${
                          isContain ? "object-contain p-2 mix-blend-multiply" : "object-cover"
                        } ${product.paintedTransformClass ?? ""}`}
                      />
                    </div>
                  )}
                </>
              )
            ) : product.drawingVariant ? (
              <div className="editorial-image editorial-image-zoom h-full w-full">
                <ArchitecturalDrawing
                  variant={product.drawingVariant}
                  finish={finish}
                  title={product.name}
                />
              </div>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[var(--surface-media-alt)] p-8 text-center">
                <span className="font-display text-xl text-[var(--ink-muted)]">
                  {product.name}
                </span>
              </div>
            )}
          </button>

          {/* Subtle frosted gallery controls for multi-photo products */}
          {showGalleryControls && (
            <>
              <button
                type="button"
                aria-label={`Foto anterior de ${product.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setGalleryIndex(
                    (prev) => (prev - 1 + cardSlides.length) % cardSlides.length
                  );
                }}
                className="absolute left-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-chip-border)] bg-[var(--surface-caption)] text-[var(--ink)] backdrop-blur-md transition-opacity hover:bg-[var(--surface-pill-active)] md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={`Foto siguiente de ${product.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setGalleryIndex((prev) => (prev + 1) % cardSlides.length);
                }}
                className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-chip-border)] bg-[var(--surface-caption)] text-[var(--ink)] backdrop-blur-md transition-opacity hover:bg-[var(--surface-pill-active)] md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <div
                aria-label={`Galería de ${product.name}`}
                className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-black/10 bg-white/85 px-2.5 py-1 backdrop-blur-sm"
              >
                <div className="flex items-center gap-1.5">
                  {cardSlides.map((slide, idx) => (
                    <button
                      key={slide.key}
                      type="button"
                      aria-label={slide.caption ? `Ver ${slide.caption}` : `Ver foto ${idx + 1} de ${product.name}`}
                      aria-current={idx === safeGalleryIndex ? "true" : undefined}
                      onClick={(e) => {
                        e.stopPropagation();
                        setGalleryIndex(idx);
                      }}
                      className={`h-1.5 cursor-pointer rounded-full transition-all ${
                        idx === safeGalleryIndex
                          ? "w-4 bg-[var(--brand-orange)]"
                          : "w-1.5 bg-[#1e333a]/30 hover:bg-[#1e333a]/60"
                      }`}
                    />
                  ))}
                </div>
                {activeSlide?.caption && (
                  <span className="border-l border-black/15 pl-2 text-[10px] font-medium whitespace-nowrap text-[#1e333a]">
                    {activeSlide.caption}
                  </span>
                )}
              </div>
            </>
          )}

          {/* Luminous floating quick-add button for single-variant fixed-price items */}
          {canQuickAdd && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd();
              }}
              aria-label={`Agregar ${product.name} al pedido`}
              className="absolute bottom-3 right-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-2 text-[12px] font-medium text-[var(--accent-ink)] shadow-[var(--accent-shadow)] transition-all hover:bg-[var(--accent-hover)] md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Agregar</span>
            </button>
          )}
        </div>

        {/* Clean content breathing inside the frosted acrylic frame */}
        <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[12px] text-[var(--ink-subtle)]">
                {product.kicker}
              </p>
              <button
                type="button"
                onClick={onOpen}
                className={`font-display mt-1 block cursor-pointer text-left font-medium leading-[1.15] tracking-[-0.02em] text-[var(--ink)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  featuredLayout ? "text-[23px] md:text-[25px]" : "text-[19px]"
                }`}
              >
                {product.name}
              </button>
            </div>

            <span className="font-mono-data shrink-0 pt-5 text-[14px] font-medium text-[var(--price-orange)]">
              {displayPrice !== null
                ? product.sizes && product.sizes.length > 0
                  ? `${formatArs(displayPrice)}+`
                  : formatArs(displayPrice)
                : "Consultar"}
            </span>
          </div>

          <p className="mt-2 line-clamp-2 text-[14px] leading-[1.55] text-[var(--ink-muted)]">
            {product.description}
          </p>

          <div className="mt-auto pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
              {product.hasFinishToggle ? (
                <FinishSelector
                  value={finish}
                  onChange={onFinishChange}
                  name={product.name}
                  compact
                />
              ) : product.colors ? (
                <div
                  className="flex items-center gap-2"
                  role="radiogroup"
                  aria-label={`Colores para ${product.name}`}
                >
                  {product.colors.map((color, idx) => {
                    const active = idx === colorIndex;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        aria-label={`Color ${color.name}`}
                        title={color.name}
                        onClick={(e) => {
                          e.stopPropagation();
                          onColorChange(idx);
                        }}
                        className={`h-5 w-5 cursor-pointer overflow-hidden rounded-full border transition-transform ${
                          active
                            ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/35 ring-offset-1 ring-offset-[var(--bg)]"
                            : "border-[var(--swatch-ring)] hover:scale-105"
                        }`}
                        style={
                          color.swatchImage ? undefined : { backgroundColor: color.hex }
                        }
                      >
                        {color.swatchImage && (
                          <img
                            src={color.swatchImage}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        )}
                      </button>
                    );
                  })}
                  <span className="ml-1 text-[12px] font-medium text-[var(--ink-muted)]">
                    {activeColor?.name}
                  </span>
                </div>
              ) : (
                <span className="text-[12px] text-[var(--ink-subtle)]">
                  {product.sizes && product.sizes.length > 0
                    ? `${product.sizes.length} medidas disponibles`
                    : product.categoryShort}
                </span>
              )}

              <button
                type="button"
                onClick={onOpen}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-[13px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>{product.hasFinishToggle || product.sizes ? "Configurar" : "Ver ficha"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CatalogSection({
  products,
  activeCategory,
  onCategoryChange,
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const [finishes, setFinishes] = useState<Record<string, FinishOption>>({});
  const [colors, setColors] = useState<Record<string, number>>({});

  const getFinish = (id: string): FinishOption => finishes[id] ?? "natural";
  const getColor = (id: string): number => colors[id] ?? 0;

  const isAll = activeCategory === "all";
  const featuredProducts = isAll ? products.filter((p) => p.featured) : [];
  const otherGroups = isAll
    ? CATEGORIES.filter((c) => c.id !== "all").map((cat) => ({
        ...cat,
        items: products.filter((p) => p.category === cat.id && !p.featured),
      }))
    : [];
  const filteredProducts = isAll
    ? []
    : products.filter((p) => p.category === activeCategory);

  const handleQuickAdd = (product: Product) => {
    if (product.basePrice === null) return;
    onQuickAdd({
      productId: product.id,
      name: product.name,
      variant: "",
      price: product.basePrice,
      qty: 1,
      image: product.naturalImage,
    });
  };

  return (
    <section
      id="coleccion"
      aria-labelledby="coleccion-heading"
      className="px-4 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header & floating acrylic filter bar */}
        <div className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] font-medium text-[var(--accent)]">
              Catálogo de taller · {products.length} productos
            </p>
            <h2
              id="coleccion-heading"
              className="font-display mt-2 text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.08] tracking-[-0.025em] text-[var(--ink)]"
            >
              Piezas diseñadas para usarse todos los días
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar por línea"
            className="acrylic-chip flex flex-wrap items-center gap-1 rounded-full p-1"
          >
            {CATEGORIES.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(filter.id)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isActive
                      ? "bg-[var(--accent)] font-medium text-[var(--accent-ink)] shadow-[var(--accent-shadow)]"
                      : "text-[var(--ink-muted)] hover:bg-[var(--surface-pill-hover)] hover:text-[var(--ink)]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-column flagship spotlight vitrines */}
        {featuredProducts.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-7 md:grid-cols-2">
            {featuredProducts.map((product) => {
              const finish = getFinish(product.id);
              const colorIndex = getColor(product.id);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  finish={finish}
                  colorIndex={colorIndex}
                  onFinishChange={(value) =>
                    setFinishes((prev) => ({ ...prev, [product.id]: value }))
                  }
                  onColorChange={(idx) =>
                    setColors((prev) => ({ ...prev, [product.id]: idx }))
                  }
                  onOpen={() => onSelectProduct(product, finish, colorIndex)}
                  onQuickAdd={() => handleQuickAdd(product)}
                  featuredLayout
                />
              );
            })}
          </div>
        )}

        {/* Remaining catalog grouped quietly by the 3 real workshop lines */}
        {isAll &&
          otherGroups.map((group) =>
            group.items.length > 0 ? (
              <div
                key={group.id}
                id={group.id}
                className="mt-20 border-t border-[var(--border)] pt-12 scroll-mt-24"
              >
                <div className="mb-8 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-data text-[13px] font-medium text-[var(--accent)]">
                      {group.num}.
                    </span>
                    <h3 className="font-display text-[clamp(1.45rem,2.3vw,1.95rem)] font-light tracking-[-0.02em] text-[var(--ink)]">
                      {group.fullTitle}
                    </h3>
                  </div>
                  <span className="font-mono-data text-[12px] text-[var(--ink-subtle)]">
                    {group.items.length}{" "}
                    {group.items.length === 1 ? "pieza" : "piezas"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((product) => {
                    const finish = getFinish(product.id);
                    const colorIndex = getColor(product.id);
                    return (
                      <ProductCard
                        key={product.id}
                        product={product}
                        finish={finish}
                        colorIndex={colorIndex}
                        onFinishChange={(value) =>
                          setFinishes((prev) => ({ ...prev, [product.id]: value }))
                        }
                        onColorChange={(idx) =>
                          setColors((prev) => ({ ...prev, [product.id]: idx }))
                        }
                        onOpen={() => onSelectProduct(product, finish, colorIndex)}
                        onQuickAdd={() => handleQuickAdd(product)}
                      />
                    );
                  })}
                </div>
              </div>
            ) : null
          )}

        {/* Filtered line view */}
        {!isAll && (
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const finish = getFinish(product.id);
              const colorIndex = getColor(product.id);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  finish={finish}
                  colorIndex={colorIndex}
                  onFinishChange={(value) =>
                    setFinishes((prev) => ({ ...prev, [product.id]: value }))
                  }
                  onColorChange={(idx) =>
                    setColors((prev) => ({ ...prev, [product.id]: idx }))
                  }
                  onOpen={() => onSelectProduct(product, finish, colorIndex)}
                  onQuickAdd={() => handleQuickAdd(product)}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
