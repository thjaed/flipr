export interface Asset {
    id: number,
    name: string,
    assetType: string, // replace with enum
    purchaseCost: string,
    purchaseLink: string,
    buildId: number,
    purchaseTransactionId: number,
    listingId: number,
    notes: string
}