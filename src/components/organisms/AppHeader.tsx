import { Badge } from "@/components/atoms/Badge";
import { CalculatorIcon } from "@/components/atoms/Icon";
import type { DataMode } from "@/types/etf";

interface AppHeaderProps {
  dataMode: DataMode;
}

export function AppHeader({ dataMode }: AppHeaderProps) {
  const isLocked = dataMode === "locked";

  return (
    <header className="bg-white border-b border-slate-200/80 sticky top-0 z-20 backdrop-blur-md bg-white/90">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center shadow-sm">
            <CalculatorIcon />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              美債 ETF 整股餘數計算與比較器
            </h1>
            <p className="text-xs text-slate-500">
              懶人整股資金配置工具 · 自動找出剩餘零錢最少標的
            </p>
          </div>
        </div>

        <Badge
          variant={isLocked ? "neutral" : "sky"}
          className="gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg self-start sm:self-auto"
        >
          <span aria-hidden="true">{isLocked ? "🔒" : "🌐"}</span>
          <span>{isLocked ? "鎖定倍數" : "即時抓價"}</span>
        </Badge>
      </div>
    </header>
  );
}
