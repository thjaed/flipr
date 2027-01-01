import { useState, useEffect } from "react";
import Flyout from "./Flyout";
import { getTransactionTypes, recordTransaction } from "../api/transaction";
import type {
  TransactionCreationDto,
  TransactionCreationErrors,
} from "../models/Transaction";
import { DatePicker } from "./DatePicker";
import { format } from "date-fns";
import { CurrencyInput } from "./CurrencyInput";
import { type EnumOption } from "@/models/EnumOption";
import { EnumSelect } from "./EnumSelect";
import { InputField } from "./ui/InputField";
import { Notes } from "./Notes";
import { Button } from "@/components/ui/button";

interface TransactionCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onTransactionCreation: () => void;
}

export default function TransactionCreationFlyout(
  props: TransactionCreationFlyoutProps,
) {
  const [errors, setErrors] = useState<TransactionCreationErrors>({});
  const [memo, setMemo] = useState("");
  const [amount, setAmount] = useState<number | null>(null);
  const [date, setDate] = useState<Date>();
  const [transactionTypes, setTransactionTypes] = useState<EnumOption[]>();
  const [typeValue, setTypeValue] = useState<string | null>(null);
  const [url, setUrl] = useState("");
  const [notes, setNotes] = useState("");

  function close() {
    setErrors({});
    setMemo("");
    setAmount(null);
    setDate(undefined);
    setTypeValue(null);
    setUrl("");
    setNotes("");
    props.onClose();
  }

  async function handleTransactionCreation() {
    try {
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
      if (["Purchase", "CustomerRefund", "Withdrawal"].includes(typeValue)) {
        // make the value negative for costs
        transactionAmount = amount * -1;
      } else {
        transactionAmount = amount;
      }

      const transaction: TransactionCreationDto = {
        memo: memo,
        date: format(date.toDateString(), "yyyy-MM-dd"),
        typeValue: typeValue,
        amount: transactionAmount,
        url: url,
        notes: notes !== "" ? notes : null,
      };
      await recordTransaction(transaction);
      props.onTransactionCreation();
      close();
    } catch (e) {
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as TransactionCreationErrors);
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

          <Notes
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              setErrors((prev) => ({
                ...prev,
                url: undefined,
              }));
            }}
            placeholder="Type your notes for this transaction here."
          />
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            className="py-5 px-4"
            onClick={() => {
              handleTransactionCreation();
            }}
          >
            Record
          </Button>
        </div>
      </div>
    </Flyout>
  );
}
