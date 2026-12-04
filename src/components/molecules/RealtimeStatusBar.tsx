import { Button } from "@/components/atoms/Button";
import { RefreshIcon, SpinnerIcon } from "@/components/atoms/Icon";

interface RealtimeStatusBarProps {
  isFetching: boolean;
  hasError: boolean;
  lastUpdatedTime: string | null;
  onRefresh: () => void;
}

export function RealtimeStatusBar({
  isFetching,
  hasError,
  lastUpdatedTime,
  onRefresh,
}: RealtimeStatusBarProps) {
  const toneClasses = isFetching
    ? "bg-sky-50/80 border-sky-200 text-sky-900"
    : hasError
      ? "bg-rose-50 border-rose-200 text-rose-800"
      : "bg-emerald-50/80 border-emerald-200 text-emerald-900";

  const statusMessage = isFetching
    ? "正在從外部市場抓取 5 隻 ETF 最新股價..."
    : hasError
      ? "無法連線至外部報價源，請檢查網絡或切換回鎖定模式"
      : lastUpdatedTime
        ? `已更新即時股價（${lastUpdatedTime}）`
        : "已更新即時股價";

  return (
    <div
      className={`mt-3 rounded-xl border px-3 py-2.5 text-xs flex items-center justify-between gap-2 ${toneClasses}`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2 min-w-0">
        {isFetching && <SpinnerIcon className="h-4 w-4 text-sky-600 shrink-0" />}
        <span className="truncate font-medium">{statusMessage}</span>
      </div>
      <Button
        variant="refresh"
        onClick={onRefresh}
        disabled={isFetching}
      >
        <RefreshIcon />
        <span>重新抓取</span>
      </Button>
    </div>
  );
}
