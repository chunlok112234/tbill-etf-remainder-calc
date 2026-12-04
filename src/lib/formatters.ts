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
 * Format the divisor (locked integer multiplier or live market price).
 */
export function formatDivisor(val: number | null, mode: DataMode): string {
  if (val === null || !Number.isFinite(val) || val <= 0) return "--";
  if (mode === "locked") {
    return `$${val}`;
  }
  return `$${val.toFixed(2)}`;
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
