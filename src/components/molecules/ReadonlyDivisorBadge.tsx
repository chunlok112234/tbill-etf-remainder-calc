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
  if (dataMode === "locked") {
    return (
      <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-0 rounded-xl border border-slate-200/90 bg-slate-50/80 px-2.5 sm:px-3 py-2.5 select-none">
        <div className="flex flex-col">
          <span className="text-xs font-extrabold text-slate-800 tracking-wide">
            {etf.ticker}
          </span>
          <span className="text-[10px] text-slate-400">鎖定倍數</span>
        </div>
        <div className="inline-flex max-w-full items-center gap-1 bg-white border border-slate-200 px-2 sm:px-2.5 py-1 rounded-lg shadow-2xs">
          <span className="text-xs" aria-hidden="true">
            🔒
          </span>
          <span className="text-[13px] sm:text-sm font-extrabold font-mono whitespace-nowrap text-slate-900">
            ${etf.lockedMultiplier}
          </span>
        </div>
      </div>
    );
  }

  const hasPrice = typeof livePrice === "number" && livePrice > 0;
  const containerTone =
    realtimeFetchError && !hasPrice
      ? "border-rose-200 bg-rose-50/40"
      : "border-sky-200/80 bg-sky-50/40";

  const priceDisplay = isFetchingRealtime
    ? "..."
    : hasPrice
      ? `$${livePrice.toFixed(2)}`
      : "N/A";

  return (
    <div
      className={`flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-0 rounded-xl border px-2.5 sm:px-3 py-2.5 select-none ${containerTone}`}
    >
      <div className="flex flex-col">
        <span className="text-xs font-extrabold text-slate-800 tracking-wide">
          {etf.ticker}
        </span>
        <span className="text-[10px] text-slate-400">即時市價</span>
      </div>
      <div className="inline-flex max-w-full items-center gap-1 bg-white border border-sky-200 px-2 sm:px-2.5 py-1 rounded-lg shadow-2xs">
        <span className="text-xs" aria-hidden="true">
          🌐
        </span>
        <span
          className={`text-[13px] sm:text-sm font-extrabold font-mono whitespace-nowrap ${
            hasPrice ? "text-sky-800" : "text-slate-400"
          }`}
        >
          {priceDisplay}
        </span>
      </div>
    </div>
  );
}
