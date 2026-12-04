import type { RefObject } from "react";

interface CurrencyInputProps {
  id: string;
  value: string;
  onChange: (nextValue: string) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
  placeholder?: string;
}

export function CurrencyInput({
  id,
  value,
  onChange,
  inputRef,
  placeholder = "請輸入美金金額，例如 10000",
}: CurrencyInputProps) {
  return (
    <div className="relative mt-1">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
        <span className="text-slate-400 text-2xl font-semibold">$</span>
      </div>
      <input
        ref={inputRef}
        type="number"
        id={id}
        inputMode="decimal"
        min="0"
        step="any"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="block w-full rounded-xl border border-slate-300 bg-slate-50/60 pl-10 pr-16 py-3.5 text-2xl sm:text-3xl font-bold text-slate-900 placeholder:text-slate-300 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition"
      />
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
        <span className="text-xs font-semibold tracking-wider text-slate-400 bg-slate-200/70 px-2 py-1 rounded-md">
          USD
        </span>
      </div>
    </div>
  );
}
