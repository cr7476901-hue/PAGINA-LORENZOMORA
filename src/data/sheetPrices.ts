import type { Product } from "./products";

export const PRICE_SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQoklUs0tBAmV4ZN51DiLbGY-V3wvD_NQbOgNQ0nWocYNHySESr22Q-aX0Ai2yElODdJ8SR9yxx5vql/pub?gid=1423915159&single=true&output=csv";

function normalizeLabel(value: string): string {
  return value
    .toLowerCase()
    .replace(/×/g, "x")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n") {
      row.push(cell);
      if (row.some((v) => v.trim().length > 0)) rows.push(row);
      row = [];
      cell = "";
    } else if (ch !== "\r") {
      cell += ch;
    }
  }

  row.push(cell);
  if (row.some((v) => v.trim().length > 0)) rows.push(row);
  return rows;
}

export function parseArsCell(raw: string | undefined): number | null {
  if (!raw) return null;
  const cleaned = raw.replace(/[^0-9.,]/g, "").trim();
  if (!cleaned) return null;

  let normalized = cleaned;
  const hasComma = cleaned.includes(",");
  const hasDot = cleaned.includes(".");

  if (hasComma && hasDot) {
    const lastComma = cleaned.lastIndexOf(",");
    const lastDot = cleaned.lastIndexOf(".");
    if (lastComma > lastDot) {
      // 10.000,50 -> 10000.50
      normalized = cleaned.replace(/\./g, "").replace(",", ".");
    } else {
      // 10,000.50 -> 10000.50
      normalized = cleaned.replace(/,/g, "");
    }
  } else if (hasComma) {
    const parts = cleaned.split(",");
    if (parts.length === 2 && parts[1].length <= 2) {
      normalized = `${parts[0]}.${parts[1]}`;
    } else {
      // "$ 10,000" -> 10000
      normalized = cleaned.replace(/,/g, "");
    }
  } else if (hasDot) {
    const parts = cleaned.split(".");
    if (parts.length > 2 || (parts.length === 2 && parts[1].length === 3)) {
      // "10.000" -> 10000
      normalized = cleaned.replace(/\./g, "");
    }
  }

  const value = Number(normalized);
  if (!Number.isFinite(value) || value < 0 || value > 100_000_000) {
    return null;
  }
  return Math.round(value);
}

interface SheetPriceRow {
  id: string;
  variant: string;
  price: number | null;
  paintPrice: number | null;
}

function parseSheetRows(csvText: string): SheetPriceRow[] {
  const rows = parseCsv(csvText);
  if (rows.length <= 1) return [];

  return rows.slice(1).flatMap((cols) => {
    const id = (cols[0] ?? "").trim();
    if (!id) return [];
    return [
      {
        id,
        variant: (cols[2] ?? "").trim(),
        price: parseArsCell(cols[3]),
        paintPrice: parseArsCell(cols[4]),
      },
    ];
  });
}

export function applySheetPrices(
  baseProducts: Product[],
  csvText: string
): Product[] {
  const sheetRows = parseSheetRows(csvText);
  if (sheetRows.length === 0) return baseProducts;

  const byId = new Map<string, SheetPriceRow[]>();
  for (const row of sheetRows) {
    const existing = byId.get(row.id) ?? [];
    existing.push(row);
    byId.set(row.id, existing);
  }

  return baseProducts.map((product) => {
    const rows = byId.get(product.id);
    if (!rows || rows.length === 0) return product;

    if (product.sizes && product.sizes.length > 0) {
      const nextSizes = product.sizes.map((size, idx) => {
        const targetLabel = normalizeLabel(size.label);
        const match =
          rows.find((r) => normalizeLabel(r.variant) === targetLabel) ??
          (idx === 0
            ? rows.find((r) =>
                normalizeLabel(r.variant).includes("precio unico") ||
                normalizeLabel(r.variant).includes("precio único")
              )
            : undefined);
        if (!match) return size;
        return {
          ...size,
          price: match.price !== null ? match.price : size.price,
          paintPrice:
            match.paintPrice !== null ? match.paintPrice : size.paintPrice,
        };
      });
      const priced = nextSizes
        .map((s) => s.price)
        .filter((p): p is number => p !== null);
      const minPrice = priced.length > 0 ? Math.min(...priced) : null;
      return {
        ...product,
        basePrice: minPrice,
        sizes: nextSizes,
      };
    }

    const singleRow = rows[0];
    return {
      ...product,
      basePrice: singleRow.price,
    };
  });
}

export async function fetchProductsWithLivePrices(
  baseProducts: Product[],
  signal?: AbortSignal
): Promise<Product[]> {
  const response = await fetch(PRICE_SHEET_CSV_URL, {
    method: "GET",
    cache: "no-store",
    signal,
  });
  if (!response.ok) {
    throw new Error(`Sheet fetch failed: ${response.status}`);
  }
  const csvText = await response.text();
  return applySheetPrices(baseProducts, csvText);
}
