export function DisclaimerFooter() {
  return (
    <footer className="text-xs text-slate-500 bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div className="space-y-1">
        <p className="font-semibold text-slate-700">💡 投資小提醒</p>
        <p>
          <span className="font-semibold text-slate-700">
            VBIL、SGOV、BIL、SHV
          </span>{" "}
          均為 1 年期以內超短債 ETF（近似現金）；
          <span className="font-semibold text-amber-700">SHY</span> 為 1–3
          年期國債，價格會隨利率預期微幅波動，若純粹作現金停泊可優先比較其餘四隻。
        </p>
      </div>
      <div className="text-slate-400 shrink-0">嚴格鎖定 / 即時行情雙模式</div>
    </footer>
  );
}
