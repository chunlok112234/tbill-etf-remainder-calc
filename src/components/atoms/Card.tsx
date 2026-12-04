import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  highlighted?: boolean;
  className?: string;
}

export function Card({
  children,
  highlighted = false,
  className = "",
}: CardProps) {
  const borderStyles = highlighted
    ? "border-emerald-500 ring-2 ring-emerald-500/20 shadow-md"
    : "border-slate-200/90 shadow-sm";

  return (
    <div
      className={`rounded-2xl border bg-white ${borderStyles} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
