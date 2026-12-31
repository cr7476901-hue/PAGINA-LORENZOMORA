export type ProductCategory = "cat-cuchas" | "cat-colchones" | "cat-mesas";
export type FinishOption = "natural" | "pintura";
export type DrawingVariant =
  | "super-king"
  | "cucheta"
  | "camita"
  | "antidesgarro"
  | "almohadon"
  | "mesa"
  | "banco";

export interface ProductSize {
  id: string;
  label: string;
  price: number | null;
  paintPrice?: number;
  dimensions?: string;
  naturalImage?: string;
  paintedImage?: string;
  breedReference?: string;
}

export interface ProductColor {
  name: string;
  hex: string;
  image: string;
  swatchImage?: string;
  sourceAsset?: string;
}

export interface Product {
  id: string;
  category: ProductCategory;
  categoryLabel: string;
  categoryShort: string;
  kicker: string;
  name: string;
  description: string;
  specs: string;
  featured: boolean;
  supportsPetName?: boolean;
  hasFinishToggle: boolean;
  basePrice: number | null;
  naturalImage?: string;
  naturalGallery?: string[];
  paintedImage?: string;
  paintedTransformClass?: string;
  paintedBackdropClass?: string;
  baseThumbLabel?: string;
  imageFit?: "cover" | "contain";
  sourceAssetRef?: string;
  sourcePaintedRef?: string;
  drawingVariant?: DrawingVariant;
  naturalAlt: string;
  paintedAlt?: string;
  sizes?: ProductSize[];
  colors?: ProductColor[];
}

