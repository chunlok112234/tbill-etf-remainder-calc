import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant =
  | "ghost"
  | "quick"
  | "quickActive"
  | "tabActive"
  | "tabActiveSky"
  | "tabInactive"
  | "refresh"
  | "clear";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  ghost:
    "text-xs text-slate-400 hover:text-slate-600 transition px-2 py-1 rounded-md hover:bg-slate-100 cursor-pointer",
  quick:
    "px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 active:scale-95 transition cursor-pointer",
  quickActive:
    "px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-700 shadow-xs active:scale-95 transition cursor-pointer",
  tabActive:
    "flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg bg-white text-slate-900 shadow-sm transition cursor-pointer",
  tabActiveSky:
    "flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg bg-white text-sky-700 shadow-sm transition cursor-pointer",
  tabInactive:
    "flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg text-slate-600 hover:text-slate-900 transition cursor-pointer",
  refresh:
    "shrink-0 inline-flex items-center gap-1 font-bold text-sky-700 bg-white hover:bg-sky-100 border border-sky-200 px-2.5 py-1 rounded-lg transition active:scale-95 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed",
  clear:
    "text-xs text-red-500 hover:text-red-700 transition px-2 py-1 rounded-md hover:bg-red-50 cursor-pointer",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

export function Button({
  children,
  variant = "ghost",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${BUTTON_VARIANTS[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
