import { useEffect, useState } from "react";
import { type Asset } from "./models/Asset.ts";
import { type Build } from "./models/Build.ts";

function App() {
  const [assets, setAssets] = useState<Asset[]>();
  const [builds, setBuilds] = useState<Build[]>();
  const [assetInput, setAssetInput] = useState("");

  async function getAssets() {
    const response = await fetch("http://localhost:5023/assets");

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

  async function createAsset() {
    const response = await fetch("http://localhost:5023/assets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({"name": assetInput}),
    })

    if (response.status == 200) {
      getAssets()
    }
  }

  async function createBuild() {
    const response = await fetch("http://localhost:5023/builds", {
      method: "POST",
       headers: {
        "Content-Type": "application/json",
      }
    })

    if (response.status == 200) {
      getBuilds();
    }
  }

  async function deleteAsset(id: number) {
    const response = await fetch(`http://localhost:5023/assets/${id}`, {
      method: "DELETE",
    })

    if (response.status == 200) {
      getAssets()
    }
  }
  
  return (
    <>
      <h1 className="text-2xl font-bold">Your Assets</h1>
        {assets?.map((asset: Asset) => (
          <div key={asset.id} className="flex gap-2 p-2">
            <button onClick={() => deleteAsset(asset.id)} className="bg-gray-300 p-1 hover:cursor-pointer">Delete</button>
            <p className="text-lg font-bold">{asset.name}</p>
          </div>
        ))}
        <input onChange={(e) => setAssetInput(e.target.value)} placeholder="Asset name" className="border"></input>
        <button onClick={createAsset} className="bg-gray-200 border-gray-400 p-1 hover:cursor-pointer">Create</button>
        <div className="mt-10">
          {builds?.map((build: Build) => (
            <div key={build.id} className="flex gap-2 p-2">
              <p className="text-lg font-bold">{"Build ID " + build.id}</p>
            </div>
          ))}
        </div>
        <button onClick={createBuild} className="bg-gray-200 border-gray-400 p-1 hover:cursor-pointer">Create Build</button>

    </>
  );
}

export default App;
