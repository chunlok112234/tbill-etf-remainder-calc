import {
  ETFS,
  REMAINDER_EQUALITY_TOLERANCE,
  SHARE_FLOAT_TOLERANCE,
  ZERO_REMAINDER_DISPLAY_THRESHOLD,
} from "@/constants/etfs";
import {
  formatDivisor,
  formatInteger,
  formatPercent,
  formatUSD,
} from "@/lib/formatters";
import type {
  DataMode,
  EtfCalculationResult,
  EtfDefinition,
  RealtimePrices,
  SortMode,
  WinnerSummary,
} from "@/types/etf";

/**
 * Parse raw user input or URL parameter into a safe non-negative amount.
 */
export function sanitizeAmount(rawValue: string | number | undefined): number {
  if (typeof rawValue === "number") {
    return Number.isFinite(rawValue) && rawValue > 0 ? rawValue : 0;
  }
  if (typeof rawValue === "string") {
    const parsed = parseFloat(rawValue);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }
  return 0;
}

/**
 * Check whether realtime quotes are incomplete or currently unavailable.
 */
export function isRealtimeDataUnavailable(
  etfs: readonly EtfDefinition[],
  dataMode: DataMode,
  realtimePrices: RealtimePrices,
  isFetchingRealtime: boolean,
  realtimeFetchError: boolean,
): boolean {
  if (dataMode !== "realtime") return false;
  if (isFetchingRealtime || realtimeFetchError) return true;
  return etfs.some((etf) => {
    const price = realtimePrices[etf.ticker];
    return !(typeof price === "number" && Number.isFinite(price) && price > 0);
  });
}

/**
 * Compute whole-share allocation, used amount, remainder, and capital utilization
 * for a single ETF under the given data mode.
 */
export function calculateSingleEtf(
  etf: EtfDefinition,
  originalIndex: number,
  amount: number,
  dataMode: DataMode,
  realtimePrices: RealtimePrices,
  isFetchingRealtime: boolean,
): Omit<EtfCalculationResult, "rank" | "isWinner"> {
  const divisor =
    dataMode === "locked" ? etf.lockedMultiplier : realtimePrices[etf.ticker];
  const hasValidDivisor =
    typeof divisor === "number" && Number.isFinite(divisor) && divisor > 0;

  if (!hasValidDivisor || (dataMode === "realtime" && isFetchingRealtime)) {
    return {
      ...etf,
      originalIndex,
      divisor: null,
      shares: 0,
      usedAmount: 0,
      remainder: 0,
      utilization: 0,
      valid: false,
    };
  }

  const shares =
    amount > 0 ? Math.floor((amount + SHARE_FLOAT_TOLERANCE) / divisor) : 0;
  const usedAmount = Number((shares * divisor).toFixed(4));
  const remainder = Number(Math.max(0, amount - usedAmount).toFixed(4));
  const utilization = amount > 0 ? (usedAmount / amount) * 100 : 0;

  return {
    ...etf,
    originalIndex,
    divisor,
    shares,
    usedAmount,
    remainder,
    utilization,
    valid: true,
  };
}

/**
 * Rank all ETFs by smallest remainder (ties share rank and winner status)
 * and return the list ordered according to sortMode.
 */
