import etfDefinitions from "@/data/etfs.json";
import type { DataMode, EtfDefinition, SortMode } from "@/types/etf";

export const ETFS: readonly EtfDefinition[] = Object.freeze(etfDefinitions);

export const QUICK_AMOUNTS: readonly number[] = [
  1000, 5000, 10000, 25000, 50000,
] as const;

export const DEFAULT_AMOUNT = 10000;
export const DEFAULT_DATA_MODE: DataMode = "locked";
export const DEFAULT_SORT_MODE: SortMode = "remainder";

export const SHARE_FLOAT_TOLERANCE = 1e-9;
export const REMAINDER_EQUALITY_TOLERANCE = 1e-4;
export const ZERO_REMAINDER_DISPLAY_THRESHOLD = 0.005;