export const CATEGORIES: Array<{
  id: "all" | ProductCategory;
  num?: string;
  label: string;
  fullTitle: string;
}> = [
  { id: "all", label: "Todas", fullTitle: "Catálogo completo" },
  {
    id: "cat-cuchas",
    num: "01",
    label: "Casitas de pino",
    fullTitle: "Casitas de machimbre de pino",
  },
  {
    id: "cat-colchones",
    num: "02",
    label: "Colchones y camitas",
    fullTitle: "Colchones y camitas",
  },
  {
    id: "cat-mesas",
    num: "03",
    label: "Mesas y bancos",
    fullTitle: "Mesas y bancos de camping",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "cucha-nordico",
    category: "cat-cuchas",
    categoryLabel: "Casitas de machimbre de pino",
    categoryShort: "Casitas de pino",
    kicker: "Pino machimbrado G1 · Patas en eucalipto",
    name: "Cucha estilo nórdico",
    description:
      "Machimbre de primera Calidad G1. Patas y estructura en eucalipto.",
    specs: "Pino machimbrado G1 · Patas en eucalipto · Pintura protectora opcional",
    featured: true,
    hasFinishToggle: true,
    basePrice: 49000,
    naturalImage: "/assets/aistudio/img_04_6a565398.jpg",
    paintedImage: "/assets/aistudio/img_05_e22db243.jpg",
    sourceAssetRef: "img/img_04.jpg",
    sourcePaintedRef: "img/img_05.jpg",
    naturalAlt:
      "Cucha estilo nórdico en pino natural - Casitas de machimbre de pino - Lorenzo Mora, Córdoba",
    paintedAlt:
      "Cucha estilo nórdico con pintura protectora - Casitas de machimbre de pino - Lorenzo Mora, Córdoba",
    sizes: [
      {
        id: "m",
        label: "Tamaño M",
        price: 49000,
        paintPrice: 10000,
        dimensions: "50 cm ancho × 70 cm largo × 70 cm alto",
        naturalImage: "/src/assets/images/nordico_m_natural_1798755771412.jpg",
        paintedImage: "/src/assets/images/nordico_m_pintura_1798755773549.jpg",
        breedReference: "Pug (~8 kg)",
      },
      {
        id: "xl",
        label: "Tamaño XL",
        price: 69000,
        paintPrice: 10000,
        dimensions: "60 cm ancho × 90 cm largo × 90 cm alto",
        naturalImage: "/src/assets/images/nordico_xl_natural_1798755771433.jpg",
        paintedImage: "/src/assets/images/nordico_xl_pintura_1798755774177.jpg",
        breedReference: "Beagle (~15 kg)",
      },
      {
        id: "xxl",
        label: "Tamaño XXL",
        price: 89000,
        paintPrice: 15000,
        dimensions: "70 cm ancho × 100 cm largo × 100 cm alto",
        naturalImage: "/src/assets/images/nordico_xxl_natural_1798755772162.jpg",
        paintedImage: "/src/assets/images/nordico_xxl_pintura_1798755773933.jpg",
        breedReference: "Ovejero Alemán (~32 kg)",
      },
    ],
  },
  {
    id: "cucha-tradicional",
    category: "cat-cuchas",
    categoryLabel: "Casitas de machimbre de pino",
    categoryShort: "Casitas de pino",
    kicker: "Pino machimbrado G1 · Cartel con nombre opcional",
    name: "Cucha estilo tradicional",
    description:
      "Machimbre de primera, Calidad G1, pintadas y con nombre. Varios tamaños.",
    specs: "Pino machimbrado G1 · Pintura y cartel con nombre opcionales",
    featured: true,
    supportsPetName: true,
    hasFinishToggle: true,
    basePrice: 49000,
    naturalImage: "/assets/aistudio/img_06_2b6bcf2f.jpg",
    paintedImage: "/assets/aistudio/Casita_de_perro_de_cedro_satinado_d56cff65.png",
    paintedTransformClass: "scale-[0.84] -translate-y-[2.5%]",
    paintedBackdropClass: "bg-[#f4f4f4]",
    sourceAssetRef: "img/img_06.jpg",
    naturalAlt:
      "Cucha estilo tradicional - Casitas de machimbre de pino - Lorenzo Mora, Córdoba",
    paintedAlt:
      "Cucha estilo tradicional con pintura protectora color cedro - Casitas de machimbre de pino - Lorenzo Mora, Córdoba",
    sizes: [
      {
        id: "m",
        label: "Tamaño M",
        price: 49000,
        paintPrice: 10000,
        naturalImage: "/src/assets/images/tradicional_m_natural_1798755994956.jpg",
        paintedImage: "/src/assets/images/tradicional_m_pintura_1798755998945.jpg",
        breedReference: "Pug (~8 kg)",
      },
      {
        id: "xl",
        label: "Tamaño XL",
        price: 69000,
        paintPrice: 10000,
        naturalImage: "/src/assets/images/tradicional_xl_natural_1798755994940.jpg",
        paintedImage: "/src/assets/images/tradicional_xl_pintura_1798755998871.jpg",
        breedReference: "Beagle (~15 kg)",
      },
      {
        id: "xxl",
        label: "Tamaño XXL",
        price: 89000,
        paintPrice: 15000,
        naturalImage: "/src/assets/images/tradicional_xxl_natural_1798755994943.jpg",
        paintedImage: "/src/assets/images/tradicional_xxl_pintura_1798755998966.jpg",
        breedReference: "Ovejero Alemán (~32 kg)",
      },
    ],
  },
  {
    id: "cucha-super-king",
    category: "cat-cuchas",
    categoryLabel: "Casitas de machimbre de pino",
    categoryShort: "Casitas de pino",
    kicker: "75 × 150 cm · Calidad G1 exportación",
    name: "Cucha super king",
    description:
      "Machimbre crudo Calidad G1 exportación. Medidas: 75 de ancho × 150.",
    specs: "Medidas 75 × 150 cm · Machimbre crudo Calidad G1 exportación",
    featured: false,
    hasFinishToggle: false,
    basePrice: 145000,
    naturalImage: "/assets/aistudio/img_07_552260b3.jpg",
    sourceAssetRef: "img/img_07.jpg",
    drawingVariant: "super-king",
    naturalAlt:
      "Cucha super king - Casitas de machimbre de pino - Lorenzo Mora, Córdoba",
  },
  {
    id: "cucha-gatos",
    category: "cat-cuchas",
    categoryLabel: "Casitas de machimbre de pino",
    categoryShort: "Casitas de pino",
    kicker: "Doble nivel · Entradas con silueta de gato",
    name: "Cucha para gatos",
    description:
      "Casita de dos niveles en machimbre de pino natural con entradas en forma de gato, repisa divisoria, techo inclinado y patas elevadas.",
    specs: "Pino machimbrado G1 · Doble nivel · Pintura protectora y nombre opcionales",
    featured: false,
    supportsPetName: true,
    hasFinishToggle: true,
    basePrice: null,
    imageFit: "contain",
    naturalImage:
      "/assets/aistudio/Casa_de_Madera_para_Gatos_de_Dos_Niveles_8c4e0feb.png",
    naturalGallery: [
      "/assets/aistudio/Casa_de_Madera_para_Gatos_de_Dos_Niveles_8c4e0feb.png",
      "/assets/aistudio/Casa_de_Madera_para_Gatos_con_Dos_Entradas_f4468230.png",
      "/assets/aistudio/Casa_de_Gatos_de_Pino_con_Dos_Atigrados_27f52af8.png",
    ],
    paintedImage:
      "/assets/aistudio/Casita_de_madera_para_gatos_en_cedro_c_lido_1328be7b.png",
    paintedTransformClass: "scale-[0.96]",
    naturalAlt:
      "Cucha para gatos de dos niveles en pino natural - Lorenzo Mora, Córdoba",
    paintedAlt:
      "Cucha para gatos de dos niveles con pintura color cedro - Lorenzo Mora, Córdoba",
  },
  {
    id: "cama-cucheta",
    category: "cat-colchones",
    categoryLabel: "Colchones y camitas",
    categoryShort: "Colchones y camitas",
    kicker: "Estructura desmontable · Incluye colchones",
    name: "Cama Cucheta p/perros y/o gatos con colchón",
    description:
      "Camita cucheta con colchones, ideal para espacios reducidos. Se puede desarmar.",
    specs: "Estructura desmontable · Incluye colchones",
    featured: false,
    hasFinishToggle: false,
    basePrice: 29990,
    naturalImage: "/assets/aistudio/img_08_d223bac4.jpg",
    sourceAssetRef: "img/img_08.jpg",
    drawingVariant: "cucheta",
    naturalAlt:
      "Cama Cucheta p/perros y/o gatos con colchón - Colchones y camitas - Lorenzo Mora, Córdoba",
  },
  {
    id: "camita-colchon",
    category: "cat-colchones",
    categoryLabel: "Colchones y camitas",
    categoryShort: "Colchones y camitas",
    kicker: "Pino machimbrado G1 · Colchón incluido",
    name: "Camita con colchón",
    description:
      "Fabricada en machimbre de pino G1 (de primera) más colchón antidesgarro.",
    specs: "Pino machimbrado G1 · Colchón antidesgarro incluido",
    featured: false,
    hasFinishToggle: false,
    basePrice: 29990,
    naturalImage: "/assets/aistudio/img_09_a9e9fa82.jpg",
    sourceAssetRef: "img/img_09.jpg",
    drawingVariant: "camita",
    naturalAlt:
      "Camita con colchón - Colchones y camitas - Lorenzo Mora, Córdoba",
  },
  {
    id: "colchon-antidesgarro",
    category: "cat-colchones",
    categoryLabel: "Colchones y camitas",
    categoryShort: "Colchones y camitas",
    kicker: "Tela antidesgarro · 3 medidas",
    name: "Colchón Antidesgarro",
    description:
      "Relleno con copos de goma espuma. Tejido de alta resistencia.",
    specs: "Tela antidesgarro · Copos de goma espuma · 3 medidas",
    featured: false,
    hasFinishToggle: false,
    basePrice: 18000,
    baseThumbLabel: "Orig.",
    naturalImage: "/assets/aistudio/img_10_19ba711a.jpg",
    sourceAssetRef: "img/img_10.jpg",
    drawingVariant: "antidesgarro",
    naturalAlt:
      "Colchón Antidesgarro - Colchones y camitas - Lorenzo Mora, Córdoba",
    sizes: [
      {
        id: "m",
        label: "Tamaño M",
        price: 18000,
        dimensions: "50 × 70 cm",
        naturalImage: "/src/assets/images/colchon_m_50x70_1798756142536.jpg",
        breedReference: "Pug (~8 kg)",
      },
      {
        id: "xl",
        label: "Tamaño XL",
        price: null,
        dimensions: "60 × 80 cm",
        naturalImage: "/src/assets/images/colchon_xl_60x80_1798756142601.jpg",
        breedReference: "Beagle (~15 kg)",
      },
      {
        id: "xxl",
        label: "Tamaño XXL",
        price: null,
        dimensions: "70 × 100 cm",
        naturalImage: "/src/assets/images/colchon_xxl_70x100_1798756142345.jpg",
        breedReference: "Ovejero Alemán (~32 kg)",
      },
    ],
  },
  {
    id: "colchon-desmontable",
    category: "cat-colchones",
    categoryLabel: "Colchones y camitas",
    categoryShort: "Colchones y camitas",
    kicker: "Funda con cierre rápido · 4 colores",
    name: "Colchón Desmontable",
    description:
      "Colchones desmontables con funda de cierre rápido y fácil lavado. Confeccionados en tela resistente para uso diario.",
    specs: "Funda con cierre rápido · 4 colores disponibles · Precio según medida",
    featured: false,
    hasFinishToggle: false,
    basePrice: null,
    naturalImage: "/assets/aistudio/img_11_86a9fbba.jpg",
    sourceAssetRef: "img/img_11.jpg",
    naturalAlt:
      "Colchón Desmontable - Colchones y camitas - Lorenzo Mora, Córdoba",
    colors: [
      {
        name: "Piedra",
        hex: "#b7b1a5",
        image: "/assets/aistudio/img_12_66da5c62.jpg",
        swatchImage: "/assets/aistudio/img_13_5b5adda6.jpg",
        sourceAsset: "img/img_12.jpg",
      },
      {
        name: "Uva",
        hex: "#6e4e65",
        image: "/assets/aistudio/img_14_0fed7b5c.jpg",
        swatchImage: "/assets/aistudio/img_15_643d59f2.jpg",
        sourceAsset: "img/img_14.jpg",
      },
      {
        name: "Mango",
        hex: "#d59635",
        image: "/assets/aistudio/img_16_1a996ce6.jpg",
        swatchImage: "/assets/aistudio/img_17_d8deb94d.jpg",
        sourceAsset: "img/img_16.jpg",
      },
      {
        name: "Negro",
        hex: "#282724",
        image: "/assets/aistudio/img_18_144dc604.jpg",
        swatchImage: "/assets/aistudio/img_19_14b8b87c.jpg",
        sourceAsset: "img/img_18.jpg",
      },
    ],
  },
  {
    id: "almohadones",
    category: "cat-colchones",
    categoryLabel: "Colchones y camitas",
    categoryShort: "Colchones y camitas",
    kicker: "Tela antidesgarro · Interior y exterior",
    name: "Almohadones",
    description:
      "Para sillas, tela antidesgarro, para interior o exterior. Varias medidas.",
    specs: "Tela antidesgarro · Apto interior y exterior",
    featured: false,
    hasFinishToggle: false,
    basePrice: 9990,
    naturalImage: "/assets/aistudio/img_20_4baa40ae.jpg",
    sourceAssetRef: "img/img_20.jpg",
    drawingVariant: "almohadon",
    naturalAlt:
      "Almohadones - Colchones y camitas - Lorenzo Mora, Córdoba",
  },
  {
    id: "mesas",
    category: "cat-mesas",
    categoryLabel: "Mesas y bancos de camping",
    categoryShort: "Mesas y bancos",
    kicker: "Pino natural G1 plegable · 3 medidas",
    name: "Mesas",
    description:
      "Mesas plegables de pino natural G1 de primera calidad. Varios tamaños.",
    specs: "Pino natural G1 plegable · 3 medidas disponibles",
    featured: false,
    hasFinishToggle: false,
    basePrice: 15999,
    naturalImage: "/assets/aistudio/img_21_96fed079.jpg",
    sourceAssetRef: "img/img_21.jpg",
    drawingVariant: "mesa",
    naturalAlt:
      "Mesas - Mesas y bancos de camping - Lorenzo Mora, Córdoba",
    sizes: [
      { id: "50x70", label: "50×70 cm", price: 15999 },
      { id: "60x80", label: "60×80 cm", price: 19999 },
      { id: "superking", label: "SuperKing 75×125 cm", price: 31999 },
    ],
  },
  {
    id: "bancos",
    category: "cat-mesas",
    categoryLabel: "Mesas y bancos de camping",
    categoryShort: "Mesas y bancos",
    kicker: "30 × 30 cm · 40 cm de altura",
    name: "Bancos",
    description:
      "Banquetas 30×30, 40 cm de altura. Pino Natural G1 de primera calidad.",
    specs: "30 × 30 cm · 40 cm de altura · Pino natural G1",
    featured: false,
    hasFinishToggle: false,
    basePrice: 19990,
    naturalImage: "/assets/aistudio/img_22_b9008a64.jpg",
    sourceAssetRef: "img/img_22.jpg",
    drawingVariant: "banco",
    naturalAlt:
      "Bancos - Mesas y bancos de camping - Lorenzo Mora, Córdoba",
  },
];

