import { useState, useEffect } from "react";
import Flyout from "./Flyout";
import { recordTransaction } from "../api/transaction";
import type { TransactionCreationDto } from "../models/Transaction";
import { DatePicker } from "./ui/DatePicker";
import { format } from "date-fns";
import { CurrencyInput } from "./ui/CurrencyInput";

interface TransactionCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onTransactionCreation: () => void;
}

export default function TransactionCreationFlyout(
  props: TransactionCreationFlyoutProps,
) {
  const [memo, setMemo] = useState("");
  const [amount, setAmount] = useState(0);
  const [date, setDate] = useState<Date>();
  const [typeValue, setTypeValue] = useState<null | string>(null);

  function close() {
    setMemo("");
    setAmount(0);
    setDate(undefined);
    setTypeValue(null);
    props.onClose();
  }

  async function handleTransactionCreation() {
    try {
      if (!date) throw new Error("No date specified");

      const transaction: TransactionCreationDto = {
        memo: memo,
        date: format(date.toDateString(), "yyyy-MM-dd"),
        typeValue: "Income",
        amount: amount,
      };
      await recordTransaction(transaction);
      props.onTransactionCreation();
      close();
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <Flyout open={props.open} onClose={close} title="Record a Transaction">
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 min-h-0 overflow-y-auto">
          <span className="flex items-center gap-2">
            <label>Memo</label>
            <input
              className="flex-1 p-1 border border-neutral-600"
              placeholder="CPU purchase"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
            ></input>
          </span>

          <span className="flex items-center gap-2">
            <label>Date</label>
            <DatePicker onChange={setDate} value={date} />
          </span>

          <span className="flex items-center gap-2">
            <CurrencyInput />
          </span>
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
