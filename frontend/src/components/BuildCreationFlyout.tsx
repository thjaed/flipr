import { useEffect, useState } from "react";
import type { Asset } from "../models/Asset";
import { createBuild } from "../api/builds";
import type { BuildCreationDto } from "../models/Build";
import { MonitorX } from "lucide-react";
import Flyout from "./Flyout";

interface BuildCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onBuildCreation: () => void;
  assets: Asset[];
}

export default function BuildCreationFlyout(props: BuildCreationFlyoutProps) {
  const [selectedPcId, setSelectedPcId] = useState<number>();
  const [selectedAssetIds, setSelectedAssetIds] = useState<number[]>([]);

  // PCs to populate dropdown
  const pcs = props.assets.filter(
    (x) => x.assetTypeValue === "PC" && x.buildSummary === null,
  );

  // Assets to populate checkboxes
  const assets = props.assets.filter(
    (x) => x.assetTypeValue !== "PC" && x.buildSummary === null,
  );

  async function handleBuildCreation(pc_id: number, asset_ids: number[]) {
    // creates a build with a PC and a list of asset IDs (can be empty)
    try {
      const build: BuildCreationDto = { pcAssetId: pc_id, assetIds: asset_ids, newAssets: [] };
      await createBuild(build);
      props.onBuildCreation();
      props.onClose();
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    if (pcs.length > 0) {
      // select the first PC for the dropdown
      setSelectedPcId(pcs[0].id);
    }
  }, [assets]);

  return (
    <Flyout open={props.open} title="Create a Build" onClose={props.onClose}>
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 mb-8">
          {pcs.length > 0 ? (
            <>
              <span className="flex items-center gap-2">
                <p>Select a PC</p>

                <select
                  className="flex-1 p-1 border border-neutral-600"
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
              </span>

              <div className="flex flex-col my-2">
                {assets.length > 0 ? (
                  <>
                    <p>Select Assets</p>
                    {assets.map((asset: Asset) => (
                      <div key={asset.id} className="flex gap-2 p-2">
                        <input
                          type="checkbox"
                          checked={selectedAssetIds.includes(asset.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedAssetIds([
                                ...selectedAssetIds,
                                asset.id,
                              ]);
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
                    <p className="mt-4">
                      No assets are available to assign. You can still create
                      this build without additional assets and assign them
                      later.
                    </p>
                  </>
                )}
              </div>
            </>
          ) : (
            <div className="p-6 flex flex-col gap-8 justify-center items-center text-neutral-300">
              <MonitorX size={64} />
              <p>You need an unassigned PC to create a build.</p>
            </div>
          )}
        </div>
        <div className="mt-auto flex justify-end">
          {pcs.length > 0 && (
            <button
              onClick={() => {
                if (selectedPcId) {
                  handleBuildCreation(selectedPcId, selectedAssetIds);
                }
              }}
              className="bg-green-700/80 p-2 w-20 hover:cursor-pointer border border-transparent hover:border-white"
            >
              Create
            </button>
          )}
        </div>
      </div>
    </Flyout>
  );
}
