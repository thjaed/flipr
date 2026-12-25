import { useState, useEffect } from "react";
import Flyout from "./Flyout";
import {
  getTransactionTypes,
  getTransaction,
  updateTransaction,
  deleteTransaction,
} from "../api/transaction";
import {
  type Transaction,
  type TransactionEditDto,
} from "../models/Transaction";
import { DatePicker } from "./DatePicker";
import { format } from "date-fns";
import { CurrencyInput } from "./CurrencyInput";
import { type EnumOption } from "@/models/EnumOption";
import { EnumSelect } from "./EnumSelect";
import { InputField } from "./ui/InputField";
import { Notes } from "./Notes";
import { Button } from "@/components/ui/button";
import { TransactionDeletePopup } from "./TransactionDeletePopup";

interface TransactionEditFlyoutProps {
  open: boolean;
  onClose: () => void;
  transactonId: number | null;
  onTransactionEdit: () => void;
  onTransactionDelete: () => void;
}

type TransactionEditErrors = {
  general?: string;
  memo?: string;
  amount?: string;
  date?: string;
  type?: string;
  note?: string;
};

export default function TransactionEditFlyout(
  props: TransactionEditFlyoutProps,
) {
  const [errors, setErrors] = useState<TransactionEditErrors>({});
  const [memo, setMemo] = useState("");
  const [amount, setAmount] = useState<number | null>(null);
  const [date, setDate] = useState<Date>();
  const [transactionTypes, setTransactionTypes] = useState<EnumOption[]>();
  const [typeValue, setTypeValue] = useState<string | null>(null);
  const [notes, setNotes] = useState("");

  // just needed for delete popup transaction info
  const [transaction, setTransaction] = useState<Transaction>();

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
        setTransaction(transaction);

        setMemo(transaction.memo ?? "");
        setAmount(Math.abs(transaction.amount));
        setDate(new Date(transaction.date));
        setTypeValue(transaction.type.value);
        setNotes(transaction.notes ?? "");
      }
    } catch (e) {
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as TransactionEditErrors);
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

      let transactionAmount;
      if (["Purchase", "Customer Refund", "Withdrawal"].includes(typeValue)) {
        // make the value negative for costs
        transactionAmount = amount * -1;
      } else {
        transactionAmount = amount;
      }

      const transaction: TransactionEditDto = {
        memo: memo,
        date: format(date.toDateString(), "yyyy-MM-dd"),
        typeValue: typeValue,
        amount: transactionAmount,
        notes: notes !== "" ? notes : null,
      };
      await updateTransaction(props.transactonId, transaction);
      props.onTransactionEdit();
      close();
    } catch (e) {
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as TransactionEditErrors);
      } else {
        console.error(e);
      }
    }
  }

  async function handleTransactionDelete() {
    try {
      if (props.transactonId) {
        await deleteTransaction(props.transactonId);
        props.onTransactionDelete();
        close();
      }
    } catch (e) {
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as TransactionEditErrors);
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

            <Notes
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Type your notes for this transaction here."
            />
        </div>
        <div className="mt-4 flex gap-4 justify-between">
          <TransactionDeletePopup  onDelete={() => {
            handleTransactionDelete()
          }} transaction={transaction} />
          
          <Button
            onClick={() => {
              handleTransactionEdit();
            }}
            className="py-5 px-4"
          >
            Update
          </Button>
        </div>
      </div>
    </Flyout>
  );
}
