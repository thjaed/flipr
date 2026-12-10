import { useEffect, useState } from "react";
import Flyout from "./Flyout";
import type { EnumOption } from "../models/EnumOption";
import { getAssetTypes } from "../api/assets";

interface AssetCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onAssetCreation: (name: string, type: string) => void;
}

export default function AssetCreationFlyout(props: AssetCreationFlyoutProps) {
  const [assetInput, setAssetInput] = useState<string>("");
  const [assetTypes, setAssetTypes] = useState<EnumOption[]>([]);
  const [selectedAssetTypeValue, setSelectedAssetTypeValue] =
    useState<string>();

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
          </div>
          <div className="mt-auto flex justify-end">
            <button
              onClick={() => {
                if (selectedAssetTypeValue && assetInput) {
                  props.onAssetCreation(assetInput, selectedAssetTypeValue);
                }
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
