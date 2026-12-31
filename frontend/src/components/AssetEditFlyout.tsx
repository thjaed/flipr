import Flyout from "./Flyout";
import { type Asset, type AssetUpdateDto } from "../models/Asset";
import { type Build } from "../models/Build";
import { type EnumOption } from "../models/EnumOption";
import { useEffect, useState } from "react";
import { getAssetTypes, updateAsset } from "../api/assets";
import { getBuilds } from "../api/builds";
import { deleteAsset } from "../api/assets";
import { Button } from "../components/ui/button";

interface AssetEditFlyoutProps {
  open: boolean;
  onClose: () => void;
  onAssetModification: () => void;
  asset: Asset | null;
}

export default function AssetEditFlyout(props: AssetEditFlyoutProps) {
  const [assetTypes, setAssetTypes] = useState<EnumOption[]>([]);
  const [selectedTypeValue, setSelectedTypeValue] = useState<string>("");

  const [builds, setBuilds] = useState<Build[]>();
  const [selectedBuildId, setSelectedBuildId] = useState<string>("");

  const [nameInput, setNameInput] = useState<string>("");
  const [purchaseLinkInput, setPurhcaseLinkInput] = useState<string>("");
  const [noteInput, setNoteInput] = useState<string>("");

  async function handleAssetDeletion() {
    try {
      if (props.asset) {
        await deleteAsset(props.asset?.id);
        props.onAssetModification();
        props.onClose();
      }
    } catch (e) {
      console.error(e);
    }
  }

  async function handleAssetUpdate() {
    try {
      if (props.asset && selectedTypeValue) {
        let buildId;
        if (selectedBuildId !== "") {
          buildId = selectedBuildId;
        }
        const asset: AssetUpdateDto = {
          name: nameInput,
          buildId: buildId,
          assetTypeValue: selectedTypeValue,
          purchaseLink: purchaseLinkInput,
          notes: noteInput,
        };

        await updateAsset(props.asset.id, asset);
        props.onAssetModification();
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

  async function loadBuilds() {
    try {
      setBuilds(await getBuilds());
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadAssetTypes();
    loadBuilds();
  }, []);

  useEffect(() => {
    if (props.asset) {
      // populate input boxes
      setNameInput(props.asset.name);
      setPurhcaseLinkInput(props.asset.purchaseLink ?? "");
      setNoteInput(props.asset.notes ?? "");
    }
  }, [props.asset]);

  useEffect(() => {
    if (props.asset && assetTypes.length > 0) {
      // set selected asset type
      setSelectedTypeValue(props.asset.assetTypeValue);
    }
  }, [props.asset, assetTypes]);

  useEffect(() => {
    if (props.asset && builds && builds.length > 0) {
      // set selected build
      if (props.asset.buildSummary) {
        setSelectedBuildId(
          props.asset.buildSummary.buildId as unknown as string,
        );
      } else {
        setSelectedBuildId("");
      }
    }
  }, [props.asset, builds]);

  return (
    <Flyout open={props.open} title="Edit Asset" onClose={props.onClose}>
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 mb-8">
          <span className="flex gap-3 items-center">
            <label>Name</label>
            <input
              onChange={(e) => setNameInput(e.target.value)}
              value={nameInput}
              className="flex-1 p-1 border border-neutral-600"
            ></input>
          </span>

          <span className="flex gap-3 items-center">
            <label>Type</label>
            <select
              className="flex-1 p-1 border border-neutral-600"
              value={selectedTypeValue}
              onChange={(e) => setSelectedTypeValue(e.target.value)}
            >
              {assetTypes.map((type: EnumOption) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </span>

          {props.asset && props.asset.assetTypeValue != "PC" && (
            <span className="flex gap-3 items-center">
              <label>Assigned Build</label>
              <select
                className="flex-1 p-1 border border-neutral-600"
                value={selectedBuildId ?? ""}
                onChange={(e) => setSelectedBuildId(e.target.value)}
              >
                {builds &&
                  builds.map((build: Build) => (
                    <option key={build.id} value={build.id}>
                      {build.pcName}
                    </option>
                  ))}
                <option key="" value="">
                  None
                </option>
              </select>
            </span>
          )}

          <span className="flex gap-3 items-center">
            <label>Purchase Link</label>
            <input
              onChange={(e) => setPurhcaseLinkInput(e.target.value)}
              value={purchaseLinkInput}
              className="flex-1 p-1 border border-neutral-600"
            ></input>
          </span>

          <div className="flex flex-col gap-1">
            <p>Notes</p>
            <textarea
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              className="border border-neutral-600 h-20"
            ></textarea>
          </div>
        </div>

        <div className="mt-4 flex gap-4 justify-between">
          <Button
            className="py-5 px-4"
            variant="destructive"
            onClick={() => handleAssetDeletion()}
          >
            Delete
          </Button>
          <Button
            className="py-5 px-4"
            onClick={() => {
              handleAssetUpdate();
            }}
          >
            Update
          </Button>
        </div>
      </div>
    </Flyout>
  );
}
