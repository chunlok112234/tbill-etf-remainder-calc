import type { DataMode } from "@/types/etf";

/**
 * Format a numeric value as USD currency with thousand separators and 2 decimals.
 */
export function formatUSD(num: number): string {
  if (!Number.isFinite(num)) return "$0.00";
  return (
    "$" +
    num.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

/**
 * Format an integer count with thousand separators.
 */
export function formatInteger(num: number): string {
  if (!Number.isFinite(num)) return "0";
  return num.toLocaleString("en-US");
}

/**
 * Display metadata for each data mode's divisor.
 */
export const DIVISOR_MODE_META: Record<
  DataMode,
  { icon: string; label: string; fullLabel: string }
> = {
  locked: { icon: "🔒", label: "鎖定", fullLabel: "鎖定倍數" },
  realtime: { icon: "🌐", label: "市價", fullLabel: "即時市價" },
};

/**
 * Format the divisor (locked integer multiplier or live market price).
 */
export function formatDivisor(val: number | null, mode: DataMode): string {
  if (val === null || !Number.isFinite(val) || val <= 0) return "--";
  if (mode === "locked") {
    return `$${val}`;
  }
  return `$${val.toFixed(2)}`;
}

interface DivisorDisplayOptions {
  /** Prefix the 🔒/🌐 icon. Defaults to true. */
  icon?: boolean;
  /** Prefix the 鎖定/市價 label after the icon. Defaults to false. */
  label?: boolean;
  /** Fallback text when there is no valid divisor. Defaults to "--". */
  empty?: string;
  /** Keep the icon/label prefix when falling back to `empty`. Defaults to true. */
  prefixOnEmpty?: boolean;
}

/**
 * Build the divisor display text, e.g. "🔒 鎖定 $5" or "🌐 市價 $123.45".
 */
export function formatDivisorDisplay(
  val: number | null,
  mode: DataMode,
  {
    icon = true,
    label = false,
    empty = "--",
    prefixOnEmpty = true,
  }: DivisorDisplayOptions = {},
): string {
  const display = formatDivisor(val, mode);
  const hasValidDivisor = display !== "--";
  if (!hasValidDivisor && !prefixOnEmpty) return empty;

  const meta = DIVISOR_MODE_META[mode];
  return [
    icon && meta.icon,
    label && meta.label,
    hasValidDivisor ? display : empty,
  ]
    .filter(Boolean)
    .join(" ");
}

/**
 * Format percentage to 2 decimal places.
 */
export function formatPercent(num: number): string {
  if (!Number.isFinite(num)) return "0.00%";
  return `${num.toFixed(2)}%`;
}

/**
 * Format a Date as HH:mm:ss in Traditional Chinese locale.
 */
export function formatTimeZh(date: Date = new Date()): string {
  return date.toLocaleTimeString("zh-Hant", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "Asia/Taipei",
  });
}