export function computeAndRankEtfs(params: {
  etfs: readonly EtfDefinition[];
  amount: number;
  dataMode: DataMode;
  sortMode: SortMode;
  realtimePrices: RealtimePrices;
  isFetchingRealtime: boolean;
  realtimeFetchError: boolean;
}): {
  displayList: EtfCalculationResult[];
  winners: EtfCalculationResult[];
  realtimeUnavailable: boolean;
} {
  const {
    etfs,
    amount,
    dataMode,
    sortMode,
    realtimePrices,
    isFetchingRealtime,
    realtimeFetchError,
  } = params;

  const realtimeUnavailable = isRealtimeDataUnavailable(
    etfs,
    dataMode,
    realtimePrices,
    isFetchingRealtime,
    realtimeFetchError,
  );

  const computed = etfs.map((etf, index) =>
    calculateSingleEtf(
      etf,
      index,
      amount,
      dataMode,
      realtimePrices,
      isFetchingRealtime,
    ),
  );

  if (realtimeUnavailable) {
    const unavailableList: EtfCalculationResult[] = computed.map((item) => ({
      ...item,
      rank: "-",
      isWinner: false,
    }));
    return {
      displayList: unavailableList,
      winners: [],
      realtimeUnavailable: true,
    };
  }

  const sortedByRemainder = [...computed].sort((a, b) => {
    if (Math.abs(a.remainder - b.remainder) > REMAINDER_EQUALITY_TOLERANCE) {
      return a.remainder - b.remainder;
    }
    return a.originalIndex - b.originalIndex;
  });

  const minRemainder = sortedByRemainder[0]?.remainder ?? 0;
  const rankMap = new Map<string, { rank: number; isWinner: boolean }>();
  let currentRank = 1;

  sortedByRemainder.forEach((item, idx) => {
    if (
      idx > 0 &&
      Math.abs(item.remainder - sortedByRemainder[idx - 1].remainder) >
        REMAINDER_EQUALITY_TOLERANCE
    ) {
      currentRank = idx + 1;
    }
    rankMap.set(item.ticker, {
      rank: currentRank,
      isWinner:
        amount > 0 &&
        Math.abs(item.remainder - minRemainder) <= REMAINDER_EQUALITY_TOLERANCE,
    });
  });

  const enriched: EtfCalculationResult[] = computed.map((item) => {
    const meta = rankMap.get(item.ticker) ?? { rank: 1, isWinner: false };
    return {
      ...item,
      rank: meta.rank,
      isWinner: meta.isWinner,
    };
  });

  const winners = enriched.filter((item) => item.isWinner);

  const displayList =
    sortMode === "remainder"
      ? [...enriched].sort((a, b) => {
          if (
            Math.abs(a.remainder - b.remainder) > REMAINDER_EQUALITY_TOLERANCE
          ) {
            return a.remainder - b.remainder;
          }
          return a.originalIndex - b.originalIndex;
        })
      : enriched;

  return {
    displayList,
    winners,
    realtimeUnavailable: false,
  };
}

/**
 * Generate the headline, explanation, and stat readouts for the winner banner.
 */
export function buildWinnerSummary(params: {
  winners: EtfCalculationResult[];
  amount: number;
  dataMode: DataMode;
  realtimeUnavailable: boolean;
  isFetchingRealtime: boolean;
}): WinnerSummary {
  const { winners, amount, dataMode, realtimeUnavailable, isFetchingRealtime } =
    params;

  if (realtimeUnavailable) {
    if (isFetchingRealtime) {
      return {
        headline: "正在抓取即時報價，請稍候...",
        subtext: `正在向外部公開市場資料源請求 ${ETFS.map((etf) => etf.ticker).join("、")} 最新股價。`,
        remainderStat: "--",
        utilizationStat: "--",
      };
    }
    return {
      headline: "無法連線至外部報價源，請檢查網絡或切換回鎖定模式",
      subtext:
        "點擊右上方的「重新抓取」再試一次，或點擊「🔒 鎖定倍數」立即使用預設基數計算。",
      remainderStat: "--",
      utilizationStat: "--",
    };
  }

  if (amount <= 0 || winners.length === 0) {
    return {
      headline: "請輸入大於 $0 的美金金額開始計算",
      subtext:
        "輸入金額後，系統會即時比較五隻 ETF 的整股數量與最少剩餘零錢。",
      remainderStat: "$0.00",
      utilizationStat: "0.00%",
    };
  }

  const winnerTickers = winners.map((w) => w.ticker).join("、");
  const firstWinner = winners[0];
  const isZeroRemainder =
    firstWinner.remainder < ZERO_REMAINDER_DISPLAY_THRESHOLD;
  const unitLabel = dataMode === "locked" ? "鎖定基數" : "即時市價";
  const formattedPrice = formatDivisor(firstWinner.divisor, dataMode);

  if (winners.length === 1) {
    return {
      headline: isZeroRemainder
        ? `完美整除！推薦買入：${winnerTickers}（零餘數）`
        : `推薦買入：${winnerTickers}（餘數僅 ${formatUSD(firstWinner.remainder)}）`,
      subtext: `投入 ${formatUSD(amount)} 可買入 ${formatInteger(firstWinner.shares)} 股 ${firstWinner.ticker}（${unitLabel} ${formattedPrice}），總動用 ${formatUSD(firstWinner.usedAmount)}，資金利用率達 ${formatPercent(firstWinner.utilization)}。`,
      remainderStat: formatUSD(firstWinner.remainder),
      utilizationStat: formatPercent(firstWinner.utilization),
    };
  }

  const details = winners
    .map((w) => `${w.ticker} 買 ${formatInteger(w.shares)} 股`)
    .join("；");

  return {
    headline: `並列最少餘數：${winnerTickers}（各剩 ${formatUSD(firstWinner.remainder)}）`,
    subtext: `投入 ${formatUSD(amount)} 時，這 ${winners.length} 隻 ETF 剩餘零錢最少（${details}），資金利用率同為 ${formatPercent(firstWinner.utilization)}。`,
    remainderStat: formatUSD(firstWinner.remainder),
    utilizationStat: formatPercent(firstWinner.utilization),
  };
}
