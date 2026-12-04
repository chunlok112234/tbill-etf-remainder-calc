import { Badge } from "@/components/atoms/Badge";
import { StarIcon } from "@/components/atoms/Icon";
import { StatMetricBox } from "@/components/molecules/StatMetricBox";
import type { WinnerSummary } from "@/types/etf";

interface BestConclusionBannerProps {
  summary: WinnerSummary;
}

export function BestConclusionBanner({ summary }: BestConclusionBannerProps) {
  return (
    <section
      aria-label="最佳比較結論"
      className="rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 text-white shadow-md p-5 sm:p-6 relative overflow-hidden"
    >
      <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10 pointer-events-none" />
      <div className="absolute right-20 -bottom-12 w-28 h-28 rounded-full bg-white/5 pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1.5">
          <Badge
            variant="glass"
            className="gap-1.5 text-xs font-bold px-3 py-1 rounded-full"
          >
            <StarIcon className="w-3.5 h-3.5 text-amber-300" />
            <span>最佳選擇 · 最少餘數推薦</span>
          </Badge>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            {summary.headline}
          </h2>
          <p className="text-sm text-emerald-50/95">{summary.subtext}</p>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 bg-black/15 backdrop-blur-sm rounded-xl p-3.5 sm:px-5 border border-white/15 shrink-0">
          <StatMetricBox
            variant="banner"
            label="最少剩餘零錢"
            value={summary.remainderStat}
            valueClassName="text-amber-300"
          />
          <div className="w-px h-9 bg-white/20" />
          <StatMetricBox
            variant="banner"
            label="最高資金利用率"
            value={summary.utilizationStat}
            valueClassName="text-white"
          />
        </div>
      </div>
    </section>
  );
}
