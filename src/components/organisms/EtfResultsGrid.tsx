import { EtfResultCard } from "@/components/organisms/EtfResultCard";
import type { DataMode, EtfCalculationResult } from "@/types/etf";

interface EtfResultsGridProps {
  items: EtfCalculationResult[];
  amount: number;
  dataMode: DataMode;
  isFetchingRealtime: boolean;
}

export function EtfResultsGrid({
  items,
  amount,
  dataMode,
  isFetchingRealtime,
}: EtfResultsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <EtfResultCard
          key={item.ticker}
          item={item}
          amount={amount}
          dataMode={dataMode}
          isFetchingRealtime={isFetchingRealtime}
        />
      ))}
    </div>
  );
}
