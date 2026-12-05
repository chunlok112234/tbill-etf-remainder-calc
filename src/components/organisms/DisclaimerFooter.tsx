export function DisclaimerFooter() {
  return (
    <footer className="text-xs text-slate-500 bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div className="space-y-1">
        <p className="font-semibold text-slate-700">💡 投資小提醒</p>
        <p>
          <span className="font-semibold text-slate-700">
            VBIL、TBIL、SGOV、BIL、SHV
          </span>{" "}
          均為 1 年期以內超短債 ETF（近似現金）；其中 SHV 為 0–1
          年期，其餘四隻為 0–3 個月期，若純粹作現金停泊可優先比較剩餘零錢最少的標的。
        </p>
      </div>
    </footer>
  );
}
