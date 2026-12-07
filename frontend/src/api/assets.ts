import { type Asset } from "../models/Asset"
import { type EnumOption } from "../models/EnumOption"

export async function getAssets() {
    const response = await fetch("http://localhost:5023/assets");

    if (response.ok) {
        const assets = await response.json() as Asset[];
        return assets;
    } else {
        throw new Error(`Failed to get assets (${response.status})`)
    }
}

export async function createAsset(assetName: string, typeValue: string) {
    const response = await fetch("http://localhost:5023/assets", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ "name": assetName, "assetTypeValue": typeValue }),
    })

    if (response.ok) {
        const asset = await response.json() as Asset;
        return asset;
    } else {
        throw new Error(`Failed to create asset (${response.status})`)
    }
}

export async function deleteAsset(id: number) {
    const response = await fetch(`http://localhost:5023/assets/${id}`, {
        method: "DELETE",
    })

    if (!response.ok) {
        throw new Error(`Failed to delete asset (${response.status})`)
    }
}

export async function getAssetTypes() {
    const response = await fetch("http://localhost:5023/asset-types");

    if (response.ok) {
        const types = (await response.json()) as EnumOption[];
        return types;
    } else {
        throw new Error(`Failed to get asset types (${response.status})`)
    }
}