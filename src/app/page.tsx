import { Suspense } from "react";
import { EtfCalculatorTemplate } from "@/components/templates/EtfCalculatorTemplate";
import {
  DEFAULT_AMOUNT,
  DEFAULT_DATA_MODE,
  DEFAULT_SORT_MODE,
} from "@/constants/etfs";
import { fetchAllEtfQuotes } from "@/lib/quotes";
import type { DataMode, RealtimePrices, SortMode } from "@/types/etf";

type SearchParamsRecord = Record<string, string | string[] | undefined>;

function readSingleParam(
  params: SearchParamsRecord,
  key: string,
): string | undefined {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
}

function parseDataMode(value: string | undefined): DataMode {
  return value === "realtime" ? "realtime" : DEFAULT_DATA_MODE;
}

function parseSortMode(value: string | undefined): SortMode {
  return value === "default" ? "default" : DEFAULT_SORT_MODE;
}

function parseAmountInput(value: string | undefined): string {
  if (value === undefined) return String(DEFAULT_AMOUNT);
  const trimmed = value.trim();
  if (trimmed === "") return "";
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return String(DEFAULT_AMOUNT);
  }
  return trimmed;
}

async function CalculatorServerContent({
  searchParams,
}: {
  searchParams: Promise<SearchParamsRecord>;
}) {
  const resolvedParams = await searchParams;

  const initialAmountInput = parseAmountInput(
    readSingleParam(resolvedParams, "amount"),
  );
  const initialDataMode = parseDataMode(
    readSingleParam(resolvedParams, "mode"),
  );
  const initialSortMode = parseSortMode(
    readSingleParam(resolvedParams, "sort"),
  );

  let initialRealtimePrices: RealtimePrices = {};
  let initialUpdatedAt: string | null = null;
  let initialRealtimeError = false;

  if (initialDataMode === "realtime") {
    try {
      const payload = await fetchAllEtfQuotes();
      initialRealtimePrices = payload.prices;
      initialUpdatedAt = payload.updatedAt;
      initialRealtimeError = payload.failedTickers.length > 0;
    } catch {
      initialRealtimeError = true;
    }
  }

  return (
    <EtfCalculatorTemplate
      initialAmountInput={initialAmountInput}
      initialDataMode={initialDataMode}
      initialSortMode={initialSortMode}
      initialRealtimePrices={initialRealtimePrices}
      initialUpdatedAt={initialUpdatedAt}
      initialRealtimeError={initialRealtimeError}
    />
  );
}

function CalculatorFallback() {
  return (
    <EtfCalculatorTemplate
      initialAmountInput={String(DEFAULT_AMOUNT)}
      initialDataMode={DEFAULT_DATA_MODE}
      initialSortMode={DEFAULT_SORT_MODE}
      initialRealtimePrices={{}}
      initialUpdatedAt={null}
      initialRealtimeError={false}
    />
  );
}

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<SearchParamsRecord>;
}) {
  return (
    <Suspense fallback={<CalculatorFallback />}>
      <CalculatorServerContent searchParams={searchParams} />
    </Suspense>
  );
}
