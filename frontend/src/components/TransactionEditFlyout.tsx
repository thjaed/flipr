import { useState, useEffect } from "react";
import Flyout from "./Flyout";
import {
  getTransactionTypes,
  getTransaction,
  updateTransaction,
  deleteTransaction,
} from "../api/transaction";
import {
  type TransactionDto,
  type TransactionEditDto,
} from "../models/Transaction";
import { DatePicker } from "./ui/DatePicker";
import { format } from "date-fns";
import { CurrencyInput } from "./ui/CurrencyInput";
import { type EnumOption } from "@/models/EnumOption";
import { EnumSelect } from "./ui/EnumSelect";
import { InputField } from "./ui/InputField";
import { Notes } from "./ui/Notes";
import DeletePopup from "./DeletePopup";
import { formatCurrency } from "@/helpers/currency";
import { getTransactionIcon } from "@/helpers/icons";
import clsx from "clsx";

interface TransactionEditFlyoutProps {
  open: boolean;
  onClose: () => void;
  transactonId: number | null;
  onTransactionEdit: () => void;
  onTransactionDelete: () => void;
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
  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);

  // just needed for delete popup transaction info
  const [transaction, setTransaction] = useState<TransactionDto>();

  function getIconElement() {
    if (transaction) {
      const Icon = getTransactionIcon(transaction.type.value);
      return <Icon size={18} />;
    }
  }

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

  async function handleTransactionDelete() {
    try {
      if (props.transactonId) {
        await deleteTransaction(props.transactonId);
        setIsDeletePopupOpen(false);
        props.onTransactionDelete();
        close();
      }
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
        <div className="mt-4 flex gap-4 justify-between">
          <button
            onClick={() => {
              setIsDeletePopupOpen(true);
            }}
            className="bg-alert p-2 w-20 hover:cursor-pointer border border-transparent hover:border-white"
          >
            Delete
          </button>
          <button
            onClick={() => {
              handleTransactionEdit();
            }}
            className="bg-primary p-2 w-20 hover:cursor-pointer border border-transparent hover:border-white"
          >
            Update
          </button>
        </div>
      </div>
      {isDeletePopupOpen && transaction && (
        <DeletePopup
          title="Delete Transaction"
          buttonText="Delete Transaction"
          onClose={() => setIsDeletePopupOpen(false)}
          onDelete={() => {
            handleTransactionDelete();
          }}
        >
          <p>
            Are you sure you want to delete this transaction? This action cannot
            be reversed.
          </p>
          <div className="flex justify-between mx-auto w-full gap-4 p-4 rounded-lg bg-muted">
            <div className="flex items-center justify-center gap-2">
              {getIconElement()}
              <p className="font-semibold whitespace-nowrap">
                {transaction.memo}
              </p>
            </div>

            <p className="whitespace-nowrap">{transaction.type.label}</p>
            <p
              className={clsx(
                "whitespace-nowrap",
                transaction.amount >= 0 && "text-emerald-500",
              )}
            >
              {formatCurrency(transaction.amount)}
            </p>
          </div>
        </DeletePopup>
      )}
    </Flyout>
  );
}
