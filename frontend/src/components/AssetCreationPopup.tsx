import { useEffect, useState } from "react";
import Popup from "./Popup";
import type { EnumOption } from "../models/EnumOption";
import { getAssetTypes } from "../api/assets";

interface AssetCreationPopupProps {
  onClose: () => void;
  onAssetCreation: (name: string, type: string) => void;
}

export default function AssetCreationPopup(props: AssetCreationPopupProps) {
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
      <Popup onClose={props.onClose}>
        <div className="flex flex-col gap-4 w-80">
          <input
            onChange={(e) => setAssetInput(e.target.value)}
            value={assetInput}
            placeholder="Asset name"
            className="border"
          ></input>
          <select
            className="border"
            value={selectedAssetTypeValue}
            onChange={(e) => setSelectedAssetTypeValue(e.target.value)}
          >
            {assetTypes.map((type: EnumOption) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              if (selectedAssetTypeValue && assetInput) {
                props.onAssetCreation(assetInput, selectedAssetTypeValue);
              }
            }}
            className="bg-gray-200 border-gray-400 p-1 hover:cursor-pointer"
          >
            Create
          </button>
        </div>
      </Popup>
    </>
  );
}
