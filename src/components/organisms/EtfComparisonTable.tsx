import { Badge } from "@/components/atoms/Badge";
import { Card } from "@/components/atoms/Card";
import {
  formatInteger,
  formatPercent,
  formatUSD,
} from "@/lib/formatters";
import type { DataMode, EtfCalculationResult } from "@/types/etf";

interface EtfComparisonTableProps {
  items: EtfCalculationResult[];
  amount: number;
  dataMode: DataMode;
}

export function EtfComparisonTable({
  items,
  amount,
  dataMode,
}: EtfComparisonTableProps) {
  const basisHeader =
    dataMode === "locked" ? "鎖定基數 (🔒)" : "即時市價 (🌐)";

  return (
    <Card className="overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          完整數據總覽表
        </span>
        <span className="text-xs text-slate-400">金額單位：USD ($)</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 bg-slate-50/40">
              <th className="py-3 px-4">排名</th>
              <th className="py-3 px-4">ETF 代號</th>
              <th className="py-3 px-4">債券年期</th>
              <th className="py-3 px-4 text-right">{basisHeader}</th>
              <th className="py-3 px-4 text-right">可買整股</th>
              <th className="py-3 px-4 text-right">總動用金額</th>
              <th className="py-3 px-4 text-right">剩餘餘數</th>
              <th className="py-3 px-4 text-right">資金利用率</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {items.map((item) => {
              const divisorCell =
                dataMode === "locked"
                  ? `🔒 $${item.lockedMultiplier}`
                  : item.valid && item.divisor !== null
                    ? `🌐 $${item.divisor.toFixed(2)}`
                    : "--";

              return (
                <tr
                  key={item.ticker}
                  className={
                    item.isWinner
                      ? "bg-emerald-50/60 font-medium"
                      : "hover:bg-slate-50/80 transition"
                  }
                >
                  <td className="py-3 px-4 whitespace-nowrap">
                    {item.valid && amount > 0 && item.isWinner ? (
                      <Badge
                        variant="emerald"
                        className="text-xs font-bold px-2 py-0.5 rounded-md"
                      >
                        🏆 #1
                      </Badge>
                    ) : (
                      <span className="text-xs font-semibold text-slate-500">
                        #{item.valid && amount > 0 ? item.rank : "-"}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="font-extrabold text-slate-900">
                      {item.ticker}
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-xs text-slate-500">
                    {item.term}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-right font-mono text-slate-600">
                    {divisorCell}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-right font-bold text-slate-900">
                    {item.valid ? `${formatInteger(item.shares)} 股` : "--"}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-right text-slate-700">
                    {item.valid ? formatUSD(item.usedAmount) : "--"}
                  </td>
                  <td
                    className={`py-3 px-4 whitespace-nowrap text-right font-extrabold ${
                      item.isWinner ? "text-emerald-700" : "text-slate-900"
                    }`}
                  >
                    {item.valid ? formatUSD(item.remainder) : "--"}
                  </td>
                  <td
                    className={`py-3 px-4 whitespace-nowrap text-right text-xs font-semibold ${
                      item.isWinner ? "text-emerald-700" : "text-slate-600"
                    }`}
                  >
                    {item.valid ? formatPercent(item.utilization) : "--"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
