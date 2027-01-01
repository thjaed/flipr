import { useEffect, useState } from "react";
import { type Asset } from "../models/Asset.ts";
import { getAssets } from "../api/assets.ts";
import { Plus, PackageQuestionMark } from "lucide-react";
import AssetCreationFlyout from "../components/AssetCreationFlyout.tsx";
import AssetEditFlyout from "../components/AssetEditFlyout.tsx";
import { AssetTable } from "@/components/AssetTable.tsx";
import { Button } from "../components/ui/button.tsx";

export default function Assets() {
  const [assets, setAssets] = useState<Asset[] | null>(null);
  const [isCreationFlyoutOpen, setIsCreationFlyoutOpen] =
    useState<boolean>(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);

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
      <div className="flex h-full min-h-0 w-full">
        <main className="min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto mt-10 max-w-5xl px-10">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold">Your Assets</h1>
              <Button
                size="lg"
                className="px-4 py-5 text-md"
                onClick={() => {
                  setEditingAsset(null);
                  setIsCreationFlyoutOpen(true);
                }}
              >
                <span className="flex gap-1 items-center">
                  <Plus className="size-5" />
                  <p>Add Asset</p>
                </span>
              </Button>
            </div>

            {assets && assets.length > 0 ? (
              <AssetTable
                assets={assets}
                onAssetClick={(asset) => {
                  setIsCreationFlyoutOpen(false);
                  setEditingAsset(asset);
                }}
              />
            ) : (
              assets && (
                <div className="flex flex-col gap-12 items-center justify-center h-[60vh]">
                  <PackageQuestionMark size={64} />
                  <p className="text-lg">
                    You don't have any assets. Add one above!
                  </p>
                </div>
              )
            )}
          </div>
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
            onClose={() => setEditingAsset(null)}
            onAssetModification={() => {
              loadAssets();
            }}
            open={editingAsset !== null}
            asset={editingAsset}
          />
        </aside>
      </div>
    </>
  );
}
