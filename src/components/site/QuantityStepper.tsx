import { Minus, Plus } from "lucide-react";

import { MAX_QUANTITY } from "@/lib/order";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  label,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  label: string;
}) {
  const btn =
    "flex size-9 items-center justify-center rounded-full bg-foreground/5 text-foreground transition-colors hover:bg-primary disabled:opacity-40 disabled:hover:bg-foreground/5";
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border p-1" role="group" aria-label={label}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Diminuir quantidade">
        <Minus className="size-4" />
      </button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= MAX_QUANTITY} aria-label="Aumentar quantidade">
        <Plus className="size-4" />
      </button>
    </div>
  );
}
