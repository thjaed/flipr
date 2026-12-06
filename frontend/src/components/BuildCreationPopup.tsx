import { useEffect, useState } from "react";
import Popup from "./Popup";
import type { Asset } from "../models/Asset";

interface BuildCreationPopupProps {
  onClose: () => void;
  onAssetCreation: () => void;
  assets: Asset[];
}

export default function BuildCreationPopup(props: BuildCreationPopupProps) {
  const [selectedPcId, setSelectedPcId] = useState<number>();
  const [selectedAssetIds, setSelectedAssetIds] = useState<number[]>([]);
  
  // PCs to populate dropdown
  const pcs = props.assets.filter(
    (x) => x.assetTypeValue === "PC" && x.buildId === null,
  );

  // Assets to populate checkboxes
  const assets = props.assets.filter(
    (x) => x.assetTypeValue !== "PC" && x.buildId === null,
  );

  async function createBuild(pc_id: number, asset_ids: number[]) {
    // creates a build with a PC and a list of asset IDs (can be empty)
    const response = await fetch("http://localhost:5023/builds", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        PcAssetId: pc_id,
        AssetIds: asset_ids,
      }),
    });

    if (response.status == 200) {
      props.onAssetCreation();
      props.onClose();
    }
  }

  useEffect(() => {
    if (pcs.length > 0) {
      // select the first PC for the dropdown
      setSelectedPcId(pcs[0].id);
    }
  }, []);

  return (
    <Popup onClose={props.onClose}>
      <div className="flex flex-col w-100">
        <div className="flex flex-col my-2">
        <p>Select a PC</p>
        {pcs.length > 0 ? (
          <>
            <select
              className="border"
              value={selectedPcId}
              onChange={(e) =>
                setSelectedPcId(e.target.value as unknown as number)
              }
            >
              {pcs.map((asset: Asset) => (
                <option key={asset.id} value={asset.id}>
                  {asset.name}
                </option>
              ))}
            </select>
          </>
        ) : (
          <>
            <p className="text-red-600">No PCs are available to create this build</p>
          </>
        )}
        </div>

        <div className="flex flex-col my-2">
        <p>Select Assets</p>
        {assets.length > 0 ? (
          <>
            {assets.map((asset: Asset) => (
              <div key={asset.id} className="flex gap-2 p-2">
                <input
                  type="checkbox"
                  checked={selectedAssetIds.includes(asset.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedAssetIds([...selectedAssetIds, asset.id]);
                    } else {
                      setSelectedAssetIds(
                        selectedAssetIds.filter((x) => x !== asset.id),
                      );
                    }
                  }}
                />
                <p>{`${asset.name} (${asset.assetTypeLabel})`}</p>
              </div>
            ))}
          </>
        ) : (
          <>
            <p>No assets are available to assign to this build</p>
          </>
        )}
        </div>

        <button
          onClick={() => {
            if (selectedPcId) {
              createBuild(selectedPcId, selectedAssetIds);
            }
          }}
          className="bg-gray-200 border-gray-400 p-1 hover:cursor-pointer"
        >
          Create
        </button>
      </div>
    </Popup>
  );
}
