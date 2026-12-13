import type { AssetCreationDto } from "./Asset"
import type { EnumOption } from "./EnumOption"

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
}

export interface BuildUpdateDto {
    buildStatusValue: string,
    notes?: string,
    assetIds: number[]
}