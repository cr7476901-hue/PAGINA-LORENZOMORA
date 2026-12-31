import { useEffect, useState } from "react";
import { ArrowLeft, Check, Copy, MessageCircle, Minus, Plus, Trash2, X } from "lucide-react";
import { BRAND, buildWhatsAppUrl, copyToClipboard, formatArs } from "../data/brand";

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  variant: string;
  price: number | null;
  qty: number;
  image?: string;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClear,
}: CartDrawerProps) {
  const [transferView, setTransferView] = useState(false);
  const [delivery, setDelivery] = useState<"retiro" | "envio">("retiro");
  const [customerName, setCustomerName] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setTransferView(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const total = items.reduce(
    (sum, item) => (item.price !== null ? sum + item.price * item.qty : sum),
    0
  );
  const hasConsultItems = items.some((item) => item.price === null);
  const count = items.reduce((sum, item) => sum + item.qty, 0);

  const handleCopy = async (field: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1600);
    }
  };

  const buildOrderMessage = (withTransfer: boolean) => {
    const intro = withTransfer
      ? `Hola! Hice mi pedido y pago por transferencia al alias ${BRAND.transferAlias}:`
      : "Hola! Quisiera hacer el siguiente pedido:";
    const lines = items.map((item) => {
      const variant = item.variant ? ` (${item.variant})` : "";
      const priceLabel =
        item.price !== null ? ` — ${formatArs(item.price * item.qty)}` : " — a consultar";
      return `• ${item.qty} x ${item.name}${variant}${priceLabel}`;
    });
    const mode =
      delivery === "retiro"
        ? "Modalidad: Retiro en taller (Córdoba)"
        : "Modalidad: Envío a coordinar";
    const nameLine = customerName.trim() ? `\nNombre: ${customerName.trim()}` : "";
    const totalLine = `\nTotal estimado: ${formatArs(total)}${
      hasConsultItems ? " (más ítems a consultar)" : ""
    }`;
    const closing = withTransfer ? "\nTe envío el comprobante." : "";
    return `${intro}\n\n${lines.join("\n")}${totalLine}\n${mode}${nameLine}${closing}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[var(--backdrop-scrim)] backdrop-blur-md"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Tu pedido"
        className="relative z-10 flex h-full w-full max-w-[440px] flex-col border-l border-[var(--glass-border)] bg-[var(--surface-drawer)] shadow-[-16px_0_48px_rgba(0,0,0,0.22)] backdrop-blur-2xl"
      >
        {transferView ? (
          <>
            <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setTransferView(false)}
                  aria-label="Volver al pedido"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--ink)] hover:border-[var(--ink)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <h3 className="font-display text-xl font-light text-[var(--ink)]">
                  Transferencia
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar pedido"
                className="inline-flex h-9 w-9 items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                  Total estimado a transferir
                </p>
                <p className="font-mono-data mt-1 text-3xl font-medium text-[var(--price-orange)]">
                  {formatArs(total)}
                </p>
                {hasConsultItems && (
                  <p className="mt-2 border-b border-[var(--border)] pb-3 text-[12px] text-[var(--ink-muted)]">
                    Hay productos “a consultar” no incluidos en este monto. Confirmá el valor final por WhatsApp antes de transferir.
                  </p>
                )}
              </div>

              <div className="space-y-4 border-t border-[var(--border)] pt-5">
                <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                      Alias
                    </span>
                    <strong className="text-[16px] font-medium text-[var(--ink)]">
                      {BRAND.transferAlias}
                    </strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("alias", BRAND.transferAlias)}
                    className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3 py-1.5 text-[12px] font-medium text-[var(--ink)] hover:border-[var(--ink)]"
                  >
                    {copiedField === "alias" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="border-b border-[var(--border)] pb-4">
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                    Titular
                  </span>
                  <strong className="text-[16px] font-medium text-[var(--ink)]">
                    {BRAND.transferHolder}
                  </strong>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy("amount", String(total))}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[var(--border-strong)] px-4 py-2.5 text-[13px] font-medium text-[var(--ink)] hover:border-[var(--ink)]"
                >
                  {copiedField === "amount" ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Monto copiado ({formatArs(total)})</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copiar monto exacto</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-t border-[var(--border)] p-6">
              <a
                href={buildWhatsAppUrl(buildOrderMessage(true))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-[14px] font-medium text-[var(--accent-ink)] shadow-[var(--accent-shadow)] hover:bg-[var(--accent-hover)]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enviar comprobante por WhatsApp</span>
              </a>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-5">
              <div>
                <h3 className="font-display text-xl font-light text-[var(--ink)]">
                  Tu pedido
                </h3>
                <p className="tabular-nums text-[12px] text-[var(--ink-subtle)]">
                  {count === 0
                    ? "Sin productos cargados"
                    : `${count} ${count === 1 ? "unidad" : "unidades"}`}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar pedido"
                className="inline-flex h-9 w-9 items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-[14px] text-[var(--ink-muted)]">
                    Todavía no agregaste piezas a tu pedido.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 border-b border-[var(--ink)] pb-1 text-[13px] font-medium text-[var(--ink)]"
                  >
                    Explorar catálogo
                  </button>
                </div>
              ) : (
                <div>
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 border-b border-[var(--border)] py-4"
                    >
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-[2px] bg-[var(--bg-subtle)]">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] font-medium text-[var(--ink)]">
                          {item.name}
                        </p>
                        {item.variant && (
                          <p className="mt-0.5 text-[12px] text-[var(--ink-subtle)]">
                            {item.variant}
                          </p>
                        )}
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-[var(--border-strong)]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Quitar una unidad de ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center text-[var(--ink)] hover:bg-[var(--bg-subtle)]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="tabular-nums w-7 text-center text-[12px]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Sumar una unidad de ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center text-[var(--ink)] hover:bg-[var(--bg-subtle)]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="font-mono-data text-[13px] font-medium text-[var(--price-orange)]">
                              {item.price !== null
                                ? formatArs(item.price * item.qty)
                                : "A consultar"}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Eliminar ${item.name}`}
                              className="text-[var(--ink-subtle)] hover:text-[var(--ink)]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="space-y-4 pt-5">
                    <div>
                      <p className="mb-2 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                        Modalidad de entrega
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 rounded-full border border-[var(--surface-chip-border)] bg-[var(--surface-pill)] p-1 backdrop-blur-sm">
                        <button
                          type="button"
                          onClick={() => setDelivery("retiro")}
                          className={`cursor-pointer rounded-full py-2 text-[12px] font-medium transition-colors ${
                            delivery === "retiro"
                              ? "bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm"
                              : "text-[var(--ink-muted)] hover:bg-[var(--surface-pill-hover)] hover:text-[var(--ink)]"
                          }`}
                        >
                          Retiro en taller
                        </button>
                        <button
                          type="button"
                          onClick={() => setDelivery("envio")}
                          className={`cursor-pointer rounded-full py-2 text-[12px] font-medium transition-colors ${
                            delivery === "envio"
                              ? "bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm"
                              : "text-[var(--ink-muted)] hover:bg-[var(--surface-pill-hover)] hover:text-[var(--ink)]"
                          }`}
                        >
                          Envío a coordinar
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="order-customer-name"
                        className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]"
                      >
                        Tu nombre (opcional)
                      </label>
                      <input
                        id="order-customer-name"
                        type="text"
                        maxLength={60}
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Para identificar tu pedido"
                        className="w-full border-b border-[var(--border-strong)] bg-transparent py-2 text-[14px] text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3 border-t border-[var(--border)] bg-[var(--bg-subtle)]/40 p-6">
              <div className="flex items-baseline justify-between">
                <span className="text-[13px] text-[var(--ink-muted)]">
                  Total estimado
                </span>
                <span className="font-mono-data text-2xl font-medium text-[var(--price-orange)]">
                  {formatArs(total)}
                </span>
              </div>

              {items.length > 0 ? (
                <>
                  <a
                    href={buildWhatsAppUrl(buildOrderMessage(false))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-[14px] font-medium text-[var(--accent-ink)] shadow-[var(--accent-shadow)] hover:bg-[var(--accent-hover)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enviar pedido por WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    disabled={total <= 0}
                    onClick={() => setTransferView(true)}
                    className="w-full cursor-pointer rounded-full border border-[var(--accent)] bg-[var(--surface-pill)] py-3 text-[13px] font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] disabled:opacity-35"
                  >
                    Pagar por transferencia
                  </button>
                  <div className="flex items-center justify-between pt-1 text-[12px] text-[var(--ink-subtle)]">
                    <button
                      type="button"
                      onClick={() => handleCopy("summary", buildOrderMessage(false))}
                      className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
                    >
                      {copiedField === "summary" ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Resumen copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copiar resumen</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={onClear}
                      className="underline underline-offset-4 hover:text-[var(--ink)]"
                    >
                      Vaciar
                    </button>
                  </div>
                </>
              ) : null}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
