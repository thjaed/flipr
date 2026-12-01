import { useEffect, useState } from "react";
import { type Asset } from "./models/Asset.ts";

function App() {
  const [assets, setAssets] = useState<Asset[]>();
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
      <input onChange={(e) => setAssetInput(e.target.value)}placeholder="Asset name" className="border"></input>
      <button onClick={createAsset} className="bg-gray-200 border-gray-400 p-1 hover:cursor-pointer">Create</button>
    </>
  );
}

export default App;
