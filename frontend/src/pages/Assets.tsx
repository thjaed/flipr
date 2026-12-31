import { useEffect, useState } from "react";
import { type Asset } from "../models/Asset.ts";
import { getAssets } from "../api/assets.ts";
import { Plus, PackageQuestionMark } from "lucide-react";
import AssetCreationFlyout from "../components/AssetCreationFlyout.tsx";
import AssetEditFlyout from "../components/AssetEditFlyout.tsx";
import { AssetTable } from "@/components/AssetTable.tsx";

export default function Assets() {
  const [assets, setAssets] = useState<Asset[] | null>(null);
  const [isCreationFlyoutOpen, setIsCreationFlyoutOpen] =
    useState<boolean>(false);
  const [editingAsset, setEditingAsset] = useState<Asset>();
  const [isEditFlyoutOpen, setIsEditFlyoutOpen] = useState<boolean>(false);

  async function loadAssets() {
    try {
      setAssets(await getAssets());
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadAssets();
  }, []);

  return (
    <>
      <div className="flex w-full">
        <main className="flex-1 mx-auto px-10 mt-10 max-w-5xl">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Your Assets</h1>
            <button
              onClick={() => setIsCreationFlyoutOpen(true)}
              className="bg-green-700/80 p-2 hover:cursor-pointer border border-transparent hover:border-white"
            >
              <span className="flex gap-1 px-1 items-center">
                <Plus size={22} />
                Add Asset
              </span>
            </button>
          </div>

          {assets && assets.length > 0 ? (
            <>
              <AssetTable
                assets={assets}
                onAssetClick={(asset) => {
                  setEditingAsset(asset)
                  setIsEditFlyoutOpen(true)
                  setIsCreationFlyoutOpen(false)
                }}
              />
            </>
          ) : assets ? (
            <div className="flex flex-col gap-12 items-center justify-center h-[60vh] text-neutral-300">
              <PackageQuestionMark size={64} />
              <p className="text-lg">
                You don't have any assets. Add one above!
              </p>
            </div>
          ) : (
            <></>
          )}
        </main>
        <aside>
          <AssetCreationFlyout
            onClose={() => setIsCreationFlyoutOpen(false)}
            open={isCreationFlyoutOpen}
            onAssetCreation={() => {
              loadAssets();
            }}
          />

          <AssetEditFlyout
            onClose={() => setIsEditFlyoutOpen(false)}
            onAssetModification={() => {
              loadAssets();
            }}
            open={isEditFlyoutOpen}
            asset={editingAsset}
          />
        </aside>
      </div>
    </>
  );
}
