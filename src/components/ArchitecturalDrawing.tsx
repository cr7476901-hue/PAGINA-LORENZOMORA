import type { DrawingVariant, FinishOption } from "../data/products";

interface ArchitecturalDrawingProps {
  variant: DrawingVariant;
  finish?: FinishOption;
  title: string;
  dimensionLabel?: string;
}

const VARIANT_META: Record<DrawingVariant, { tag: string; scale: string; footer: string }> = {
  "super-king": {
    tag: "Alzado frontal",
    scale: "75 × 150 cm",
    footer: "Machimbre crudo G1 exportación",
  },
  cucheta: {
    tag: "Alzado frontal",
    scale: "Desmontable",
    footer: "Incluye dos colchones",
  },
  camita: {
    tag: "Alzado 3/4",
    scale: "Pino G1",
    footer: "Colchón antidesgarro incluido",
  },
  antidesgarro: {
    tag: "Corte y perfil",
    scale: "Copos goma espuma",
    footer: "Tejido de alta resistencia",
  },
  almohadon: {
    tag: "Vista superior",
    scale: "Interior / exterior",
    footer: "Tela antidesgarro para sillas",
  },
  mesa: {
    tag: "Alzado lateral",
    scale: "Plegable",
    footer: "50×70 · 60×80 · 75×125 cm",
  },
  banco: {
    tag: "Alzado frontal",
    scale: "30 × 30 × 40 cm",
    footer: "Banqueta pino natural G1",
  },
};

