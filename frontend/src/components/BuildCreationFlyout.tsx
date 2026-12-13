import { useEffect, useState, useRef } from "react";
import { type AssetCreationDto, type Asset } from "../models/Asset";
import { type EnumOption } from "../models/EnumOption";
import { createBuild } from "../api/builds";
import { getAssetTypes } from "../api/assets";
import type { BuildCreationDto } from "../models/Build";
import { MonitorX } from "lucide-react";
import Flyout from "./Flyout";

interface BuildCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onBuildCreation: () => void;
  assets: Asset[];
}

interface MiniAssetCreationDto {
  name: string;
  assetTypeValue: string;
  tempId: number;
}

export default function BuildCreationFlyout(props: BuildCreationFlyoutProps) {
  const [selectedPcId, setSelectedPcId] = useState<number>();
  const [selectedAssetIds, setSelectedAssetIds] = useState<number[]>([]);
  const [pcNameInput, setPcNameInput] = useState<string>("");
  const [assetTypes, setAssetTypes] = useState<EnumOption[]>([]);
  const [newAssets, setNewAssets] = useState<MiniAssetCreationDto[]>([]);
  const nextTempId = useRef(0);


  // PCs to populate dropdown
  const pcs = props.assets.filter(
    (x) => x.assetTypeValue === "PC" && x.buildSummary === null,
  );

  // Assets to populate checkboxes
  const assets = props.assets.filter(
    (x) => x.assetTypeValue !== "PC" && x.buildSummary === null,
  );

  async function handleBuildCreation() {
    // creates a build with a PC and a list of asset IDs (can be empty)
    try {
      const newPC: AssetCreationDto = {
        name: pcNameInput,
        assetTypeValue: "PC",
      };
      let assetDtos: AssetCreationDto[] = [];
      for (let a of newAssets) {
        const dto: AssetCreationDto = {
          name: a.name,
          assetTypeValue: a.assetTypeValue
        }
        assetDtos.push(dto)
      }
      const build: BuildCreationDto = {
        newPC: newPC,
        assetIds: selectedAssetIds,
        newAssets: assetDtos,
      };
      await createBuild(build);
      props.onBuildCreation();
      props.onClose();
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
    if (pcs.length > 0) {
      // select the first PC for the dropdown
      setSelectedPcId(pcs[0].id);
    }
  }, [assets]);

  useEffect(() => {
    loadAssetTypes();
  }, []);

  return (
    <Flyout open={props.open} title="Create a Build" onClose={props.onClose}>
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 mb-8">
          <span className="flex items-center gap-2">
            <label>PC Name</label>
            <input
              className="flex-1 p-1 border border-neutral-600"
              value={pcNameInput}
              onChange={(e) => setPcNameInput(e.target.value)}
            ></input>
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
                <p className="mt-4">
                  No assets are available to assign. You can still create this
                  build without additional assets and assign them later.
                </p>
              </>
            )}
          </div>

          <div className="flex flex-col my-2">
            <p>Assign New Assets</p>
            {newAssets.map((asset) => (
              <span key={asset.tempId} className="flex items-center gap-2">
                <select
                  className="p-1 border border-neutral-600"
                  value={asset.assetTypeValue}
                  onChange={(e) => {
                    setNewAssets(
                      newAssets.map((x) =>
                        x.tempId === asset.tempId
                          ? { ...x, assetTypeValue: e.target.value }
                          : x,
                      ),
                    );
                  }}
                >
                  {assetTypes.map((type: EnumOption) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <input
                  className="flex-1 p-1 border border-neutral-600"
                  value={asset.name}
                  onChange={(e) => {
                    setNewAssets(
                      newAssets.map((x) =>
                        x.tempId === asset.tempId
                          ? { ...x, name: e.target.value }
                          : x,
                      ),
                    );
                  }}
                ></input>
              </span>
            ))}
            <button
              onClick={() => {
                const newAsset: MiniAssetCreationDto = {
                  name: "",
                  assetTypeValue: "CPU",
                  tempId: nextTempId.current,
                };
                nextTempId.current += 1;
                setNewAssets([...newAssets, newAsset]);
              }}
            >
              Add new asset
            </button>
          </div>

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
            <button
              onClick={() => {
                handleBuildCreation();
              }}
              className="bg-green-700/80 p-2 w-20 hover:cursor-pointer border border-transparent hover:border-white"
            >
              Create
            </button>
        </div>
      </div>
    </Flyout>
  );
}
