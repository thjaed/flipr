import { useEffect, useState } from "react";
import { type Asset } from "../models/Asset.ts";
import { type Build } from "../models/Build.ts";
import { getAssets } from "../api/assets.ts";
import { deleteBuild, getBuilds } from "../api/builds.ts";
import BuildCreationFlyout from "../components/BuildCreationFlyout.tsx";
import BuildEditFlyout from "../components/BuildEditFlyout.tsx";
import {
  Plus,
  Trash,
  SquarePen,
  PcCase,
  PackageQuestionMark,
} from "lucide-react";
import clsx from "clsx";
import { Button } from "../components/ui/button.tsx";

export default function Builds() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [builds, setBuilds] = useState<Build[] | null>(null);

  const [isCreationFlyoutOpen, setIsCreationFlyoutOpen] =
    useState<boolean>(false);
  const [editingBuild, setEditingBuild] = useState<Build | null>(null);

  async function loadAssets() {
    try {
      setAssets(await getAssets());
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadAssets();
    loadBuilds();
  }, []);

  async function loadBuilds() {
    try {
      setBuilds(await getBuilds());
    } catch (e) {
      console.error(e);
    }
  }

  async function handleBuildDeletion(id: number) {
    try {
      await deleteBuild(id);
      await loadAssets();
      await loadBuilds();
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <>
      <div className="flex h-full min-h-0 w-full">
        <main className="min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto mt-10 max-w-5xl px-10">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold">Your Builds</h1>

              <Button
                size="lg"
                className="px-4 py-5 text-md"
                onClick={() => {
                  setEditingBuild(null);
                  setIsCreationFlyoutOpen(true);
                }}
              >
                <span className="flex gap-1 items-center">
                  <Plus className="size-5" />
                  <p>Create Build</p>
                </span>
              </Button>
            </div>

            {builds && builds.length > 0 ? (
              <ul className="divide-y divide-neutral-600 border-neutral-600 bg-neutral-950 shadow-sm">
                {builds.map((build: Build) => (
                  <li
                    key={build.id}
                    className="flex items-center gap-6 px-5 py-4 border border-neutral-800 justify-between"
                  >
                    <div className="flex gap-2">
                      <PcCase size={28} />
                      <p className="text-xl">{build.pcName}</p>
                      <p
                        className={clsx(
                          "text-xl",
                          build.buildStatus.label === "Testing" &&
                            "text-neutral-400",
                          build.buildStatus.label === "Completed" &&
                            "text-green-600/80",
                        )}
                      >
                        {build.buildStatus.label}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingBuild(build);
                          setIsCreationFlyoutOpen(false);
                        }}
                        className="group transition-colors p-2 hover:cursor-pointer hover:bg-neutral-700 rounded-md"
                      >
                        <SquarePen size={20} />
                      </button>

                      <button
                        onClick={() => handleBuildDeletion(build.id)}
                        className="group transition-colors p-2 hover:cursor-pointer hover:bg-neutral-700 rounded-md"
                      >
                        <Trash
                          size={20}
                          className="group-hover:text-red-600/80 transition-colors"
                        />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              builds && (
                <div className="flex flex-col gap-12 items-center justify-center h-[60vh]">
                  <PackageQuestionMark size={64} />
                  <p className="text-lg">
                    You don't have any builds. Add one above!
                  </p>
                </div>
              )
            )}
          </div>
        </main>
        <aside>
          <BuildCreationFlyout
            open={isCreationFlyoutOpen}
            onClose={() => setIsCreationFlyoutOpen(false)}
            onBuildCreation={() => {
              // fetches builds and assets to update UI
              loadBuilds();
              loadAssets();
            }}
            assets={assets}
          />

          <BuildEditFlyout
            open={editingBuild !== null}
            build={editingBuild}
            assets={assets}
            onBuildModification={() => {
              loadAssets();
              loadBuilds();
            }}
            onClose={() => setEditingBuild(null)}
          />
        </aside>
      </div>
    </>
  );
}
