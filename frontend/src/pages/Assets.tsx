import { useEffect, useState } from "react";
import { type Asset, type AssetCreationDto } from "../models/Asset.ts";
import { getAssets, createAsset, deleteAsset } from "../api/assets.ts";
import { Plus, Trash, PackageQuestionMark, SquarePen } from "lucide-react";
import { getAssetIcon } from "../helpers/assetIcons.ts";
import AssetCreationFlyout from "../components/AssetCreationFlyout.tsx";
import AssetEditFlyout from "../components/AssetEditFlyout.tsx";

type BuildGroup = {
  buildId: number;
  pc?: Asset;
  components: Asset[];
};

function renderAsset(asset: Asset, onEdit: () => void, onDelete: () => void) {
  const Icon = getAssetIcon(asset.assetTypeValue);
  return (
    <li
      key={asset.id}
      className="flex items-center gap-6 px-5 py-4 border border-neutral-800 justify-between"
    >
      <div className="flex gap-4 items-center">
        <Icon size={28} className="text-neutral-300" />
        <div className="flex flex-col">
          <span className="flex gap-2 text-xl">
            <p>{asset.name}</p>
            <p className="text-neutral-400">{asset.assetTypeLabel}</p>
          </span>
          {asset.buildSummary && asset.assetTypeValue !== "PC" ? (
            <span className="flex gap-1">
              <p className="text-neutral-400">Assigned to</p>
              <p>{asset.buildSummary.pcName}</p>
            </span>
          ) : asset.buildSummary ? (
            <p className="text-neutral-400">Assigned to a build</p>
          ) : (
            <p className="text-green-600/80">Unassigned</p>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="group transition-colors p-2 hover:cursor-pointer hover:bg-neutral-700 rounded-md"
        >
          <SquarePen size={20} />
        </button>

        <button
          onClick={onDelete}
          className="group transition-colors p-2 hover:cursor-pointer hover:bg-neutral-700 rounded-md"
        >
          <Trash
            size={20}
            className="group-hover:text-red-600/80 transition-colors"
          />
        </button>
      </div>
    </li>
  );
}

export default function Assets() {
  const [assets, setAssets] = useState<Asset[] | null>(null);
  const [isCreationFlyoutOpen, setIsCreationFlyoutOpen] =
    useState<boolean>(false);
  const [editingAsset, setEditingAsset] = useState<Asset>();
  const [isEditFlyoutOpen, setIsEditFlyoutOpen] = useState<boolean>(false);

  function groupAssets(assets: Asset[]) {
    let grouped: BuildGroup[] = [];
    let unassigned: Asset[] = [];

    for (let asset of assets) {
      if (asset.buildSummary) {
        // if there is a build associated
        const group = grouped.find(
          (g) => g.buildId === asset.buildSummary?.buildId,
        );
        if (group) {
          // add this asset to the group
          // set PC to this asset if it is a PC else add it to components
          asset.assetTypeValue === "PC"
            ? (group.pc = asset)
            : group.components.push(asset);
        } else {
          if (asset.assetTypeValue === "PC") {
            // make a new group with this PC
            grouped.push({
              buildId: asset.buildSummary.buildId,
              pc: asset,
              components: [],
            });
          } else {
            // make a new group with this component and no PC
            grouped.push({
              buildId: asset.buildSummary.buildId,
              components: [asset],
            });
          }
        }
      } else {
        unassigned.push(asset);
      }
    }

    return { grouped, unassigned };
  }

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

  const { grouped, unassigned } = assets
    ? groupAssets(assets)
    : { grouped: [], unassigned: [] };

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
                {grouped.map((build: BuildGroup) => (
                  <ul className="divide-y divide-neutral-600 border-neutral-600 bg-neutral-950 shadow-sm my-6">
                    {renderAsset(
                      build.pc!,
                      () => {
                        setEditingAsset(build.pc);
                        setIsCreationFlyoutOpen(false);
                        setIsEditFlyoutOpen(true);
                      },
                      () => handleAssetDeletion(build.pc!.id),
                    )}

                    {build.components.map((a) =>
                      renderAsset(
                        a,
                        () => {
                          setEditingAsset(a);
                          setIsCreationFlyoutOpen(false);
                          setIsEditFlyoutOpen(true);
                        },
                        () => handleAssetDeletion(a.id),
                      ),
                    )}
                  </ul>
                ))}

                <ul className="divide-y divide-neutral-600 border-neutral-600 bg-neutral-950 shadow-sm my-6">
                  {unassigned?.map((asset: Asset) => {
                  return renderAsset(
                    asset,
                    () => {
                      setEditingAsset(asset);
                      setIsCreationFlyoutOpen(false);
                      setIsEditFlyoutOpen(true);
                    },
                    () => handleAssetDeletion(asset.id),
                  );
                })}
                </ul>
                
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
            onAssetCreation={(assetName, type) => {
              handleAssetCreation(assetName, type);
              setIsCreationFlyoutOpen(false);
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
