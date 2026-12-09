import { useEffect, useState } from "react";
import Popup from "./Popup";
import type { Build, BuildUpdateDto } from "../models/Build";
import type { Asset } from "../models/Asset";
import type { EnumOption } from "../models/EnumOption";
import { getBuildStatuses, updateBuild } from "../api/builds";

interface BuildEditPopupProps {
  onClose: () => void;
  build: Build;
  assets: Asset[];
  onBuildModification: () => void;
}

export default function BuildEditPopup(props: BuildEditPopupProps) {
  const [buildStatuses, setBuildStatuses] = useState<EnumOption[]>([]);
  const [selectedBuildStatusValue, setSelectedBuildStatusValue] =
    useState<string>();
  const [noteInput, setNoteInput] = useState<string>(props.build.notes ?? "");
  const [selectedAssetIds, setSelectedAssetIds] = useState<number[]>([]);

  const assets = props.assets.filter((x) => x.assetTypeValue !== "PC");

  async function handleBuildUpdate() {
    try {
      if (selectedBuildStatusValue) {
        const build: BuildUpdateDto = {
          buildStatusValue: selectedBuildStatusValue,
          notes: noteInput,
          assetIds: selectedAssetIds,
        };
        await updateBuild(props.build.id, build);
        props.onBuildModification();
        props.onClose();
      }
    } catch (e) {
      console.error(e);
    }
  }

  async function loadBuildStatuses() {
    try {
      setBuildStatuses(await getBuildStatuses());
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadBuildStatuses();
  }, []);

  useEffect(() => {
    if (buildStatuses.length > 0 && !selectedBuildStatusValue) {
      // set the selected build status
      setSelectedBuildStatusValue(props.build.buildStatus.value);
    }
  }, [buildStatuses]);

  useEffect(() => {
    if (assets.length > 0 && selectedAssetIds.length == 0) {
      // mark assoicated assets checked
      let assetIds = [];

      for (let asset of assets) {
        if (asset.buildSummary?.buildId == props.build.id) {
          assetIds.push(asset.id);
        }
      }
      setSelectedAssetIds(assetIds);
    }
  }, []);

  return (
    <Popup
      title={`Editing build: ${props.build.pcName}`}
      onClose={props.onClose}
    >
      <div className="flex flex-col w-80 gap-2">
        <span className="flex gap-2 items-baseline">
          <label>Status</label>
          <select
            className="flex-1 p-1 border border-neutral-600"
            value={selectedBuildStatusValue}
            onChange={(e) => setSelectedBuildStatusValue(e.target.value)}
          >
            {buildStatuses.map((status: EnumOption) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </span>

        <div className="flex flex-col gap-1">
          {assets.length > 0 ? (
            <>
              <label>Assigned Assets</label>
              {assets.map((asset: Asset) => (
                <span key={asset.id} className="flex gap-2 p=2">
                  <input
                    type="checkbox"
                    className="accent-green-700"
                    checked={selectedAssetIds.includes(asset.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        // creates a new list with this asset.id added
                        setSelectedAssetIds([...selectedAssetIds, asset.id]);
                      } else {
                        // creates a new list with this asset.id filtered out to remove it
                        setSelectedAssetIds(
                          selectedAssetIds.filter((x) => x !== asset.id),
                        );
                      }
                    }}
                  ></input>
                  <p>{asset.name}</p>
                </span>
              ))}
            </>
          ) : (
            <>
              <p className="text-lg text-neutral-300">
                There are no assets available to assign to this build.
              </p>
            </>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <p>Notes</p>
          <textarea
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            className="border border-neutral-600 h-20"
          ></textarea>
        </div>

        <button
          className="bg-green-700/80 p-2 w-full hover:cursor-pointer border border-transparent hover:border-white"
          onClick={() => {
            if (selectedBuildStatusValue) {
              handleBuildUpdate();
            }
          }}
        >
          Update
        </button>
      </div>
    </Popup>
  );
}
