import { Card } from "@/components/atoms/Card";
import { ModeSwitcher } from "@/components/molecules/ModeSwitcher";
import { ReadonlyDivisorBadge } from "@/components/molecules/ReadonlyDivisorBadge";
import { RealtimeStatusBar } from "@/components/molecules/RealtimeStatusBar";
import { ETFS } from "@/constants/etfs";
import type { DataMode, RealtimePrices } from "@/types/etf";

interface DataSourceCardProps {
  dataMode: DataMode;
  realtimePrices: RealtimePrices;
  isFetchingRealtime: boolean;
  realtimeFetchError: boolean;
  lastUpdatedTime: string | null;
  onChangeMode: (mode: DataMode) => void;
  onRefreshRealtime: () => void;
}

export function DataSourceCard({
  dataMode,
  realtimePrices,
  isFetchingRealtime,
  realtimeFetchError,
  lastUpdatedTime,
  onChangeMode,
  onRefreshRealtime,
}: DataSourceCardProps) {
  return (
    <Card className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-semibold text-slate-800">數據來源</h2>
        </div>

        <ModeSwitcher dataMode={dataMode} onChangeMode={onChangeMode} />

        {dataMode === "realtime" && (
          <RealtimeStatusBar
            isFetching={isFetchingRealtime}
            hasError={realtimeFetchError}
            lastUpdatedTime={lastUpdatedTime}
            onRefresh={onRefreshRealtime}
          />
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5 mt-3">
          {ETFS.map((etf) => (
            <ReadonlyDivisorBadge
              key={etf.ticker}
              etf={etf}
              dataMode={dataMode}
              livePrice={realtimePrices[etf.ticker]}
              isFetchingRealtime={isFetchingRealtime}
              realtimeFetchError={realtimeFetchError}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}
