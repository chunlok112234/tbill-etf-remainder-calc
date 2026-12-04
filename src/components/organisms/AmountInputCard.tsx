import type { RefObject } from "react";
import { Button } from "@/components/atoms/Button";
import { Card } from "@/components/atoms/Card";
import { CurrencyInput } from "@/components/atoms/CurrencyInput";
import { InfoIcon } from "@/components/atoms/Icon";
import { QuickAmountButtons } from "@/components/molecules/QuickAmountButtons";
import { QUICK_AMOUNTS } from "@/constants/etfs";
import type { DataMode } from "@/types/etf";

interface AmountInputCardProps {
  rawAmountInput: string;
  parsedAmount: number;
  dataMode: DataMode;
  inputRef: RefObject<HTMLInputElement | null>;
  onAmountChange: (value: string) => void;
  onClearAmount: () => void;
  onSelectQuickAmount: (amount: number) => void;
}

export function AmountInputCard({
  rawAmountInput,
  parsedAmount,
  dataMode,
  inputRef,
  onAmountChange,
  onClearAmount,
  onSelectQuickAmount,
}: AmountInputCardProps) {
  const divisorLabel = dataMode === "locked" ? "鎖定基數" : "即時市價";

  return (
    <Card className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="amountInput"
            className="block text-sm font-semibold text-slate-700"
          >
            輸入美金總金額 (USD)
          </label>
          <Button variant="clear" onClick={onClearAmount}>
            清空
          </Button>
        </div>

        <CurrencyInput
          id="amountInput"
          value={rawAmountInput}
          onChange={onAmountChange}
          inputRef={inputRef}
        />

        <QuickAmountButtons
          amounts={QUICK_AMOUNTS}
          currentAmount={parsedAmount}
          onSelect={onSelectQuickAmount}
        />
      </div>

      <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-400 flex items-center gap-1.5">
        <InfoIcon className="w-4 h-4 text-slate-400 shrink-0" />
        <span>
          計算公式：可買股數 = ⌊總金額 ÷ {divisorLabel}⌋，餘數 = 總金額 − (股數
          × {divisorLabel})
        </span>
      </p>
    </Card>
  );
}
