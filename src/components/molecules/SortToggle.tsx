import { Button } from "@/components/atoms/Button";
import type { SortMode } from "@/types/etf";

interface SortToggleProps {
  sortMode: SortMode;
  onChangeSort: (mode: SortMode) => void;
}

export function SortToggle({ sortMode, onChangeSort }: SortToggleProps) {
  return (
    <div className="inline-flex rounded-xl bg-slate-200/70 p-1 self-start sm:self-auto">
      <Button
        variant={sortMode === "remainder" ? "tabActive" : "tabInactive"}
        className="px-3 py-1.5"
        onClick={() => onChangeSort("remainder")}
      >
        按餘數由少到多排序
      </Button>
      <Button
        variant={sortMode === "default" ? "tabActive" : "tabInactive"}
        className="px-3 py-1.5"
        onClick={() => onChangeSort("default")}
      >
        按預設順序
      </Button>
    </div>
  );
}
