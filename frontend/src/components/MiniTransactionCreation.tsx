import type { AssetTransactionCreationDto } from "@/models/Transaction";
import { InputField } from "./ui/InputField";
import { useEffect, useState } from "react";
import { CurrencyInput } from "./ui/CurrencyInput";
import { DatePicker } from "./ui/DatePicker";
import { format } from "date-fns";

interface MiniTransactionCreationProps {
  transaction: AssetTransactionCreationDto;
  onChange: (transaction: AssetTransactionCreationDto) => void;
  errors: CreationErrors;
}

interface CreationErrors {
  form?: string;
  memo?: string;
  amount?: string;
  date?: string;
}

export default function MiniTransactionCreation(
  props: MiniTransactionCreationProps,
) {
  const [errors, setErrors] = useState<CreationErrors>({});
  const [memo, setMemo] = useState("");
  const [amount, setAmount] = useState<number | null>(null);
  const [date, setDate] = useState<Date>();

  useEffect(() => {
    if (props.transaction) {
      setMemo(props.transaction.memo ?? "");
      setAmount(props.transaction.amount ?? "");
      setDate(new Date(props.transaction.date) ?? "");
    }
  }, [props.transaction]);

  useEffect(() => {
    if (amount && date) {
        props.transaction = {
        memo: memo,
        amount: amount,
        date: format(date.toDateString(), "yyyy-MM-dd")
    }
    }
    
  }, [memo, amount, date])

  return (
    <div>
      <span className="flex items-center gap-2">
        <InputField
          value={memo}
          onChange={(e) => {
            setMemo(e.target.value);
            setErrors((prev) => ({
              ...prev,
              memo: undefined,
            }));
          }}
          error={errors.memo}
          label="Memo"
          description="A short description of this transaction."
        />
      </span>

      <CurrencyInput
        error={errors.amount}
        value={amount}
        onChange={(value) => {
          setAmount(value);
          setErrors((prev) => ({
            ...prev,
            amount: undefined,
          }));
        }}
      />

      <DatePicker
        error={errors.date}
        onChange={(value) => {
          setDate(value);
          setErrors((prev) => ({
            ...prev,
            date: undefined,
          }));
        }}
        value={date}
      />
    </div>
  );
}
