import type { BuildSummaryDto } from "./Build"
import type { EmbeddedTransactionCreationDto } from "./Transaction"

export interface Asset {
    id: number,
    name: string,
    assetTypeLabel: string,
    assetTypeValue: string,
    purchaseLink: string,
    buildSummary?: BuildSummaryDto,
    buildLabel: string,
    purchaseTransactionId: number,
    listingId: number,
    notes: string
}

export interface AssetCreationDto {
    name: string,
    assetTypeValue: string,
    buildId: number | null,
    newTransaction: EmbeddedTransactionCreationDto | null
}

export interface AssetUpdateDto {
    name?: string,
    assetTypeValue?: string,
    purchaseLink?: string,
    buildId?: string,
    purchaseTransactionId?: number,
    listingId?: number,
    notes?: string
}