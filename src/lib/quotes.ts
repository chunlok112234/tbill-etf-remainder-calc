import { ETFS } from "@/constants/etfs";
import { formatTimeZh } from "@/lib/formatters";
import type { RealtimePrices, RealtimeQuotesPayload } from "@/types/etf";

const QUOTE_TIMEOUT_MS = 4000;

interface YahooChartResponse {
  chart?: {
    result?: Array<{
      meta?: {
        regularMarketPrice?: unknown;
        previousClose?: unknown;
      };
    }>;
  };
}

/**
 * Fetch a single ticker price directly on the server from Yahoo Finance chart endpoints.
 * Falls back from query1 to query2 if needed.
 */
export async function fetchSingleTickerPrice(ticker: string): Promise<number> {
  const endpoints = [
    `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?interval=1d&range=1d`,
    `https://query2.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?interval=1d&range=1d`,
  ];

  let lastError: unknown = null;

  for (const endpoint of endpoints) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), QUOTE_TIMEOUT_MS);

    try {
      const res = await fetch(endpoint, {
        cache: "no-store",
        signal: controller.signal,
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; TBillEtfCalculator/1.0)",
          Accept: "application/json",
        },
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${ticker}`);
      }

      const data = (await res.json()) as YahooChartResponse;
      const meta = data?.chart?.result?.[0]?.meta;
      const rawPrice = meta?.regularMarketPrice ?? meta?.previousClose;

      if (
        typeof rawPrice === "number" &&
        Number.isFinite(rawPrice) &&
        rawPrice > 0
      ) {
        return Number(rawPrice.toFixed(2));
      }

      throw new Error(`Invalid price payload for ${ticker}`);
    } catch (error) {
      lastError = error;
    } finally {
      clearTimeout(timer);
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error(`無法取得 ${ticker} 報價`);
}

/**
 * Fetch live prices for all configured ETFs in parallel.
 */
export async function fetchAllEtfQuotes(): Promise<RealtimeQuotesPayload> {
  const results = await Promise.allSettled(
    ETFS.map(async (etf) => {
      const price = await fetchSingleTickerPrice(etf.ticker);
      return { ticker: etf.ticker, price };
    }),
  );

  const prices: RealtimePrices = {};
  const failedTickers: string[] = [];

  results.forEach((result, index) => {
    const ticker = ETFS[index].ticker;
    if (result.status === "fulfilled") {
      prices[ticker] = result.value.price;
    } else {
      failedTickers.push(ticker);
    }
  });

  return {
    prices,
    updatedAt: formatTimeZh(new Date()),
    failedTickers,
  };
}
