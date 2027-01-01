import { useEffect, useState } from "react";
import Flyout from "./Flyout";
import type { EnumOption } from "../models/EnumOption";
import { getAssetTypes } from "../api/assets";
import { BasicCheckbox } from "./BasicCheckbox";
import type { EmbeddedTransactionCreationDto } from "@/models/Transaction";
import type { AssetCreationDto } from "@/models/Asset";
import { createAsset } from "../api/assets";
import { InputField } from "./ui/InputField";
import { CurrencyInput } from "./CurrencyInput";
import { DatePicker } from "./DatePicker";
import { format } from "date-fns";
import { getBuilds } from "@/api/builds";
import { EnumSelect } from "./EnumSelect";
import { Button } from "@/components/ui/button";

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
  const [selectedAssetTypeValue, setSelectedAssetTypeValue] = useState<
    string | null
  >(null);

  const [transactionEnabled, setTransactionEnabled] = useState(false);
  const [errors, setErrors] = useState<CreationErrors>({});
  const [memo, setMemo] = useState("");
  const [amount, setAmount] = useState<number | null>(null);
  const [date, setDate] = useState<Date | undefined>(new Date());

  const [builds, setBuilds] = useState<EnumOption[]>([]);
  const [selectedBuildId, setSelectedBuildId] = useState<string | null>(null);

  function close() {
    // reset state
    setAssetInput("");
    setSelectedAssetTypeValue(null);

    setTransactionEnabled(false);
    setErrors({});
    setMemo("");
    setAmount(null);
    setDate(new Date());

    setSelectedBuildId(null);

    props.onClose();
  }

  async function handleAssetCreation() {
    try {
      if (selectedAssetTypeValue && assetInput) {
        let transaction: EmbeddedTransactionCreationDto | null = null;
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
            amount: Math.abs(amount) * -1,
            date: format(date.toDateString(), "yyyy-MM-dd"),
          };
        }

        const asset: AssetCreationDto = {
          name: assetInput,
          buildId: selectedBuildId ? Number(selectedBuildId) : null,
          assetTypeValue: selectedAssetTypeValue,
          newTransaction: transaction,
        };

        await createAsset(asset);
        props.onAssetCreation();
        close();
      }
    } catch (e) {
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as CreationErrors);
      }
    }
  }

  async function loadBuilds() {
    try {
      // convert build objects to EnumOption for selection box
      const builds = await getBuilds();
      let options: EnumOption[] = [];

      for (let build of builds) {
        options.push({ value: build.id.toString(), label: build.pcName });
      }

      setBuilds(options);
    } catch (e) {
      console.error(e);
    }
  }

  async function loadAssetTypes() {
    try {
      const types = await getAssetTypes();

      setAssetTypes(types.filter((x) => x.value !== "PC"));
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadAssetTypes();
    loadBuilds();
  }, []);

  useEffect(() => {
    if (transactionEnabled && assetInput.length > 0) {
      setMemo(`Purchased ${assetInput}`);
    } else if (transactionEnabled) {
      setMemo("");
    }
  }, [assetInput, transactionEnabled]);

  return (
    <>
      <Flyout open={props.open} title="Add an Asset" onClose={close}>
        <div className="flex flex-col h-full justify-between">
          <div className="flex flex-col gap-4 mb-8">
            <span className="flex justify-between w-full gap-2">
              <div className="w-full">
                <InputField
                  value={assetInput}
                  onChange={(e) => setAssetInput(e.target.value)}
                  label="Name"
                />
              </div>
              <EnumSelect
                className="w-60"
                enumOptions={assetTypes}
                placeholder="Select a Type"
                label="Type"
                value={selectedAssetTypeValue}
                onValueChange={(value) => {
                  setSelectedAssetTypeValue(value);
                }}
              />
            </span>

            <EnumSelect
              enumOptions={builds}
              placeholder="None"
              label="Assigned Build"
              value={selectedBuildId}
              onValueChange={(value) => setSelectedBuildId(value)}
            />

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
            <Button
              className="py-5 px-4"
              onClick={() => {
                handleAssetCreation();
              }}
            >
              Add
            </Button>
          </div>
        </div>
      </Flyout>
    </>
  );
}
