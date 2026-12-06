import { useEffect, useState } from "react";
import { type Asset } from "./models/Asset.ts";
import { type Build } from "./models/Build.ts";
import AssetCreationPopup from "./components/AssetCreationPopup.tsx";
import BuildCreationPopup from "./components/BuildCreationPopup.tsx";
import BuildEditPopup from "./components/BuildEditPopup.tsx";

function App() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [builds, setBuilds] = useState<Build[]>([]);
  const [selectedAssetIds, setSelectedAssetIds] = useState<number[]>([]);
  const [buildIdInput, setBuildIdInput] = useState("");
  const [isAssetPopupOpen, setIsAssetPopupOpen] = useState<boolean>(false);
  const [isBuildCreationPopupOpen, setIsBuildCreationPopupOpen] = useState<boolean>(false);
  const [isBuildEditPopupOpen, setIsBuildEditPopupOpen] = useState<boolean>(false);

  async function getAssets() {
    const response = await fetch("http://localhost:5023/assets");

    console.log(response)
    if (response.status == 200) {
      const assets = await response.json() as Asset[];
      setAssets(assets);
    }
  }
  useEffect(() => {
    getAssets()
  }, [])

  async function getBuilds() {
    const response = await fetch("http://localhost:5023/builds");

    if (response.status == 200) {
      const builds = await response.json() as Build[];
      setBuilds(builds);
    }
  }
  useEffect(() => {
    getBuilds();
  }, [])

  async function createAsset(assetName: string, type: string) {
    const response = await fetch("http://localhost:5023/assets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ "name": assetName, "assetTypeValue": type }),
    })

    if (response.status == 200) {
      getAssets()
    }
  }

  async function deleteAsset(id: number) {
    const response = await fetch(`http://localhost:5023/assets/${id}`, {
      method: "DELETE",
    })

    if (response.status == 200) {
      getAssets();
      getBuilds();
    }
  }

  async function deleteBuild(id: number) {
    const response = await fetch(`http://localhost:5023/builds/${id}`, {
      method: "DELETE",
    })

    if (response.status == 200) {
      getAssets();
      getBuilds();
    }
  }


  async function assignAssetsToBuild() {
    console.log(`assigning ${selectedAssetIds}`)
    const response = await fetch(`http://localhost:5023/builds/${buildIdInput}/assets`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ asset_ids: selectedAssetIds })
    })

    if (response.status == 200) {
      getAssets()
      getBuilds()
      setSelectedAssetIds([])
      setBuildIdInput("");
    }
  }

  return (
    <>
      <div className="mb-10 mt-4 mx-2">
        <h1 className="text-2xl font-bold">Your Assets</h1>

        {assets?.map((asset: Asset) => (
          <div key={asset.id} className="flex gap-2 p-2">
            <button
              onClick={() => deleteAsset(asset.id)}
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
              createAsset(assetName, type);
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

      <div className="my-10 mx-2">
        <h1 className="text-2xl font-bold">Your Builds</h1>

        {builds?.map((build: Build) => (
          <div key={build.id} className="flex gap-2 p-2">
            <button
              onClick={() => deleteBuild(build.id)}
              className="bg-gray-300 p-1 hover:cursor-pointer"
            >
              Delete
            </button>
            <button
              onClick={() => setIsBuildEditPopupOpen(true)}
              className="bg-gray-300 p-1 hover:cursor-pointer"
            >
              Edit
            </button>
            <p className="text-lg font-bold">{`${build.pcName} - Build ID ${build.id} - Status: ${build.buildStatus.label}`}</p>

            {isBuildEditPopupOpen && (
              <BuildEditPopup
                onClose={() => setIsBuildEditPopupOpen(false)}
                build={build}
                onBuildModification={() => {
                  getBuilds();
                  getAssets();
                }}
              />
            )}
          </div>
        ))}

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
              getBuilds();
              getAssets();
            }}
            assets={assets}
          />
        )}
      </div>

      <div className="mx-2 my-10">
        <h1 className="text-2xl font-bold">Asset Assignment</h1>

        <div>
          {assets?.map((asset: Asset) => (
            <div key={asset.id} className="flex gap-2 p-2">
              <input
                type="checkbox"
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
              />
              <p>{asset.name}</p>
            </div>
          ))}

          <input
            onChange={(e) => setBuildIdInput(e.target.value)}
            value={buildIdInput}
            className="border"
            type="number"
            placeholder="Build ID"
          ></input>
          <button
            onClick={assignAssetsToBuild}
            className="bg-gray-200 border-gray-400 p-1 hover:cursor-pointer"
          >
            Assign selected assets to this build
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
