import { Button } from "@/components/atoms/Button";
import type { DataMode } from "@/types/etf";

interface ModeSwitcherProps {
  dataMode: DataMode;
  onChangeMode: (mode: DataMode) => void;
}

export function ModeSwitcher({ dataMode, onChangeMode }: ModeSwitcherProps) {
  return (
    <div
      className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200/70"
      role="tablist"
      aria-label="數據來源模式"
    >
      <Button
        role="tab"
        aria-selected={dataMode === "locked"}
        variant={dataMode === "locked" ? "tabActive" : "tabInactive"}
        className="px-2.5 py-2.5"
        onClick={() => onChangeMode("locked")}
      >
        <span aria-hidden="true">🔒</span>
        <span>鎖定倍數</span>
      </Button>
      <Button
        role="tab"
        aria-selected={dataMode === "realtime"}
        variant={dataMode === "realtime" ? "tabActiveSky" : "tabInactive"}
        className="px-2.5 py-2.5"
        onClick={() => onChangeMode("realtime")}
      >
        <span aria-hidden="true">🌐</span>
        <span>即時抓價</span>
      </Button>
    </div>
  );
}
