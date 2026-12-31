import { BRAND } from "../data/brand";

const WORKSHOP_PILLARS = [
  {
    num: "01",
    title: "Pino machimbrado G1",
    detail: "Tablas macizas encastradas sin tornillos a la vista, seleccionadas tabla por tabla antes de cortar.",
  },
  {
    num: "02",
    title: "Eucalipto estructural",
    detail: "Patas elevadas del piso en la línea nórdica para aislar la casita de la humedad y prolongar su vida útil.",
  },
  {
    num: "03",
    title: "Tela antidesgarro",
    detail: "Camitas, almohadones y colchones pensados para el uso diario adentro y afuera, con opciones desmontables.",
  },
];

export function Manifesto() {
  return (
    <section
      id="manifiesto"
      aria-label="Sobre nuestro taller"
      className="px-4 py-12 md:px-10 md:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="acrylic-panel rounded-[28px] p-7 sm:p-10 md:p-14 lg:p-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            {/* Left luminous workshop story + real 5.0 proof */}
            <div className="lg:col-span-6">
              <p className="text-[12px] font-medium text-[var(--accent)]">
                Sobre Lorenzo Mora · {BRAND.location}
              </p>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.4vw,2.9rem)] font-light leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
                Cada pieza sale de un mismo taller, tabla por tabla
              </h2>
              <p className="mt-5 max-w-[50ch] text-[15px] leading-[1.7] text-[var(--ink-muted)]">
                Trabajamos en medidas estándar probadas, con terminaciones lijadas a mano listas para usar en pino natural o con pintura protectora.
              </p>

              <div className="mt-10 grid max-w-md grid-cols-2 gap-8 border-t border-[var(--border)] pt-7">
                <div>
                  <p className="font-mono-data text-[34px] font-light leading-none text-[var(--accent)]">
                    5.0
                  </p>
                  <p className="mt-2 text-[13px] text-[var(--ink-muted)]">
                    Google · 50 opiniones
                  </p>
                </div>
                <div>
                  <p className="font-mono-data text-[34px] font-light leading-none text-[var(--accent)]">
                    5.0
                  </p>
                  <p className="mt-2 text-[13px] text-[var(--ink-muted)]">
                    Facebook · 50 opiniones
                  </p>
                </div>
              </div>
            </div>

            {/* Right real workshop photo diptych framed inside clear glass rims */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              <figure className="rounded-[18px] border border-[var(--surface-chip-border)] bg-[var(--surface-frame-card)] p-2 shadow-[var(--glass-shadow)]">
                <img
                  src="/assets/aistudio/img_09_a9e9fa82.jpg"
                  alt="Camita de pino machimbrado con colchón antidesgarro Lorenzo Mora"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full rounded-[11px] object-cover object-center"
                />
              </figure>
              <figure className="rounded-[18px] border border-[var(--surface-chip-border)] bg-[var(--surface-frame-card)] p-2 shadow-[var(--glass-shadow)] sm:translate-y-6">
                <img
                  src="/assets/aistudio/img_21_96fed079.jpg"
                  alt="Mesas y bancos plegables de pino natural G1 Lorenzo Mora"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full rounded-[11px] object-cover object-center"
                />
              </figure>
            </div>
          </div>

          {/* 3-column material pillars separated by soft aqua hairlines */}
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-10 md:mt-16 md:grid-cols-3 md:gap-10">
            {WORKSHOP_PILLARS.map((pillar) => (
              <div key={pillar.num}>
                <span className="font-mono-data text-[12px] font-medium text-[var(--accent)]">
                  {pillar.num}
                </span>
                <h3 className="font-display mt-2 text-[20px] font-medium tracking-[-0.015em] text-[var(--ink)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
