import type { AssetCreationDto } from "./Asset"
import type { EnumOption } from "./EnumOption"
import type { EmbeddedTransactionCreationDto } from "./Transaction"

export interface Build {
    id: number,
    pcName: string,
    buildStatus: EnumOption,
    notes: string
}

export interface BuildSummaryDto {
    buildId: number,
    pcName: string
}

export interface BuildCreationDto {
    pcAssetId?: number,
    newPC?: AssetCreationDto,
    newAssets: AssetCreationDto[]
    assetIds: number[]
    newTransaction: EmbeddedTransactionCreationDto | null
}

export interface BuildUpdateDto {
    buildStatusValue: string,
    notes?: string,
    assetIds: number[]
}