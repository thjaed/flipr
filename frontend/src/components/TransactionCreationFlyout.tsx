import { useState, useEffect } from "react";
import Flyout from "./Flyout";
import { getTransactionTypes, recordTransaction } from "../api/transaction";
import type { TransactionCreationDto } from "../models/Transaction";
import { DatePicker } from "./DatePicker";
import { format } from "date-fns";
import { CurrencyInput } from "./CurrencyInput";
import { type EnumOption } from "@/models/EnumOption";
import { EnumSelect } from "./EnumSelect";
import { InputField } from "./ui/InputField";
import { Notes } from "./Notes";

interface TransactionCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onTransactionCreation: () => void;
}

type CreationErrors = {
  form?: string;
  memo?: string;
  amount?: string;
  date?: string;
  type?: string;
  note?: string;
};

export default function TransactionCreationFlyout(
  props: TransactionCreationFlyoutProps,
) {
  const [errors, setErrors] = useState<CreationErrors>({});
  const [memo, setMemo] = useState("");
  const [amount, setAmount] = useState<number | null>(null);
  const [date, setDate] = useState<Date>();
  const [transactionTypes, setTransactionTypes] = useState<EnumOption[]>();
  const [typeValue, setTypeValue] = useState<string | null>(null);
  const [notes, setNotes] = useState("");

  function close() {
    setErrors({});
    setMemo("");
    setAmount(null);
    setDate(undefined);
    setTypeValue(null);
    setNotes("");
    props.onClose();
  }

  async function handleTransactionCreation() {
    try {
      // TODO: make the amount negative for purchases
      
      if (!memo) {
        setErrors({ memo: "Memo is required." });
        return;
      }
      if (!typeValue) {
        setErrors({ type: "Type is required." });
        return;
      }
      if (!amount) {
        setErrors({ amount: "Amount is required." });
        return;
      }
      if (!date) {
        setErrors({ date: "Date is required." });
        return;
      }

      const transaction: TransactionCreationDto = {
        memo: memo,
        date: format(date.toDateString(), "yyyy-MM-dd"),
        typeValue: typeValue,
        amount: amount,
        notes: notes !== "" ? notes : null,
      };
      await recordTransaction(transaction);
      props.onTransactionCreation();
      close();
    } catch (e) {
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as CreationErrors);
      }
    }
  }

  async function loadTransactionTypes() {
    try {
      setTransactionTypes(await getTransactionTypes());
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadTransactionTypes();
  }, []);

  return (
    <Flyout open={props.open} onClose={close} title="Record a Transaction">
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 min-h-0 overflow-y-auto">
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

          <span className="flex items-start">
            <EnumSelect
              enumOptions={transactionTypes ?? []}
              placeholder="Select a type"
              label="Type"
              value={typeValue}
              error={errors.type}
              onValueChange={(value) => {
                setTypeValue(value);
                setErrors((prev) => ({
                  ...prev,
                  type: undefined,
                }));
              }}
            />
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
          </span>

          <span className="flex items-center gap-2">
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
          </span>

          <div>
            <Notes
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Type your notes for this transaction here."
            />
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <button
            onClick={() => {
              handleTransactionCreation();
            }}
            className="bg-green-700/80 p-2 w-20 hover:cursor-pointer border border-transparent hover:border-white"
          >
            Record
          </button>
        </div>
      </div>
    </Flyout>
  );
}
