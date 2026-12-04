export type DataMode = "locked" | "realtime";

export type SortMode = "remainder" | "default";

export type RealtimePrices = Partial<Record<string, number>>;

export interface EtfDefinition {
  ticker: string;
  name: string;
  term: string;
  isCashLike: boolean;
  lockedMultiplier: number;
}

export interface EtfCalculationResult extends EtfDefinition {
  originalIndex: number;
  divisor: number | null;
  shares: number;
  usedAmount: number;
  remainder: number;
  utilization: number;
  valid: boolean;
  rank: number | "-";
  isWinner: boolean;
}

export interface WinnerSummary {
  headline: string;
  subtext: string;
  remainderStat: string;
  utilizationStat: string;
}

export interface RealtimeQuotesPayload {
  prices: RealtimePrices;
  updatedAt: string;
  failedTickers: string[];
}
