import { useEffect, useState } from "react";
import { type Asset, type AssetCreationDto } from "../models/Asset.ts";
import { getAssets, createAsset, deleteAsset } from "../api/assets.ts";
import AssetCreationPopup from "../components/AssetCreationPopup.tsx";

export default function Assets() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [isAssetPopupOpen, setIsAssetPopupOpen] = useState<boolean>(false);

  async function loadAssets() {
    try {
      setAssets(await getAssets());
    } catch (e) {
      console.error(e);
    }
  }

  async function handleAssetDeletion(id: number) {
    try {
      await deleteAsset(id);
      await loadAssets();
    } catch (e) {
      console.error(e);
    }
  }

  async function handleAssetCreation(assetName: string, typeValue: string) {
    try {
      const asset: AssetCreationDto = {
        name: assetName,
        assetTypeValue: typeValue,
      };
      await createAsset(asset);
      await loadAssets();
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadAssets();
  }, []);
  return (
    <>
      <div className="mx-2">
        <h1 className="text-2xl font-bold">Your Assets</h1>

        {assets?.map((asset: Asset) => (
          <div key={asset.id} className="flex gap-2 p-2">
            <button
              onClick={() => handleAssetDeletion(asset.id)}
              className="bg-gray-300 p-1 hover:cursor-pointer"
            >
              Delete
            </button>
            <p className="text-lg font-bold">
              {`${asset.name} (${asset.assetTypeLabel})${asset.buildId ? ` assigned to ${asset.buildId}` : ""}`}
            </p>
          </div>
        ))}

        {isAssetPopupOpen && (
          <AssetCreationPopup
            onClose={() => setIsAssetPopupOpen(false)}
            onAssetCreation={(assetName, type) => {
              handleAssetCreation(assetName, type);
              setIsAssetPopupOpen(false);
            }}
          />
        )}

        <button
          onClick={() => setIsAssetPopupOpen(true)}
          className="bg-gray-200 border-gray-400 p-1 hover:cursor-pointer"
        >
          Create Asset
        </button>
      </div>
    </>
  );
}
