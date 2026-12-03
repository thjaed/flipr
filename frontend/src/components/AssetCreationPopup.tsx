import { useState } from "react";
import Popup from "./Popup";

interface AssetCreationPopupProps {
  onClose: () => void;
  onAssetCreation: (name: string) => void;
}

export default function AssetCreationPopup(props: AssetCreationPopupProps) {
  const [assetInput, setAssetInput] = useState("");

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
          <button
            onClick={() => props.onAssetCreation(assetInput)}
            className="bg-gray-200 border-gray-400 p-1 hover:cursor-pointer"
          >
            Create
          </button>
        </div>
      </Popup>
    </>
  );
}
