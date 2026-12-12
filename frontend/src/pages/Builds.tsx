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

export default function Builds() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [builds, setBuilds] = useState<Build[] | null>(null);

  const [isCreationFlyoutOpen, setIsCreationFlyoutOpen] =
    useState<boolean>(false);
  const [isEditFlyoutOpen, setIsEditFlyoutOpen] =
    useState<boolean>(false);
  const [editingBuild, setEditingBuild] = useState<Build>();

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
      <div className="flex w-full">
        <main className="flex-1 mx-auto px-10 mt-10 max-w-5xl">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Your Builds</h1>
            <button
              onClick={() => {
                setIsEditFlyoutOpen(false);
                setIsCreationFlyoutOpen(true);

              }}
              className="bg-green-700/80 p-2 hover:cursor-pointer border border-transparent hover:border-white"
            >
              <span className="flex gap-1 px-1 items-center">
                <Plus size={22} />
                Create New Build
              </span>
            </button>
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
                        setIsEditFlyoutOpen(true);
                        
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
          ) : builds ? (
            <div className="flex flex-col gap-12 items-center justify-center h-[60vh] text-neutral-300">
              <PackageQuestionMark size={64} />
              <p className="text-lg">
                You don't have any builds. Add one above!
              </p>
            </div>
          ) : (
            <></>
          )}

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
          
          <BuildEditFlyout open={isEditFlyoutOpen} build={editingBuild} assets={assets} onBuildModification={() => {
            loadAssets();
            loadBuilds();
          }}
            onClose={() => setIsEditFlyoutOpen(false)} />
        </aside>
      </div>
    </>
  );
}
