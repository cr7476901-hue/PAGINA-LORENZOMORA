import { useEffect, useState } from "react";
import { Check, MessageCircle, Minus, Plus, X } from "lucide-react";
import type { FinishOption, Product } from "../data/products";
import { buildWhatsAppUrl, formatArs } from "../data/brand";
import { FinishSelector } from "./FinishSelector";
import { ArchitecturalDrawing } from "./ArchitecturalDrawing";

export interface CartItemPayload {
  productId: string;
  name: string;
  variant: string;
  price: number | null;
  qty: number;
  image?: string;
}

interface ProductModalProps {
  product: Product | null;
  initialFinish: FinishOption;
  initialColorIndex: number;
  onClose: () => void;
  onAddToCart: (item: CartItemPayload) => void;
  onOpenCart: () => void;
}

export function ProductModal({
  product,
  initialFinish,
  initialColorIndex,
  onClose,
  onAddToCart,
  onOpenCart,
}: ProductModalProps) {
  const [finish, setFinish] = useState<FinishOption>(initialFinish);
  const [selectedSizeId, setSelectedSizeId] = useState<string>("");
  const [colorIndex, setColorIndex] = useState<number>(initialColorIndex);
  const [petName, setPetName] = useState("");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [showBasePhoto, setShowBasePhoto] = useState(false);

  useEffect(() => {
    if (!product) return;
    setFinish(product.hasFinishToggle ? initialFinish : "natural");
    setSelectedSizeId(product.sizes?.[0]?.id ?? "");
    setColorIndex(initialColorIndex);
    setPetName("");
    setQty(1);
    setAdded(false);
    setImageError(false);
    setGalleryIndex(0);
    setShowBasePhoto(false);
  }, [product, initialFinish, initialColorIndex]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeSize =
    product.sizes?.find((s) => s.id === selectedSizeId) ??
    product.sizes?.[0] ??
    null;
  const activeColor = product.colors ? product.colors[colorIndex] : null;
  const paintExtra =
    finish === "pintura" && activeSize?.paintPrice ? activeSize.paintPrice : 0;
  const unitPrice = activeSize
    ? activeSize.price !== null
      ? activeSize.price + paintExtra
      : null
    : product.basePrice;

  const showPaintedPhoto =
    finish === "pintura" && Boolean(product.paintedImage);

  const variantParts: string[] = [];
  if (activeSize) {
    variantParts.push(
      activeSize.dimensions
        ? `${activeSize.label} (${activeSize.dimensions})`
        : activeSize.label
    );
  }
  if (paintExtra > 0) variantParts.push("Con pintura");
  if (product.supportsPetName && petName.trim()) {
    variantParts.push(`Nombre: ${petName.trim()}`);
  }
  if (activeColor) variantParts.push(`Color ${activeColor.name}`);

  const variantSummary = variantParts.join(" · ");

  const whatsappMessage = `Hola Lorenzo Mora, te consulto por *${product.name}*${
    variantSummary ? ` (${variantSummary})` : ""
  }${unitPrice !== null ? ` — ${formatArs(unitPrice * qty)}` : ""}.`;

  const naturalGallery =
    product.naturalGallery && product.naturalGallery.length > 0
      ? product.naturalGallery
      : product.naturalImage
        ? [product.naturalImage]
        : [];
  const safeGalleryIndex = galleryIndex % Math.max(1, naturalGallery.length);
  const isContain = product.imageFit === "contain";

  const sizePhotoSizes = (product.sizes ?? []).filter((s) =>
    Boolean(s.naturalImage || s.paintedImage)
  );
  const hasSizePhotos = sizePhotoSizes.length > 0;
  const activeSizeImage =
    !showBasePhoto && activeSize
      ? showPaintedPhoto
        ? activeSize.paintedImage || activeSize.naturalImage
        : activeSize.naturalImage
      : undefined;

  const activeImage = activeColor
    ? activeColor.image
    : activeSizeImage
      ? activeSizeImage
      : showPaintedPhoto
        ? product.paintedImage
        : naturalGallery[safeGalleryIndex] ?? product.naturalImage;

  const handleAdd = () => {
    onAddToCart({
      productId: product.id,
      name: product.name,
      variant: variantSummary,
      price: unitPrice,
      qty,
      image: activeImage,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop-scrim)] p-3 backdrop-blur-md md:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[92svh] w-full max-w-[1120px] grid-cols-1 overflow-y-auto rounded-[24px] border border-[var(--glass-border)] bg-[var(--surface-drawer)] shadow-[var(--glass-shadow-hover)] backdrop-blur-2xl md:grid-cols-12 md:overflow-hidden"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ficha de producto"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--surface-chip-border)] bg-[var(--surface-overlay)] text-[var(--ink)] backdrop-blur-sm transition-colors hover:bg-[var(--surface-pill-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Seamless gallery plate */}
        <div
          className={`relative md:col-span-6 lg:col-span-7 ${
            showPaintedPhoto && product.paintedBackdropClass
              ? product.paintedBackdropClass
              : isContain
                ? "bg-[#faf8f4]"
                : "bg-[var(--surface-media)]/80"
          }`}
        >
          <div className="relative aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[560px]">
            {product.naturalImage && !imageError ? (
              product.colors && product.colors.length > 0 ? (
                <>
                  {product.colors.map((color, idx) => (
                    <img
                      key={color.name}
                      src={color.image}
                      alt={`${product.name} color ${color.name} - Lorenzo Mora, Córdoba`}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className={`editorial-image absolute inset-0 h-full w-full object-contain object-center p-3 md:p-8 ${
                        idx === colorIndex ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                </>
              ) : hasSizePhotos ? (
                <>
                  {product.naturalImage && (
                    <img
                      key="base-natural"
                      src={
                        showPaintedPhoto && product.paintedImage
                          ? product.paintedImage
                          : product.naturalImage
                      }
                      alt={
                        showPaintedPhoto
                          ? product.paintedAlt || product.naturalAlt
                          : product.naturalAlt
                      }
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className={`editorial-image absolute inset-0 h-full w-full object-contain object-center p-3 md:p-8 ${
                        showBasePhoto ? "opacity-100" : "opacity-0"
                      } ${
                        showPaintedPhoto && product.paintedImage
                          ? product.paintedTransformClass ?? ""
                          : ""
                      }`}
                    />
                  )}
                  {sizePhotoSizes.map((size) => {
                    const usePainted = showPaintedPhoto && Boolean(size.paintedImage);
                    const imgSrc = usePainted ? size.paintedImage : size.naturalImage;
                    const isActive = !showBasePhoto && activeSize?.id === size.id;
                    return (
                      <img
                        key={`${size.id}-${usePainted ? "p" : "n"}`}
                        src={imgSrc}
                        alt={`${product.name} ${size.label}${
                          usePainted ? " con pintura protectora" : " en pino natural"
                        }${
                          size.breedReference
                            ? ` — perro de referencia: ${size.breedReference}`
                            : ""
                        }`}
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className={`editorial-image absolute inset-0 h-full w-full object-contain object-center p-3 md:p-8 ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    );
                  })}
                </>
              ) : (
                <>
                  {naturalGallery.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${product.naturalAlt}${
                        naturalGallery.length > 1 ? ` (${idx + 1} de ${naturalGallery.length})` : ""
                      }`}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className={`editorial-image absolute inset-0 h-full w-full object-contain object-center p-3 md:p-8 ${
                        isContain ? "mix-blend-multiply" : ""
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
                      className={`editorial-image absolute inset-0 h-full w-full ${
                        showPaintedPhoto ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <img
                        src={product.paintedImage}
                        alt={product.paintedAlt || product.naturalAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className={`h-full w-full object-contain object-center p-3 md:p-8 ${
                          isContain ? "mix-blend-multiply" : ""
                        } ${product.paintedTransformClass ?? ""}`}
                      />
                    </div>
                  )}
                </>
              )
            ) : product.drawingVariant ? (
              <ArchitecturalDrawing
                variant={product.drawingVariant}
                finish={finish}
                title={product.name}
                dimensionLabel={activeSize?.label}
              />
            ) : null}

            {/* Ordered gallery thumbnails (per-size dog photos + clean house or natural/painted) */}
            {hasSizePhotos ? (
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 md:right-auto">
                <div className="flex items-center gap-2 rounded-[8px] border border-black/8 bg-white/90 p-1.5 backdrop-blur-sm">
                  {sizePhotoSizes.map((size) => {
                    const usePainted = showPaintedPhoto && Boolean(size.paintedImage);
                    const thumbSrc = usePainted ? size.paintedImage : size.naturalImage;
                    const isActive = !showBasePhoto && activeSize?.id === size.id;
                    const shortLabel = size.label.replace(/^Tamaño\s+/i, "");
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => {
                          setShowBasePhoto(false);
                          setSelectedSizeId(size.id);
                        }}
                        title={
                          size.breedReference
                            ? `${size.label} · ${size.breedReference}`
                            : size.label
                        }
                        aria-label={`Ver ${size.label}${
                          size.breedReference ? ` (${size.breedReference})` : ""
                        }`}
                        className={`relative h-11 w-12 cursor-pointer overflow-hidden rounded-[4px] border bg-[#faf8f4] transition-opacity ${
                          isActive
                            ? "border-[var(--brand-orange)] opacity-100 ring-1 ring-[var(--brand-orange)]"
                            : "border-black/10 opacity-65 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={thumbSrc}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute bottom-0 inset-x-0 bg-black/55 text-[9px] font-medium leading-[13px] text-white">
                          {shortLabel}
                        </span>
                      </button>
                    );
                  })}
                  {product.naturalImage && (
                    <button
                      type="button"
                      onClick={() => setShowBasePhoto(true)}
                      title={
                        product.baseThumbLabel === "Orig."
                          ? "Ver foto original"
                          : "Ver casita sola"
                      }
                      aria-label={
                        product.baseThumbLabel === "Orig."
                          ? "Ver foto original"
                          : "Ver casita sin perro"
                      }
                      className={`relative h-11 w-12 cursor-pointer overflow-hidden rounded-[4px] border bg-[#faf8f4] transition-opacity ${
                        showBasePhoto
                          ? "border-[var(--brand-orange)] opacity-100 ring-1 ring-[var(--brand-orange)]"
                          : "border-black/10 opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={
                          showPaintedPhoto && product.paintedImage
                            ? product.paintedImage
                            : product.naturalImage
                        }
                        alt=""
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute bottom-0 inset-x-0 bg-black/55 text-[9px] font-medium leading-[13px] text-white">
                        {product.baseThumbLabel ?? "Sola"}
                      </span>
                    </button>
                  )}
                </div>
                {!showBasePhoto && activeSize?.breedReference && (
                  <span className="rounded-[6px] border border-black/8 bg-white/90 px-2.5 py-1.5 text-[11px] font-medium text-[#1e333a] backdrop-blur-sm">
                    {activeSize.label} · {activeSize.breedReference}
                  </span>
                )}
              </div>
            ) : (naturalGallery.length > 1 || (product.naturalImage && product.paintedImage)) && (
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-[8px] border border-black/8 bg-white/90 p-1.5 backdrop-blur-sm">
                {naturalGallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setFinish("natural");
                      setGalleryIndex(idx);
                    }}
                    aria-label={`Ver en pino natural (foto ${idx + 1})`}
                    className={`h-11 w-11 cursor-pointer overflow-hidden rounded-[4px] border bg-[#faf8f4] transition-opacity ${
                      !showPaintedPhoto && idx === safeGalleryIndex
                        ? "border-[var(--brand-orange)] opacity-100 ring-1 ring-[var(--brand-orange)]"
                        : "border-black/10 opacity-60 hover:opacity-95"
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className={`h-full w-full ${
                        isContain ? "object-contain p-0.5" : "object-cover"
                      }`}
                    />
                  </button>
                ))}
                {product.paintedImage && (
                  <button
                    type="button"
                    onClick={() => setFinish("pintura")}
                    aria-label="Ver con pintura"
                    title="Con pintura"
                    className={`h-11 w-11 cursor-pointer overflow-hidden rounded-[4px] border bg-[#faf8f4] transition-opacity ${
                      showPaintedPhoto
                        ? "border-[var(--brand-orange)] opacity-100 ring-1 ring-[var(--brand-orange)]"
                        : "border-black/10 opacity-60 hover:opacity-95"
                    }`}
                  >
                    <img
                      src={product.paintedImage}
                      alt=""
                      className={`h-full w-full ${
                        isContain ? "object-contain p-0.5" : "object-cover"
                      }`}
                    />
                  </button>
                )}
              </div>
            )}

            {product.hasFinishToggle &&
              finish === "pintura" &&
              !product.paintedImage && (
                <p className="absolute bottom-4 left-4 rounded-[6px] bg-[var(--surface-overlay)] px-3 py-1.5 text-[11px] text-[var(--ink-muted)] backdrop-blur-sm">
                  Vista orientativa · foto base en pino natural
                </p>
              )}
          </div>
        </div>

        {/* Right: Contiguous technical purchase sheet */}
        <div className="flex flex-col p-6 md:col-span-6 md:max-h-[92svh] md:overflow-y-auto md:p-9 lg:col-span-5">
          <div className="pr-10">
            <p className="text-[12px] font-medium text-[var(--accent)]">
              {product.categoryLabel}
            </p>
            <h2
              id="product-modal-title"
              className="font-display mt-1.5 text-[clamp(1.75rem,2.6vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--ink)]"
            >
              {product.name}
            </h2>
            <p className="font-mono-data mt-3 text-[22px] font-medium text-[var(--price-orange)]">
              {unitPrice !== null ? formatArs(unitPrice) : "Precio a consultar"}
            </p>
          </div>

          <p className="mt-4 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
            {product.description}
          </p>
          <p className="mt-1.5 text-[12px] text-[var(--ink-subtle)]">
            {product.specs}
          </p>

          {/* Finish toggle */}
          {product.hasFinishToggle && (
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <p className="mb-3 text-[12px] font-medium text-[var(--ink)]">
                Terminación
                {activeSize?.paintPrice && (
                  <span className="font-mono-data ml-2 font-medium text-[var(--price-orange)]">
                    (+{formatArs(activeSize.paintPrice)} pintada)
                  </span>
                )}
              </p>
              <FinishSelector value={finish} onChange={setFinish} name={product.name} />
            </div>
          )}

          {/* Woven fabric swatches (Colchón Desmontable) */}
          {product.colors && (
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <p className="mb-3 text-[12px] text-[var(--ink-subtle)]">
                Color:{" "}
                <span className="font-medium text-[var(--ink)]">
                  {activeColor?.name}
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {product.colors.map((color, idx) => {
                  const active = idx === colorIndex;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setColorIndex(idx)}
                      aria-label={`Color ${color.name}`}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-[2px] border px-2.5 py-1.5 text-[12px] transition-colors ${
                        active
                          ? "border-[var(--ink)] bg-[var(--bg-subtle)] font-medium text-[var(--ink)]"
                          : "border-[var(--border)] text-[var(--ink-muted)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 overflow-hidden rounded-[1px] border border-[var(--swatch-ring)]"
                        style={
                          color.swatchImage
                            ? undefined
                            : { backgroundColor: color.hex }
                        }
                      >
                        {color.swatchImage && (
                          <img
                            src={color.swatchImage}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        )}
                      </span>
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Hairline dimension matrix */}
          {product.sizes && product.sizes.length > 0 && (() => {
            const hasPaintColumn = product.sizes.some((s) => Boolean(s.paintPrice));
            return (
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <p className="mb-3 text-[12px] font-medium text-[var(--ink)]">
                Medidas y talle
              </p>
              <div role="table" aria-label={`Medidas de ${product.name}`}>
                <div
                  role="row"
                  className="grid grid-cols-12 border-b border-[var(--border-strong)] pb-2 text-[11px] font-medium text-[var(--ink-subtle)]"
                >
                  <span
                    role="columnheader"
                    className={hasPaintColumn ? "col-span-5" : "col-span-7"}
                  >
                    Talle
                  </span>
                  {hasPaintColumn && (
                    <span role="columnheader" className="col-span-3">
                      Pintura
                    </span>
                  )}
                  <span
                    role="columnheader"
                    className={`${hasPaintColumn ? "col-span-4" : "col-span-5"} text-right`}
                  >
                    Valor
                  </span>
                </div>
                {product.sizes.map((size) => {
                  const selected = size.id === activeSize?.id;
                  const rowPrice =
                    size.price !== null
                      ? finish === "pintura" && size.paintPrice
                        ? size.price + size.paintPrice
                        : size.price
                      : null;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      role="row"
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedSizeId(size.id);
                        setShowBasePhoto(false);
                      }}
                      className={`grid w-full cursor-pointer grid-cols-12 items-center border-b border-[var(--border)] py-3 text-left text-[13px] transition-colors ${
                        selected
                          ? "bg-[var(--bg-subtle)] font-medium text-[var(--ink)]"
                          : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]/50"
                      }`}
                    >
                      <span
                        role="cell"
                        className={`${hasPaintColumn ? "col-span-5" : "col-span-7"} pl-2`}
                      >
                        <span>{size.label}</span>
                        {!hasPaintColumn && size.dimensions && (
                          <span className="font-mono-data ml-2 text-[11px] font-normal text-[var(--ink-subtle)]">
                            {size.dimensions}
                          </span>
                        )}
                      </span>
                      {hasPaintColumn && (
                        <span role="cell" className="font-mono-data col-span-3 text-[12px] text-[var(--ink-subtle)]">
                          {size.paintPrice ? `+${formatArs(size.paintPrice)}` : "—"}
                        </span>
                      )}
                      <span
                        role="cell"
                        className={`font-mono-data ${hasPaintColumn ? "col-span-4" : "col-span-5"} pr-2 text-right font-medium text-[var(--price-orange)]`}
                      >
                        {rowPrice !== null ? formatArs(rowPrice) : "Consultar"}
                      </span>
                    </button>
                  );
                })}
              </div>
              {(activeSize?.dimensions || activeSize?.breedReference) && (
                <p className="font-mono-data mt-2.5 text-[12px] text-[var(--ink-subtle)]">
                  {activeSize.dimensions
                    ? `${activeSize.label}: ${activeSize.dimensions}`
                    : activeSize.label}
                  {activeSize.breedReference
                    ? `${activeSize.dimensions ? " · " : ": "}Ref. ${activeSize.breedReference}`
                    : ""}
                </p>
              )}
            </div>
            );
          })()}

          {/* Optional pet name signage with live engraved pine preview */}
          {product.supportsPetName && (
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <label
                htmlFor="pet-name-sign"
                className="mb-2 block text-[12px] font-medium text-[var(--ink)]"
              >
                Nombre para el cartel (opcional)
              </label>
              <input
                id="pet-name-sign"
                type="text"
                maxLength={22}
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                placeholder="Ej: Mora, Toby, Luna..."
                className="w-full border-b border-[var(--border-strong)] bg-transparent py-2 text-[14px] text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
              />
              {petName.trim() && (
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-[11px] text-[var(--ink-subtle)]">
                    Vista previa:
                  </span>
                  <div className="swatch-natural inline-flex items-center justify-center rounded-[2px] border border-[#8e6334]/40 px-4 py-1.5 shadow-inner">
                    <span className="font-display text-[15px] font-medium tracking-[0.06em] text-[#3d2610]">
                      {petName.trim().toUpperCase()}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Contiguous purchase actions */}
          <div className="mt-auto space-y-3 pt-7">
            <div className="flex items-stretch gap-3">
              <div className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-pill)]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                  className="flex h-12 w-10 cursor-pointer items-center justify-center rounded-l-full text-[var(--ink)] hover:bg-[var(--surface-pill-hover)]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono-data w-9 text-center text-[14px] font-medium">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(50, q + 1))}
                  aria-label="Aumentar cantidad"
                  className="flex h-12 w-10 cursor-pointer items-center justify-center rounded-r-full text-[var(--ink)] hover:bg-[var(--surface-pill-hover)]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--surface-pill)] px-4 text-[13px] font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Agregado</span>
                  </>
                ) : (
                  <span className="font-mono-data">
                    {unitPrice !== null
                      ? `Agregar · ${formatArs(unitPrice * qty)}`
                      : "Agregar para consultar"}
                  </span>
                )}
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3 text-[14px] font-medium text-[var(--accent-ink)] shadow-[var(--accent-shadow)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Consultar por WhatsApp</span>
            </a>

            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCart();
                }}
                className="cursor-pointer text-[12px] text-[var(--ink-subtle)] underline underline-offset-4 transition-colors hover:text-[var(--ink)]"
              >
                Ver resumen de pedido
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
