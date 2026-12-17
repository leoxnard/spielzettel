import { NumericKeypad } from "~/components/ui/NumericKeypad";
import { cx } from "~/lib/cx";

interface MiniStepperProps {
  /** null = not yet entered (shows "–"); the first "+" commits an explicit 0. */
  value: number | null;
  onChange: (value: number) => void;
  min: number;
  max: number;
  label: string;
  /** Narrower field, for editors that put two steppers side by side. */
  compact?: boolean;
}

/** Compact stepper for per-player round entries. */
export function MiniStepper({ value, onChange, min, max, label, compact }: MiniStepperProps) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const buttonClass =
    "flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-base transition-colors hover:bg-field disabled:opacity-40 disabled:pointer-events-none";

  const atMax = value !== null && value >= max;
  const atMin = value === null || value <= min;

  const step = (delta: 1 | -1) => {
    if (delta === 1 && atMax) return;
    if (delta === -1 && atMin) return;
    // From empty, the first "+" commits an explicit 0 (e.g. a nil bid).
    onChange(value === null ? clamp(0) : clamp(value + delta));
  };

  return (
    <div className={cx("flex items-center", compact ? "gap-1" : "gap-1.5")}>
      <button
        type="button"
        className={buttonClass}
        onClick={() => step(-1)}
        disabled={atMin}
        aria-label={`${label} −1`}
      >
        −
      </button>
      <NumericKeypad
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        label={label}
        placeholder="–"
        className={cx(
          compact ? "w-12!" : "w-20",
          "h-9 rounded-lg border border-border bg-field text-center font-display text-lg font-semibold placeholder:text-muted/60 focus:border-primary focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
        )}
      />
      <button
        type="button"
        className={buttonClass}
        onClick={() => step(1)}
        disabled={atMax}
        aria-label={`${label} +1`}
      >
        +
      </button>
    </div>
  );
}