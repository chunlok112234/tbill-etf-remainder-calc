import { EtfCalculatorTemplate } from "@/components/templates/EtfCalculatorTemplate";
import {
  DEFAULT_AMOUNT,
  DEFAULT_DATA_MODE,
  DEFAULT_SORT_MODE,
} from "@/constants/etfs";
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

export default async function HomePage({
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

  // Quotes are fetched from the browser (see EtfCalculatorTemplate) so a page
  // render never blocks on a third-party request to Yahoo Finance.
  const initialRealtimePrices: RealtimePrices = {};

  return (
    <EtfCalculatorTemplate
      initialAmountInput={initialAmountInput}
      initialDataMode={initialDataMode}
      initialSortMode={initialSortMode}
      initialRealtimePrices={initialRealtimePrices}
      initialUpdatedAt={null}
      initialRealtimeError={false}
    />
  );
}
