import { useEffect, useState } from "react";
import Flyout from "./Flyout";
import type { EnumOption } from "../models/EnumOption";
import { getAssetTypes } from "../api/assets";
import { BasicCheckbox } from "./ui/BasicCheckbox";
import type { AssetTransactionCreationDto } from "@/models/Transaction";
import type { AssetCreationDto } from "@/models/Asset";
import { createAsset } from "../api/assets";
import { InputField } from "./ui/InputField";
import { CurrencyInput } from "./ui/CurrencyInput";
import { DatePicker } from "./ui/DatePicker";
import { format } from "date-fns";

interface AssetCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onAssetCreation: () => void;
}

interface CreationErrors {
  form?: string;
  memo?: string;
  amount?: string;
  date?: string;
}

export default function AssetCreationFlyout(props: AssetCreationFlyoutProps) {
  const [assetInput, setAssetInput] = useState<string>("");
  const [assetTypes, setAssetTypes] = useState<EnumOption[]>([]);
  const [selectedAssetTypeValue, setSelectedAssetTypeValue] =
    useState<string>();

  const [transactionEnabled, setTransactionEnabled] = useState(false);
  const [errors, setErrors] = useState<CreationErrors>({});
  const [memo, setMemo] = useState("");
  const [amount, setAmount] = useState<number | null>(null);
  const [date, setDate] = useState<Date | undefined>(new Date());

  function close() {
    // reset state
    setAssetInput("")
    if (assetTypes.length > 0) {
      // set selected type back to default
      setSelectedAssetTypeValue(assetTypes[0].value);
    } else {
      setSelectedAssetTypeValue(undefined)
    }
    setTransactionEnabled(false);
    setErrors({});
    setMemo("");
    setAmount(null);
    setDate(new Date());
    props.onClose();

  }

  async function handleAssetCreation() {
    try {
      if (selectedAssetTypeValue && assetInput) {
        let transaction: AssetTransactionCreationDto | null = null;
        if (transactionEnabled) {
          if (!memo) {
            setErrors({ memo: "Memo is required." });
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

          transaction = {
            memo: memo,
            amount: amount,
            date: format(date.toDateString(), "yyyy-MM-dd")
          }
        }
        const asset: AssetCreationDto = {
          name: assetInput,
          assetTypeValue: selectedAssetTypeValue,
          newTransaction: transaction,
        };

        await createAsset(asset);
        props.onAssetCreation();
        close();
      }
    } catch (e) {
      console.error(e)
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as CreationErrors);
      }
    }
  }

  async function loadAssetTypes() {
    try {
      setAssetTypes(await getAssetTypes());
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadAssetTypes();
  }, []);

  useEffect(() => {
    // set first type to be selected in the dropdown
    if (assetTypes.length > 0 && !selectedAssetTypeValue) {
      setSelectedAssetTypeValue(assetTypes[0].value);
    }
  }, [assetTypes]);

  useEffect(() => {
    if (transactionEnabled && assetInput.length > 0) {
      setMemo(`Purchased ${assetInput}`)
    } else if (transactionEnabled) {
      setMemo("")
    }
  }, [assetInput, transactionEnabled])

  return (
    <>
      <Flyout open={props.open} title="Add an Asset" onClose={close}>
        <div className="flex flex-col h-full justify-between">
          <div className="flex flex-col gap-4 mb-8">
            <span className="flex gap-3 items-center">
              <label>Name</label>
              <input
                onChange={(e) => setAssetInput(e.target.value)}
                value={assetInput}
                placeholder="Dell Optiplex 3050"
                className="flex-1 p-1 border border-neutral-600"
              ></input>
            </span>

            <span className="flex gap-3 items-center">
              <label>Type</label>
              <select
                className="flex-1 p-1 border border-neutral-600"
                value={selectedAssetTypeValue}
                onChange={(e) => setSelectedAssetTypeValue(e.target.value)}
              >
                {assetTypes.map((type: EnumOption) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </span>

            <BasicCheckbox
              checked={transactionEnabled}
              onCheckedChange={(checked) => {
                setTransactionEnabled(checked);
              }}
              label="Record a purchase for this asset"
            />

            {transactionEnabled && (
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

                <span className="flex items-start gap-4">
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
                
              </div>
            )}
          </div>
          <div className="mt-auto flex justify-end">
            <button
              onClick={() => {
                handleAssetCreation();
              }}
              className="bg-green-700/80 p-2 w-20 hover:cursor-pointer border border-transparent hover:border-white"
            >
              Add
            </button>
          </div>
        </div>
      </Flyout>
    </>
  );
}
