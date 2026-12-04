interface ProgressBarProps {
  percent: number;
  highlighted?: boolean;
  label?: string;
}

export function ProgressBar({
  percent,
  highlighted = false,
  label = "資金利用率",
}: ProgressBarProps) {
  const clamped = Number.isFinite(percent)
    ? Math.min(100, Math.max(0, percent))
    : 0;

  return (
    <div
      className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Number(clamped.toFixed(2))}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${
          highlighted ? "bg-emerald-500" : "bg-slate-400"
        }`}
        style={{ width: `${clamped.toFixed(2)}%` }}
      />
    </div>
  );
}
