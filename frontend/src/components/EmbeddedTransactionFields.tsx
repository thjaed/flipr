import { InputField } from "./ui/InputField";
import { DatePicker } from "./DatePicker";
import { CurrencyInput } from "./CurrencyInput";
import type { EmbeddedTransactionErrors } from "@/models/Transaction";

export interface EmbeddedTransactionForm {
  memo: string;
  date: Date | null;
  amount: number | null;
  url: string | null;
}
export interface EmbeddedTransactionFieldsProps {
  transaction: EmbeddedTransactionForm;
  onTransactionChange: (transaction: EmbeddedTransactionForm) => void;
  errors: EmbeddedTransactionErrors;
  onErrorsChange: (errors: EmbeddedTransactionErrors) => void;
}

export function EmbeddedTransactionFields({
  transaction,
  onTransactionChange,
  errors,
  onErrorsChange,
}: EmbeddedTransactionFieldsProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-muted p-3">
      <InputField
        value={transaction.memo}
        onChange={(e) => {
          onTransactionChange({
            ...transaction,
            memo: e.target.value,
          });
          onErrorsChange({
            ...errors,
            memo: undefined,
          });
        }}
        error={errors.memo}
        label="Memo"
        description="A short description of this transaction."
      />

      <span className="flex items-start gap-4">
        <DatePicker
          error={errors.date}
          onChange={(value) => {
            onTransactionChange({
              ...transaction,
              date: value ? value : null,
            });
            onErrorsChange({
              ...errors,
              date: undefined,
            });
          }}
          value={transaction.date ? transaction.date : undefined}
        />
        <CurrencyInput
          error={errors.amount}
          value={transaction.amount}
          onChange={(value) => {
            onTransactionChange({
              ...transaction,
              amount: value,
            });
            onErrorsChange({
              ...errors,
              amount: undefined,
            });
          }}
        />
      </span>

      <InputField
        value={transaction.url ?? ""}
        onChange={(e) => {
          onTransactionChange({
            ...transaction,
            url: e.target.value,
          });
        }}
        label="Purchase URL"
        placeholder="https://"
      />
    </div>
  );
}
