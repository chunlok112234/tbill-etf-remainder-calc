"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SortToggle } from "@/components/molecules/SortToggle";
import { AmountInputCard } from "@/components/organisms/AmountInputCard";
import { AppHeader } from "@/components/organisms/AppHeader";
import { BestConclusionBanner } from "@/components/organisms/BestConclusionBanner";
import { DataSourceCard } from "@/components/organisms/DataSourceCard";
import { DisclaimerFooter } from "@/components/organisms/DisclaimerFooter";
import { EtfComparisonTable } from "@/components/organisms/EtfComparisonTable";
import { EtfResultsGrid } from "@/components/organisms/EtfResultsGrid";
import { ETFS } from "@/constants/etfs";
import {
  buildWinnerSummary,
  computeAndRankEtfs,
  sanitizeAmount,
} from "@/lib/calculator";
import type {
  DataMode,
  RealtimePrices,
  RealtimeQuotesPayload,
  SortMode,
} from "@/types/etf";

export interface EtfCalculatorTemplateProps {
  initialAmountInput: string;
  initialDataMode: DataMode;
  initialSortMode: SortMode;
  initialRealtimePrices: RealtimePrices;
  initialUpdatedAt: string | null;
  initialRealtimeError: boolean;
}

export function EtfCalculatorTemplate({
  initialAmountInput,
  initialDataMode,
  initialSortMode,
  initialRealtimePrices,
  initialUpdatedAt,
  initialRealtimeError,
}: EtfCalculatorTemplateProps) {
  const [rawAmountInput, setRawAmountInput] = useState(initialAmountInput);
  const [dataMode, setDataMode] = useState<DataMode>(initialDataMode);
  const [sortMode, setSortMode] = useState<SortMode>(initialSortMode);
  const [realtimePrices, setRealtimePrices] = useState<RealtimePrices>(
    initialRealtimePrices,
  );
  const [lastUpdatedTime, setLastUpdatedTime] = useState<string | null>(
    initialUpdatedAt,
  );
  const [isFetchingRealtime, setIsFetchingRealtime] = useState(false);
  const [realtimeFetchError, setRealtimeFetchError] = useState(
    initialRealtimeError,
  );

  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const hasRequestedInitialQuotes = useRef(false);

  const parsedAmount = useMemo(
    () => sanitizeAmount(rawAmountInput),
    [rawAmountInput],
  );

  // Sync URL query params so reload or link-sharing restores SSR state
  useEffect(() => {
    const params = new URLSearchParams();
    if (rawAmountInput.trim() !== "") {
      params.set("amount", rawAmountInput.trim());
    }
    params.set("mode", dataMode);
    params.set("sort", sortMode);
    const nextUrl = `?${params.toString()}`;
    window.history.replaceState(null, "", nextUrl);
  }, [rawAmountInput, dataMode, sortMode]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const fetchQuotesFromApi = useCallback(async () => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsFetchingRealtime(true);
    setRealtimeFetchError(false);

    try {
      const response = await fetch("/api/quotes", {
        cache: "no-store",
        signal: controller.signal,
      });
      const payload = (await response.json()) as RealtimeQuotesPayload;

      if (!response.ok || payload.failedTickers.length > 0) {
        setRealtimePrices((prev) => ({ ...prev, ...payload.prices }));
        setRealtimeFetchError(true);
        return;
      }

      setRealtimePrices(payload.prices);
      setLastUpdatedTime(payload.updatedAt);
      setRealtimeFetchError(false);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      setRealtimeFetchError(true);
    } finally {
      if (abortControllerRef.current === controller) {
        setIsFetchingRealtime(false);
      }
    }
  }, []);

  // Quotes are fetched client-side on first load when realtime mode is active,
  // so the server render never waits on an upstream quote API.
  useEffect(() => {
    if (hasRequestedInitialQuotes.current) return;
    hasRequestedInitialQuotes.current = true;
    if (dataMode !== "realtime") return;

    const timer = window.setTimeout(() => {
      void fetchQuotesFromApi();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [dataMode, fetchQuotesFromApi]);

  const handleChangeMode = useCallback(
    (nextMode: DataMode) => {
      if (nextMode === dataMode) return;
      setDataMode(nextMode);

      if (nextMode === "realtime") {
        const missingAnyPrice = ETFS.some((etf) => {
          const val = realtimePrices[etf.ticker];
          return !(typeof val === "number" && val > 0);
        });
        if (missingAnyPrice || realtimeFetchError) {
          void fetchQuotesFromApi();
        }
      }
    },
    [dataMode, fetchQuotesFromApi, realtimeFetchError, realtimePrices],
  );

  const handleClearAmount = useCallback(() => {
    setRawAmountInput("");
    inputRef.current?.focus();
  }, []);

  const handleSelectQuickAmount = useCallback((amount: number) => {
    setRawAmountInput(String(amount));
  }, []);

  const { displayList, winners, realtimeUnavailable } = useMemo(
    () =>
      computeAndRankEtfs({
        etfs: ETFS,
        amount: parsedAmount,
        dataMode,
        sortMode,
        realtimePrices,
        isFetchingRealtime,
        realtimeFetchError,
      }),
    [
      parsedAmount,
      dataMode,
      sortMode,
      realtimePrices,
      isFetchingRealtime,
      realtimeFetchError,
    ],
  );

  const summary = useMemo(
    () =>
      buildWinnerSummary({
        winners,
        amount: parsedAmount,
        dataMode,
        realtimeUnavailable,
        isFetchingRealtime,
      }),
    [
      winners,
      parsedAmount,
      dataMode,
      realtimeUnavailable,
      isFetchingRealtime,
    ],
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-emerald-100 selection:text-emerald-900">
      <AppHeader dataMode={dataMode} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <AmountInputCard
            rawAmountInput={rawAmountInput}
            parsedAmount={parsedAmount}
            dataMode={dataMode}
            inputRef={inputRef}
            onAmountChange={setRawAmountInput}
            onClearAmount={handleClearAmount}
            onSelectQuickAmount={handleSelectQuickAmount}
          />

          <DataSourceCard
            dataMode={dataMode}
            realtimePrices={realtimePrices}
            isFetchingRealtime={isFetchingRealtime}
            realtimeFetchError={realtimeFetchError}
            lastUpdatedTime={lastUpdatedTime}
            onChangeMode={handleChangeMode}
            onRefreshRealtime={fetchQuotesFromApi}
          />
        </section>

        <BestConclusionBanner summary={summary} />

        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                五隻 ETF 餘數與股數詳細對比
              </h3>
              <p className="text-xs text-slate-500">
                預設按「餘數由少到多」自動排名，方便直接挑選最貼近整倍數的標的
              </p>
            </div>

            <SortToggle sortMode={sortMode} onChangeSort={setSortMode} />
          </div>

          <EtfResultsGrid
            items={displayList}
            amount={parsedAmount}
            dataMode={dataMode}
            isFetchingRealtime={isFetchingRealtime}
          />

          <EtfComparisonTable
            items={displayList}
            amount={parsedAmount}
            dataMode={dataMode}
          />
        </section>

        <DisclaimerFooter />
      </main>
    </div>
  );
}
