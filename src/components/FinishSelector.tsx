import type { FinishOption } from "../data/products";

interface FinishSelectorProps {
  value: FinishOption;
  onChange: (value: FinishOption) => void;
  name: string;
  compact?: boolean;
}

export function FinishSelector({
  value,
  onChange,
  name,
  compact = false,
}: FinishSelectorProps) {
  const options: Array<{ id: FinishOption; label: string; swatchClass: string }> = [
    { id: "natural", label: "Natural", swatchClass: "swatch-natural" },
    { id: "pintura", label: "Con pintura", swatchClass: "swatch-painted" },
  ];

  return (
    <div
      role="radiogroup"
      aria-label={`Terminación para ${name}`}
      className="inline-flex items-center gap-1 rounded-full border border-[var(--surface-chip-border)] bg-[var(--surface-pill)] p-1 backdrop-blur-md"
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={(e) => {
              e.stopPropagation();
              onChange(opt.id);
            }}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              compact ? "px-2.5 py-1 text-[12px]" : "min-h-[38px] px-3.5 py-1.5 text-[13px]"
            } ${
              active
                ? "bg-[var(--surface-pill-active)] font-medium text-[var(--ink)] shadow-sm"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`${opt.swatchClass} ${
                compact ? "h-3 w-3" : "h-3.5 w-3.5"
              } shrink-0 rounded-full border border-[var(--swatch-ring)]`}
            />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
