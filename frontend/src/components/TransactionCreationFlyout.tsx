import { useState, useEffect } from "react";
import Flyout from "./Flyout";
import { getTransactionTypes, recordTransaction } from "../api/transaction";
import type { TransactionCreationDto } from "../models/Transaction";
import { DatePicker } from "./ui/DatePicker";
import { format } from "date-fns";
import { CurrencyInput } from "./ui/CurrencyInput";
import { type EnumOption } from "@/models/EnumOption";
import { EnumSelect } from "./ui/EnumSelect";
import { InputField } from "./ui/InputField";
import { Notes } from "./ui/Notes";

interface TransactionCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onTransactionCreation: () => void;
}

export default function TransactionCreationFlyout(
  props: TransactionCreationFlyoutProps,
) {
  const [memo, setMemo] = useState("");
  const [amount, setAmount] = useState<number | null>(null);
  const [date, setDate] = useState<Date>();
  const [transactionTypes, setTransactionTypes] = useState<EnumOption[]>();
  const [typeValue, setTypeValue] = useState<string | null>(null);
  const [notes, setNotes] = useState("");

  function close() {
    setMemo("");
    setAmount(null);
    setDate(undefined);
    setTypeValue(null);
    setNotes("");
    props.onClose();
  }

  async function handleTransactionCreation() {
    try {
      if (!date) throw new Error("No date specified");
      if (!amount) throw new Error("No amount specified");
      if (!typeValue) throw new Error("No type specified");

      const transaction: TransactionCreationDto = {
        memo: memo,
        date: format(date.toDateString(), "yyyy-MM-dd"),
        typeValue: typeValue,
        amount: amount,
        notes: notes !== "" ? notes : undefined
      };
      await recordTransaction(transaction);
      props.onTransactionCreation();
      close();
    } catch (e) {
      console.error(e);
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
    if (transactionTypes && transactionTypes.length > 0) {
      setTypeValue(transactionTypes[0].value);
    }
  }, [transactionTypes]);

  return (
    <Flyout open={props.open} onClose={close} title="Record a Transaction">
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 min-h-0 overflow-y-auto">
          <span className="flex items-center gap-2">
            <InputField
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              label="Memo"
              description="A short description of this transaction."
            />
          </span>

          <span className="flex items-center">
            {transactionTypes && transactionTypes.length > 0 && (
              <EnumSelect
                enumOptions={transactionTypes}
                label="Type"
                value={typeValue}
                onValueChange={(value) => setTypeValue(value)}
              />
            )}
            <CurrencyInput
              value={amount}
              onChange={(value) => setAmount(value)}
            />
          </span>

          <span className="flex items-center gap-2">
            <DatePicker onChange={setDate} value={date} />
          </span>

          <div>
            <Notes value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Type your notes for this transaction here." />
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