export function getLowestPrice(product: Product): number | null {
  if (product.sizes && product.sizes.length > 0) {
    const priced = product.sizes
      .map((s) => s.price)
      .filter((p): p is number => p !== null);
    return priced.length > 0 ? Math.min(...priced) : null;
  }
  return product.basePrice;
}

export interface SizeGuideRow {
  id: string;
  petType: string;
  weightRange: string;
  examples: string;
  casitaRecommendation: string;
  casitaDimensions: string;
  camitaRecommendation: string;
  camitaDetail: string;
  scaleGroup: "m" | "xl" | "xxl" | "sk";
}

export const SIZE_GUIDE_ROWS: SizeGuideRow[] = [
  {
    id: "gatos",
    petType: "Gatos y cachorros",
    weightRange: "Hasta 6 kg",
    examples: "Gato doméstico, Chihuahua, Yorkshire, cachorros",
    casitaRecommendation: "Nórdico o Tradicional — Tamaño M",
    casitaDimensions: "Nórdico M: 50 × 70 × 70 cm",
    camitaRecommendation: "Cama Cucheta / Camita con colchón",
    camitaDetail: "Ideal para espacios chicos · Tela antidesgarro",
    scaleGroup: "m",
  },
  {
    id: "chicos",
    petType: "Perros chicos",
    weightRange: "6 a 12 kg",
    examples: "Caniche, Salchicha, Pug, Jack Russell, Maltés",
    casitaRecommendation: "Nórdico o Tradicional — Tamaño M",
    casitaDimensions: "Nórdico M: 50 × 70 × 70 cm",
    camitaRecommendation: "Camita con colchón / Colchón Antidesgarro",
    camitaDetail: "Cama Cucheta si comparten dos mascotas chicas",
    scaleGroup: "m",
  },
  {
    id: "medianos",
    petType: "Perros medianos",
    weightRange: "12 a 24 kg",
    examples: "Beagle, Bulldog Francés, Cocker, Border Collie",
    casitaRecommendation: "Nórdico o Tradicional — Tamaño XL",
    casitaDimensions: "Nórdico XL: 60 × 90 × 90 cm",
    camitaRecommendation: "Colchón Antidesgarro / Colchón Desmontable",
    camitaDetail: "Consultar medida del Desmontable según largo del perro",
    scaleGroup: "xl",
  },
  {
    id: "grandes",
    petType: "Perros grandes",
    weightRange: "24 a 38 kg",
    examples: "Labrador, Golden Retriever, Boxer, Ovejero Alemán",
    casitaRecommendation: "Nórdico o Tradicional — Tamaño XXL",
    casitaDimensions: "Nórdico XXL: 70 × 100 × 100 cm",
    camitaRecommendation: "Colchón Desmontable / Colchón Antidesgarro",
    camitaDetail: "Recomendado Desmontable por funda con cierre rápido",
    scaleGroup: "xxl",
  },
  {
    id: "gigantes",
    petType: "Razas gigantes o dos perros",
    weightRange: "Más de 38 kg",
    examples: "San Bernardo, Gran Danés, Mastín, Dogo o dos medianos",
    casitaRecommendation: "Cucha super king",
    casitaDimensions: "75 cm ancho × 150 cm largo",
    camitaRecommendation: "Colchón Desmontable (medida grande)",
    camitaDetail: "Cotización por tamaño personalizado vía WhatsApp",
    scaleGroup: "sk",
  },
];
