import type { ReactNode } from "react";

export type BadgeVariant =
  | "neutral"
  | "muted"
  | "sky"
  | "amber"
  | "emerald"
  | "solidEmerald"
  | "glass";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral:
    "bg-slate-100 text-slate-700 border border-slate-200/80",
  muted:
    "bg-slate-100 text-slate-400",
  sky:
    "bg-sky-50 text-sky-700 border border-sky-200/70",
  amber:
    "bg-amber-50 text-amber-700 border border-amber-200/70",
  emerald:
    "bg-emerald-100 text-emerald-700",
  solidEmerald:
    "bg-emerald-600 text-white shadow-xs",
  glass:
    "bg-white/20 backdrop-blur-sm text-white",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
