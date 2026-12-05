export interface Asset {
    id: number,
    name: string,
    assetTypeLabel: string,
    assetTypeValue: string,
    purchaseCost: string,
    purchaseLink: string,
    buildId: number,
    purchaseTransactionId: number,
    listingId: number,
    notes: string
}

export interface AssetTypeOption {
    label: string,
    value: string
}