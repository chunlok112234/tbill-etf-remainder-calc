import { Button } from "@/components/atoms/Button";
import { formatInteger } from "@/lib/formatters";

interface QuickAmountButtonsProps {
  amounts: readonly number[];
  currentAmount: number;
  onSelect: (amount: number) => void;
}

export function QuickAmountButtons({
  amounts,
  currentAmount,
  onSelect,
}: QuickAmountButtonsProps) {
  return (
    <div className="mt-4">
      <span className="text-xs font-medium text-slate-500 block mb-2">
        快速填入測試金額：
      </span>
      <div className="flex flex-wrap gap-2">
        {amounts.map((preset) => {
          const isActive = currentAmount === preset;
          return (
            <Button
              key={preset}
              variant={isActive ? "quickActive" : "quick"}
              onClick={() => onSelect(preset)}
            >
              ${formatInteger(preset)}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
