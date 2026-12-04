import type { ReactNode } from "react";

interface StatMetricBoxProps {
  label: string;
  value: ReactNode;
  variant?: "banner" | "card";
  valueClassName?: string;
}

export function StatMetricBox({
  label,
  value,
  variant = "card",
  valueClassName = "",
}: StatMetricBoxProps) {
  if (variant === "banner") {
    return (
      <div>
        <div className="text-[11px] uppercase tracking-wider text-emerald-100/80 font-medium">
          {label}
        </div>
        <div className={`text-xl sm:text-2xl font-extrabold ${valueClassName}`}>
          {value}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50/60 rounded-lg px-3 py-2">
      <span className="text-[11px] text-slate-400 block">{label}</span>
      <span className={`font-bold text-slate-900 text-base ${valueClassName}`}>
        {value}
      </span>
    </div>
  );
}
