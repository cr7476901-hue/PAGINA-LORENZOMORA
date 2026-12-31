import { ArrowUpRight } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../data/brand";

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    "Hola! Quería consultar por modelos, medidas o tiempos de entrega."
  );

  return (
    <footer
      id="contacto"
      className="px-4 pb-8 pt-10 md:px-10 md:pb-10"
    >
      <div className="acrylic-panel mx-auto max-w-[1440px] rounded-[28px] px-7 pb-8 pt-14 md:px-14 md:pt-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="brand-logo-frame mb-5">
              <img
                src={BRAND.logoUrl}
                alt={BRAND.name}
                referrerPolicy="no-referrer"
                className="brand-logo-img h-10 w-auto object-contain"
              />
            </div>
            <p className="max-w-sm text-[15px] leading-[1.65] text-[var(--ink-muted)]">
              {BRAND.regionNote}.
              <br />
              Contanos qué necesitás — modelo, color, cantidad — y te respondemos con precio y tiempo de entrega.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[12px] font-medium text-[var(--accent)]">
              Contacto directo
            </p>
            <div className="mt-4 flex flex-col items-start gap-3 text-[15px]">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
              >
                <span>WhatsApp ({BRAND.whatsappDisplay})</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
              >
                <span>Instagram · {BRAND.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[12px] font-medium text-[var(--accent)]">
              Secciones
            </p>
            <nav
              aria-label="Enlaces del pie de página"
              className="mt-4 flex flex-col items-start gap-2.5 text-[14px] text-[var(--ink-muted)]"
            >
              <a href="#coleccion" className="transition-colors hover:text-[var(--accent)]">
                Catálogo
              </a>
              <a href="#manifiesto" className="transition-colors hover:text-[var(--accent)]">
                Taller
              </a>
              <a href="#tamanos" className="transition-colors hover:text-[var(--accent)]">
                Guía de tamaños
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-16 border-t border-[var(--border)] pt-8">
          <p className="font-display text-center text-[clamp(2.8rem,11vw,9rem)] font-medium leading-[0.88] tracking-[-0.04em] text-[var(--ink)]/90">
            {BRAND.name}
          </p>
          <div className="mt-8 flex flex-col items-center justify-between gap-2 text-[12px] text-[var(--ink-subtle)] sm:flex-row">
            <span>
              © {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.
            </span>
            <span>{BRAND.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
