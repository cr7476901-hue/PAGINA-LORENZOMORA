export const BRAND = {
  name: "Lorenzo Mora",
  siteUrl: "https://lorenzomora.com.ar",
  location: "Córdoba, Argentina",
  regionNote: "Taller directo en Córdoba · Retiro o envío a coordinar",
  instagramHandle: "@Lorenzomora1",
  instagramUrl: "https://instagram.com/Lorenzomora1",
  whatsappNumber: "5493512628898",
  whatsappDisplay: "351 262-8898",
  transferAlias: "Lorenzomora",
  transferHolder: "Carlos Alberto Ramos",
  logoUrl: "/assets/aistudio/img_02_3c299a1c.png",
  heroImage: "/assets/aistudio/img_23_b140af6e.jpg",
  heroImagePainted: "/assets/aistudio/img_24_62297128.jpg",
  heroAlt:
    "Cucha estilo nórdico en pino natural en el jardín - Lorenzo Mora, Córdoba",
  heroAltPainted:
    "Cucha estilo nórdico con pintura protectora en el jardín - Lorenzo Mora, Córdoba",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatArs(value: number): string {
  return `$ ${value.toLocaleString("es-AR")}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
