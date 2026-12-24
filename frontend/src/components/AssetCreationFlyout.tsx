import { memo, useEffect, useState } from "react";
import Flyout from "./Flyout";
import type { EnumOption } from "../models/EnumOption";
import { getAssetTypes } from "../api/assets";
import { BasicCheckbox } from "./ui/BasicCheckbox";
import MiniTransactionCreation from "./MiniTransactionCreation";
import type { AssetTransactionCreationDto } from "@/models/Transaction";
import type { AssetCreationDto } from "@/models/Asset";
import { createAsset } from "../api/assets";

interface AssetCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onAssetCreation: () => void;
}

interface CreationErrors {
  // temp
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
  const [newTransaction, setNewTransaction] =
    useState<AssetTransactionCreationDto>();
  const [transactionErrors, setTransactionErrors] = useState<CreationErrors>();

  async function handleAssetCreation() {
    try {
      if (selectedAssetTypeValue && assetInput) {
        const transaction: AssetTransactionCreationDto | undefined =
          newTransaction
            ? {
                memo: newTransaction.memo,
                amount: newTransaction.amount,
                date: newTransaction.date,
              }
            : undefined;
        const asset: AssetCreationDto = {
          name: assetInput,
          assetTypeValue: selectedAssetTypeValue,
          newTransaction: transaction,
        };
        console.log(JSON.stringify(asset));
        await createAsset(asset);
        props.onAssetCreation();
        props.onClose();
      }
    } catch (e) {
      console.error(e);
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


  return (
    <>
      <Flyout open={props.open} title="Add an Asset" onClose={props.onClose}>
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
              onCheckedChange={(checked) => {
                setTransactionEnabled(checked);
              }}
              label="Create a transaction for this asset"
            />

            {transactionEnabled && (
              <MiniTransactionCreation
                transaction={newTransaction!}
                onChange={(t) => setNewTransaction(t)}
                errors={transactionErrors!}
              />
            )}
          </div>
          <div className="mt-auto flex justify-end">
            <button
              onClick={() => {
                handleAssetCreation();
                props.onAssetCreation();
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
