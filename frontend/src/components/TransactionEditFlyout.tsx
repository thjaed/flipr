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
import { formatCurrency } from "@/helpers/currency";
import { formatDateFull } from "@/helpers/date";
import { getTransactionIcon } from "@/helpers/icons";
import { SquarePen, Undo2 } from "lucide-react";
import { getOptionLabel } from "@/helpers/enums";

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

function getTransactionAmount(amount: number, typeValue: string) {
  if (["Purchase", "CustomerRefund", "Withdrawal"].includes(typeValue)) {
    return Math.abs(amount) * -1;
  }

  return Math.abs(amount);
}

export default function TransactionEditFlyout(
  props: TransactionEditFlyoutProps,
) {
  const [errors, setErrors] = useState<TransactionEditErrors>({});
  const [memo, setMemo] = useState("");
  const [amount, setAmount] = useState<number | null>(null);
  const [date, setDate] = useState<Date>();
  const [transactionTypes, setTransactionTypes] = useState<EnumOption[]>();
  const [typeValue, setTypeValue] = useState<string | null>(null);
  const [url, setUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [transaction, setTransaction] = useState<Transaction>();
  const [editing, setEditing] = useState(false);

  function close() {
    setErrors({});
    setMemo("");
    setAmount(null);
    setDate(undefined);
    setTypeValue(null);
    setNotes("");
    setUrl("");
    setTransaction(undefined);
    setEditing(false);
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
        setUrl(transaction.url ?? "");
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

      const transaction: TransactionEditDto = {
        memo: memo,
        date: format(date.toDateString(), "yyyy-MM-dd"),
        typeValue: typeValue,
        amount: getTransactionAmount(amount, typeValue),
        url: url,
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

  const Icon = getTransactionIcon(transaction?.type.value!);

  return (
    <Flyout open={props.open} onClose={close} title="Transaction Details">
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 min-h-0 overflow-y-auto">
          {!editing && transaction && (
            <div className="relative rounded-xl bg-muted p-5">
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-background/30! absolute right-2 top-2"
                onClick={() => {
                  setEditing(true);
                }}
              >
                <SquarePen size={17} strokeWidth={1.5} />
              </Button>

              <div className="flex items-center gap-4">
                <div className="flex size-15 shrink-0 items-center justify-center rounded-lg bg-card">
                  {Icon && <Icon size={36} strokeWidth={1.5} />}
                </div>

                <div className="flex flex-col">
                  <h1 className="text-3xl font-light">
                    {amount &&
                      typeValue &&
                      formatCurrency(
                        getTransactionAmount(amount, typeValue),
                        "+",
                        "-",
                      )}
                  </h1>
                  <p className="text-lg text-muted-foreground">
                    {transactionTypes &&
                      typeValue &&
                      getOptionLabel(transactionTypes, typeValue)}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-1">
                <h2 className="text-lg font-semibold">{memo}</h2>

                <p className="text-sm text-muted-foreground">
                  {date && formatDateFull(date.toString())}
                </p>
                {url && <p className="overflow-hidden">{url}</p>}
              </div>
            </div>
          )}

          {editing && (
            <div className="relative rounded-xl bg-muted p-5">
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-background/30! absolute right-2 top-2"
                onClick={() => {
                  setEditing(false);
                }}
              >
                <Undo2 size={17} strokeWidth={1.5} />
              </Button>
              <div className="flex flex-col gap-4">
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

                <span className="flex items-start gap-2">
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

                <InputField
                  value={url ?? ""}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      url: undefined,
                    }));
                  }}
                  label="URL"
                  placeholder="https://"
                  description="An optional URL for the related transaction."
                />
              </div>
            </div>
          )}

          <Notes
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Type your notes for this transaction here."
          />
        </div>
        <div className="mt-4 flex gap-4 justify-between">
          <TransactionDeletePopup
            onDelete={() => {
              handleTransactionDelete();
            }}
            transaction={transaction}
          />

          <Button
            onClick={() => {
              handleTransactionEdit();
            }}
            className="py-5 px-4"
          >
            Save
          </Button>
        </div>
      </div>
    </Flyout>
  );
}