export function ArchitecturalDrawing({
  variant,
  finish = "natural",
  title,
  dimensionLabel,
}: ArchitecturalDrawingProps) {
  const isPainted = finish === "pintura";
  const stroke = isPainted ? "var(--accent)" : "var(--blueprint-stroke)";
  const fillSoft = isPainted ? "var(--blueprint-fill-active-soft)" : "rgba(202, 173, 134, 0.22)";
  const fillStrong = isPainted ? "var(--blueprint-fill-active)" : "rgba(181, 148, 106, 0.34)";
  const guide = "var(--drawing-guide)";
  const meta = VARIANT_META[variant];

  return (
    <div
      role="img"
      aria-label={`${title} — dibujo técnico de taller`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[var(--blueprint-bg)] p-6 md:p-7"
    >
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.15em] text-[var(--ink-subtle)]">
        <span>{meta.tag}</span>
        <span className="tabular-nums">{dimensionLabel || meta.scale}</span>
      </div>

      <div className="my-auto flex items-center justify-center py-4">
        <svg viewBox="0 0 360 260" className="h-auto w-full max-w-[300px]" fill="none">
          <line x1="22" y1="216" x2="338" y2="216" stroke={guide} strokeWidth="1" />

          {variant === "super-king" && (
            <g>
              <polygon
                points="28,100 332,100 318,76 42,76"
                fill={fillStrong}
                stroke={stroke}
                strokeWidth="1.5"
              />
              <rect x="40" y="100" width="280" height="106" fill={fillSoft} stroke={stroke} strokeWidth="1.5" />
              {[120, 140, 160, 180].map((y) => (
                <line key={y} x1="40" y1={y} x2="320" y2={y} stroke={stroke} strokeWidth="0.6" opacity="0.4" />
              ))}
              <rect x="134" y="128" width="92" height="78" fill="var(--blueprint-door)" stroke={stroke} strokeWidth="1.4" />
              <rect x="46" y="206" width="18" height="10" fill={stroke} />
              <rect x="296" y="206" width="18" height="10" fill={stroke} />
              <line x1="40" y1="236" x2="320" y2="236" stroke={guide} strokeWidth="1" />
              <text x="180" y="252" textAnchor="middle" fill="var(--drawing-text)" fontSize="11" fontFamily="DM Sans, sans-serif">
                150 cm
              </text>
            </g>
          )}

          {variant === "cucheta" && (
            <g>
              {/* Posts */}
              <rect x="78" y="48" width="14" height="168" fill={fillStrong} stroke={stroke} strokeWidth="1.4" />
              <rect x="268" y="48" width="14" height="168" fill={fillStrong} stroke={stroke} strokeWidth="1.4" />
              {/* Lower bed frame + cushion */}
              <rect x="92" y="166" width="176" height="20" fill={fillSoft} stroke={stroke} strokeWidth="1.4" />
              <rect x="98" y="150" width="164" height="16" rx="4" fill="var(--blueprint-door)" stroke={stroke} strokeWidth="1.3" />
              {/* Upper bed frame + cushion */}
              <rect x="92" y="92" width="176" height="20" fill={fillSoft} stroke={stroke} strokeWidth="1.4" />
              <rect x="98" y="76" width="164" height="16" rx="4" fill="var(--blueprint-door)" stroke={stroke} strokeWidth="1.3" />
              {/* Side guard rail */}
              <line x1="92" y1="68" x2="268" y2="68" stroke={stroke} strokeWidth="1.2" />
              {/* Small step ladder */}
              <line x1="232" y1="112" x2="232" y2="216" stroke={stroke} strokeWidth="1.1" />
              <line x1="256" y1="112" x2="256" y2="216" stroke={stroke} strokeWidth="1.1" />
              {[136, 160, 184].map((y) => (
                <line key={y} x1="232" y1={y} x2="256" y2={y} stroke={stroke} strokeWidth="1.1" />
              ))}
            </g>
          )}

          {variant === "camita" && (
            <g>
              {/* Backrest */}
              <rect x="64" y="112" width="232" height="58" fill={fillSoft} stroke={stroke} strokeWidth="1.5" />
              {[130, 148].map((y) => (
                <line key={y} x1="64" y1={y} x2="296" y2={y} stroke={stroke} strokeWidth="0.6" opacity="0.45" />
              ))}
              {/* Base box */}
              <rect x="52" y="168" width="256" height="32" fill={fillStrong} stroke={stroke} strokeWidth="1.5" />
              {/* Cushion inside */}
              <rect x="74" y="146" width="212" height="24" rx="5" fill="var(--blueprint-door)" stroke={stroke} strokeWidth="1.4" />
              {/* Raised feet */}
              <rect x="62" y="200" width="16" height="16" fill={stroke} />
              <rect x="282" y="200" width="16" height="16" fill={stroke} />
            </g>
          )}

          {variant === "antidesgarro" && (
            <g>
              {/* Soft heavy mattress cushion profile */}
              <path
                d="M54,158 C54,132 76,120 180,120 C284,120 306,132 306,158 L306,184 C306,198 292,208 180,208 C68,208 54,198 54,184 Z"
                fill={fillSoft}
                stroke={stroke}
                strokeWidth="1.6"
              />
              {/* Gusset perimeter seam */}
              <path
                d="M58,156 C86,168 274,168 302,156"
                stroke={stroke}
                strokeWidth="1.1"
                strokeDasharray="4 4"
              />
              {/* Quilted tack marks */}
              {[118, 180, 242].map((x) => (
                <circle key={x} cx={x} cy="142" r="2.2" fill={stroke} opacity="0.6" />
              ))}
              {/* Fabric weave hatching */}
              <path d="M100,184 L118,184 M170,188 L190,188 M242,184 L260,184" stroke={stroke} strokeWidth="0.9" opacity="0.45" />
            </g>
          )}

          {variant === "almohadon" && (
            <g>
              {/* Top-down rounded square cushion */}
              <rect
                x="104"
                y="54"
                width="152"
                height="148"
                rx="14"
                fill={fillSoft}
                stroke={stroke}
                strokeWidth="1.6"
              />
              {/* Inner piped stitching */}
              <rect
                x="116"
                y="66"
                width="128"
                height="124"
                rx="9"
                stroke={stroke}
                strokeWidth="0.9"
                strokeDasharray="4 4"
              />
              {/* Tie straps */}
              <path d="M108,74 C88,68 78,80 68,74" stroke={stroke} strokeWidth="1.2" />
              <path d="M252,74 C272,68 282,80 292,74" stroke={stroke} strokeWidth="1.2" />
              <circle cx="180" cy="128" r="3" fill={stroke} opacity="0.55" />
            </g>
          )}

          {variant === "mesa" && (
            <g>
              {/* Tabletop */}
              <rect x="46" y="102" width="268" height="16" fill={fillStrong} stroke={stroke} strokeWidth="1.6" />
              {/* Crossed folding X-legs */}
              <line x1="90" y1="118" x2="270" y2="216" stroke={stroke} strokeWidth="10" strokeLinecap="square" opacity="0.2" />
              <line x1="270" y1="118" x2="90" y2="216" stroke={stroke} strokeWidth="10" strokeLinecap="square" opacity="0.2" />
              <line x1="90" y1="118" x2="270" y2="216" stroke={stroke} strokeWidth="1.6" />
              <line x1="270" y1="118" x2="90" y2="216" stroke={stroke} strokeWidth="1.6" />
              {/* Center pivot pin */}
              <circle cx="180" cy="167" r="5" fill="var(--blueprint-door)" stroke={stroke} strokeWidth="1.5" />
              <line x1="46" y1="236" x2="314" y2="236" stroke={guide} strokeWidth="1" />
              <text x="180" y="252" textAnchor="middle" fill="var(--drawing-text)" fontSize="11" fontFamily="DM Sans, sans-serif">
                50×70 / 60×80 / 75×125 cm
              </text>
            </g>
          )}

          {variant === "banco" && (
            <g>
              {/* Square top */}
              <rect x="114" y="100" width="132" height="18" fill={fillStrong} stroke={stroke} strokeWidth="1.6" />
              {/* Legs */}
              <rect x="126" y="118" width="18" height="98" fill={fillSoft} stroke={stroke} strokeWidth="1.5" />
              <rect x="216" y="118" width="18" height="98" fill={fillSoft} stroke={stroke} strokeWidth="1.5" />
              {/* Apron & crossbar */}
              <rect x="144" y="118" width="72" height="14" fill={fillSoft} stroke={stroke} strokeWidth="1.3" />
              <rect x="144" y="178" width="72" height="10" fill={fillSoft} stroke={stroke} strokeWidth="1.3" />
              {/* Height measure */}
              <line x1="272" y1="100" x2="272" y2="216" stroke={guide} strokeWidth="1" />
              <line x1="266" y1="100" x2="278" y2="100" stroke={guide} strokeWidth="1" />
              <line x1="266" y1="216" x2="278" y2="216" stroke={guide} strokeWidth="1" />
              <text x="286" y="162" fill="var(--drawing-text)" fontSize="10.5" fontFamily="DM Sans, sans-serif">
                40 cm
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] text-[var(--ink-subtle)]">
        <span>{meta.footer}</span>
        <span>Lorenzo Mora</span>
      </div>
    </div>
  );
}
