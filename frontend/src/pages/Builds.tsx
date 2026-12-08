import { useEffect, useState } from "react";
import { type Asset } from "../models/Asset.ts";
import { type Build } from "../models/Build.ts";
import { getAssets } from "../api/assets.ts";
import { deleteBuild, getBuilds } from "../api/builds.ts";
import BuildCreationPopup from "../components/BuildCreationPopup.tsx";
import BuildEditPopup from "../components/BuildEditPopup.tsx";

export default function Builds() {
    const [assets, setAssets] = useState<Asset[]>([]);
      const [builds, setBuilds] = useState<Build[]>([]);
      
      const [isBuildCreationPopupOpen, setIsBuildCreationPopupOpen] = useState<boolean>(false);
      const [isBuildEditPopupOpen, setIsBuildEditPopupOpen] = useState<boolean>(false);
      const [editingBuild, setEditingBuild] = useState<Build>();

    async function loadAssets() {
    try {
      setAssets(await getAssets())
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    loadAssets();
    loadBuilds();
  }, [])

  async function loadBuilds() {
    try {
      setBuilds(await getBuilds())
    } catch (e) {
      console.error(e)
    }
  }
  
  async function handleBuildDeletion(id: number) {
    try {
      await deleteBuild(id)
      await loadAssets()
      await loadBuilds()
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <>
      <div className="mx-2">
        <h1 className="text-2xl font-bold">Your Builds</h1>

        {builds?.map((build: Build) => (
          <div key={build.id} className="flex gap-2 p-2">
            <button
              onClick={() => handleBuildDeletion(build.id)}
              className="bg-gray-300 p-1 hover:cursor-pointer"
            >
              Delete
            </button>
            <button
              onClick={() => {
                setEditingBuild(build);
                setIsBuildEditPopupOpen(true);
              }}
              className="bg-gray-300 p-1 hover:cursor-pointer"
            >
              Edit
            </button>
            <p className="text-lg font-bold">{`${build.pcName} - Build ID ${build.id} - Status: ${build.buildStatus.label}`}</p>
          </div>
        ))}
        {isBuildEditPopupOpen && editingBuild && (
          <BuildEditPopup
            onClose={() => setIsBuildEditPopupOpen(false)}
            build={editingBuild}
            assets={assets}
            onBuildModification={() => {
              loadBuilds();
              loadAssets();
            }}
          />
        )}

        <button
          onClick={() => setIsBuildCreationPopupOpen(true)}
          className="bg-gray-200 border-gray-400 p-1 hover:cursor-pointer"
        >
          Create New Build
        </button>

        {isBuildCreationPopupOpen && (
          <BuildCreationPopup
            onClose={() => setIsBuildCreationPopupOpen(false)}
            onAssetCreation={() => {
              // fetches builds and assets to update UI
              loadBuilds();
              loadAssets();
            }}
            assets={assets}
          />
        )}
      </div>
    </>
  );
}
