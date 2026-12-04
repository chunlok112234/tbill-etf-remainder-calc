import type { DataMode, EtfDefinition, SortMode } from "@/types/etf";

export const ETFS: readonly EtfDefinition[] = [
  {
    ticker: "VBIL",
    name: "Vanguard 0-3 個月國庫券",
    term: "0–3 個月",
    isCashLike: true,
    lockedMultiplier: 76,
  },
  {
    ticker: "SHY",
    name: "iShares 1-3 年期美國國債",
    term: "1–3 年期",
    isCashLike: false,
    lockedMultiplier: 82,
  },
  {
    ticker: "SHV",
    name: "iShares 0-1 年期美國國債",
    term: "0–1 年期",
    isCashLike: true,
    lockedMultiplier: 111,
  },
  {
    ticker: "BIL",
    name: "SPDR 1-3 個月國庫券",
    term: "1–3 個月",
    isCashLike: true,
    lockedMultiplier: 92,
  },
  {
    ticker: "SGOV",
    name: "iShares 0-3 個月美國國債",
    term: "0–3 個月",
    isCashLike: true,
    lockedMultiplier: 101,
  },
] as const;

export const QUICK_AMOUNTS: readonly number[] = [
  1000, 5000, 10000, 25000, 50000,
] as const;

export const DEFAULT_AMOUNT = 10000;
export const DEFAULT_DATA_MODE: DataMode = "locked";
export const DEFAULT_SORT_MODE: SortMode = "remainder";

export const SHARE_FLOAT_TOLERANCE = 1e-9;
export const REMAINDER_EQUALITY_TOLERANCE = 1e-4;
export const ZERO_REMAINDER_DISPLAY_THRESHOLD = 0.005;
