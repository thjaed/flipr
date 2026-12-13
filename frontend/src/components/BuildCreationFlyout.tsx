import { useEffect, useState, useRef } from "react";
import { type AssetCreationDto, type Asset } from "../models/Asset";
import { type EnumOption } from "../models/EnumOption";
import { createBuild } from "../api/builds";
import { getAssetTypes } from "../api/assets";
import type { BuildCreationDto } from "../models/Build";
import Flyout from "./Flyout";
import { Plus, Trash } from "lucide-react";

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
  const [selectedAssetIds, setSelectedAssetIds] = useState<number[]>([]);
  const [pcNameInput, setPcNameInput] = useState<string>("");
  const [assetTypes, setAssetTypes] = useState<EnumOption[]>([]);
  const [newAssets, setNewAssets] = useState<MiniAssetCreationDto[]>([]);
  const nextTempId = useRef(0);

  function close() {
    setSelectedAssetIds([]);
    setPcNameInput("");
    setNewAssets([]);
    nextTempId.current = 0;
    props.onClose();
  }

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
          assetTypeValue: a.assetTypeValue,
        };
        assetDtos.push(dto);
      }
      const build: BuildCreationDto = {
        newPC: newPC,
        assetIds: selectedAssetIds,
        newAssets: assetDtos,
      };
      await createBuild(build);
      props.onBuildCreation();
      close();
    } catch (e) {
      console.error(e);
    }
  }

  async function loadAssetTypes() {
    try {
      const types = await getAssetTypes();
      // remove PC option from asset types
      setAssetTypes(types.filter((x) => x.value !== "PC"));
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadAssetTypes();
  }, []);

  return (
    <Flyout open={props.open} title="Create a Build" onClose={close}>
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 min-h-0 overflow-y-auto">
          <span className="flex items-center gap-2">
            <label className="font-bold">PC Name</label>
            <input
              className="flex-1 p-1 border border-neutral-600"
              placeholder="Dell Optiplex 3050"
              value={pcNameInput}
              onChange={(e) => setPcNameInput(e.target.value)}
            ></input>
          </span>

          <div className="flex flex-col my-2 gap-2">
            <p className="font-bold">Included Components</p>
            {newAssets.length > 0 ? (
              <>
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
                      placeholder="Component Name"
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
                    <button
                      onClick={() =>
                        setNewAssets(
                          newAssets.filter((x) => x.tempId !== asset.tempId),
                        )
                      }
                      className="group transition-colors p-2 hover:cursor-pointer hover:bg-neutral-700 rounded-md"
                    >
                      <Trash
                        size={18}
                        className="group-hover:text-red-600/80 transition-colors"
                      />
                    </button>
                  </span>
                ))}
              </>
            ) : (
              <p className="text-neutral-300">There are no included components added. Add one below!</p>
            )}

            <div className="flex justify-end pt-4">
              <button
                className="bg-green-700/80 p-1 hover:cursor-pointer border border-transparent hover:border-white"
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
                <span className="flex gap-1 px-1 items-center">
                  <Plus size={22} />
                  Add Component
                </span>
              </button>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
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
