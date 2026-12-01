import { useEffect, useState } from "react";

function App() {
  async function getAssets() {
    const response = await fetch("http://localhost:5023/assets");

    if (response.status == 200) {
      const assets = await response.json();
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
  const [assets, setAssets] = useState([]);
  const [assetInput, setAssetInput] = useState("");

  return (
    <>
    <h1 className="text-2xl font-bold">Your Assets</h1>
      {assets.map((asset: any) => (
        <p key={asset.id} className="text-lg font-bold">{asset.name}</p>
      ))}
      <input onChange={(e) => setAssetInput(e.target.value)}placeholder="Asset name" className="border"></input>
      <button onClick={createAsset} className="bg-gray-200 border-gray-400 p-1 hover:cursor-pointer">Create</button>
    </>
  );
}

export default App;
