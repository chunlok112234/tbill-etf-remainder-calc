import {
  DIVISOR_MODE_META,
  formatDivisorDisplay,
} from "@/lib/formatters";
import type { DataMode, EtfDefinition } from "@/types/etf";

interface ReadonlyDivisorBadgeProps {
  etf: EtfDefinition;
  dataMode: DataMode;
  livePrice?: number;
  isFetchingRealtime: boolean;
  realtimeFetchError: boolean;
}

export function ReadonlyDivisorBadge({
  etf,
  dataMode,
  livePrice,
  isFetchingRealtime,
  realtimeFetchError,
}: ReadonlyDivisorBadgeProps) {
  const isLocked = dataMode === "locked";
  const hasPrice = typeof livePrice === "number" && livePrice > 0;
  const { icon, fullLabel } = DIVISOR_MODE_META[dataMode];

  const value = isLocked
    ? formatDivisorDisplay(etf.lockedMultiplier, dataMode, { icon: false })
    : isFetchingRealtime
      ? "..."
      : formatDivisorDisplay(livePrice ?? null, dataMode, {
          icon: false,
          empty: "N/A",
        });

  const containerTone = isLocked
    ? "border-slate-200/90 bg-slate-50/80"
    : realtimeFetchError && !hasPrice
      ? "border-rose-200 bg-rose-50/40"
      : "border-sky-200/80 bg-sky-50/40";
  const chipTone = isLocked ? "border-slate-200" : "border-sky-200";
  const valueTone = isLocked
    ? "text-slate-900"
    : hasPrice
      ? "text-sky-800"
      : "text-slate-400";

  return (
    <div
      className={`flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-0 rounded-xl border px-2.5 sm:px-3 py-2.5 select-none ${containerTone}`}
    >
      <div className="flex flex-col">
        <span className="text-xs font-extrabold text-slate-800 tracking-wide">
          {etf.ticker}
        </span>
        <span className="text-[10px] text-slate-400">{fullLabel}</span>
      </div>
      <div
        className={`inline-flex max-w-full items-center gap-1 bg-white border ${chipTone} px-2 sm:px-2.5 py-1 rounded-lg shadow-2xs`}
      >
        <span className="text-xs" aria-hidden="true">
          {icon}
        </span>
        <span
          className={`text-[13px] sm:text-sm font-extrabold font-mono whitespace-nowrap ${valueTone}`}
        >
          {value}
        </span>
      </div>
    </div>
  );
}
