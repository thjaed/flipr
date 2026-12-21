import { useState, useEffect } from "react";
import Flyout from "./Flyout";
import {
  getTransactionTypes,
  getTransaction,
  updateTransaction,
} from "../api/transaction";
import type { TransactionEditDto } from "../models/Transaction";
import { DatePicker } from "./ui/DatePicker";
import { format } from "date-fns";
import { CurrencyInput } from "./ui/CurrencyInput";
import { type EnumOption } from "@/models/EnumOption";
import { EnumSelect } from "./ui/EnumSelect";
import { InputField } from "./ui/InputField";
import { Notes } from "./ui/Notes";

interface TransactionEditFlyoutProps {
  open: boolean;
  onClose: () => void;
  transactonId: number | null;
  onTransactionEdit: () => void;
}

type EditErrors = {
  form?: string;
  memo?: string;
  amount?: string;
  date?: string;
  type?: string;
  note?: string;
};

export default function TransactionEditFlyout(
  props: TransactionEditFlyoutProps,
) {
  const [errors, setErrors] = useState<EditErrors>({});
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

  async function loadTransaction() {
    try {
      if (props.transactonId) {
        const transaction = await getTransaction(props.transactonId);

        setMemo(transaction.memo ?? "");
        setAmount(transaction.amount);
        setDate(new Date(transaction.date));
        setTypeValue(transaction.type.value);
        setNotes(transaction.notes ?? "");
      }
    } catch (e) {
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as EditErrors);
      }
    }
  }

  async function handleTransactionEdit() {
    try {
      if (!props.transactonId) {
        throw new Error("Cannot edit transaction: Transaction ID is null");
      }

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

      const transaction: TransactionEditDto = {
        memo: memo,
        date: format(date.toDateString(), "yyyy-MM-dd"),
        typeValue: typeValue,
        amount: amount,
        notes: notes !== "" ? notes : undefined,
      };
      await updateTransaction(props.transactonId, transaction);
      props.onTransactionEdit();
      close();
    } catch (e) {
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as EditErrors);
      } else {
        console.error(e);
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

  useEffect(() => {
    loadTransaction();
  }, [props.transactonId]);

  return (
    <Flyout open={props.open} onClose={close} title="Edit a Transaction">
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
              handleTransactionEdit();
            }}
            className="bg-green-700/80 p-2 w-20 hover:cursor-pointer border border-transparent hover:border-white"
          >
            Update
          </button>
        </div>
      </div>
    </Flyout>
  );
}
