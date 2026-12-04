import { Badge } from "@/components/atoms/Badge";
import { Card } from "@/components/atoms/Card";
import { ProgressBar } from "@/components/atoms/ProgressBar";
import { StatMetricBox } from "@/components/molecules/StatMetricBox";
import {
  formatInteger,
  formatPercent,
  formatUSD,
} from "@/lib/formatters";
import type { DataMode, EtfCalculationResult } from "@/types/etf";

interface EtfResultCardProps {
  item: EtfCalculationResult;
  amount: number;
  dataMode: DataMode;
  isFetchingRealtime: boolean;
}

export function EtfResultCard({
  item,
  amount,
  dataMode,
  isFetchingRealtime,
}: EtfResultCardProps) {
  const renderRankBadge = () => {
    if (!item.valid) {
      return (
        <Badge
          variant="muted"
          className="text-xs font-medium px-2.5 py-1 rounded-full"
        >
          {isFetchingRealtime ? "抓取中..." : "無報價"}
        </Badge>
      );
    }
    if (amount > 0 && item.isWinner) {
      return (
        <Badge
          variant="solidEmerald"
          className="text-xs font-bold px-2.5 py-1 rounded-full"
        >
          🏆 #1 餘數最少
        </Badge>
      );
    }
    if (amount > 0) {
      return (
        <Badge
          variant="neutral"
          className="text-xs font-semibold px-2.5 py-1 rounded-full border-0 text-slate-600"
        >
          第 {item.rank} 名
        </Badge>
      );
    }
    return (
      <Badge
        variant="muted"
        className="text-xs font-medium px-2.5 py-1 rounded-full"
      >
        待計算
      </Badge>
    );
  };

  const divisorText =
    dataMode === "locked"
      ? `🔒 鎖定 $${item.lockedMultiplier}`
      : `🌐 市價 ${item.valid && item.divisor !== null ? `$${item.divisor.toFixed(2)}` : "--"}`;

  return (
    <Card
      highlighted={item.isWinner}
      className={`p-5 transition relative flex flex-col justify-between ${
        item.isWinner ? "" : "hover:border-slate-300"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold text-slate-900 tracking-tight">
                {item.ticker}
              </span>
              <Badge
                variant={item.isCashLike ? "sky" : "amber"}
                className="text-[11px] font-semibold px-2 py-0.5 rounded-md"
              >
                {item.term}
              </Badge>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{item.name}</p>
          </div>
          {renderRankBadge()}
        </div>

        <div
          className={`rounded-xl p-3.5 mb-3.5 ${
            item.isWinner
              ? "bg-emerald-50/90 border border-emerald-200/80"
              : "bg-slate-50 border border-slate-100"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-xs font-semibold ${
                item.isWinner ? "text-emerald-800" : "text-slate-500"
              }`}
            >
              剩餘金額（餘數）
            </span>
            <Badge
              variant={dataMode === "locked" ? "neutral" : "sky"}
              className="text-xs font-bold bg-white px-2 py-0.5 rounded-md"
            >
              {divisorText}
            </Badge>
          </div>
          <div
            className={`text-2xl font-extrabold mt-1 ${
              item.isWinner ? "text-emerald-700" : "text-slate-800"
            }`}
          >
            {item.valid ? formatUSD(item.remainder) : "--"}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm mb-3">
          <StatMetricBox
            label="可買股數"
            value={
              <>
                {item.valid ? formatInteger(item.shares) : "--"}{" "}
                <span className="text-xs font-normal text-slate-500">股</span>
              </>
            }
          />
          <StatMetricBox
            label="動用金額"
            value={item.valid ? formatUSD(item.usedAmount) : "--"}
          />
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-slate-500 font-medium">資金利用率</span>
          <span
            className={`font-bold ${
              item.isWinner ? "text-emerald-700" : "text-slate-700"
            }`}
          >
            {item.valid ? formatPercent(item.utilization) : "--"}
          </span>
        </div>
        <ProgressBar
          percent={item.valid ? item.utilization : 0}
          highlighted={item.isWinner}
          label={`${item.ticker} 資金利用率`}
        />
      </div>
    </Card>
  );
}
