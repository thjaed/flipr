import type { BuildSummaryDto } from "./Build"
import type { EnumOption } from "./EnumOption"
import type { EmbeddedTransactionCreationDto } from "./Transaction"

export interface Asset {
    id: number,
    name: string,
    type: EnumOption,
    buildSummary: BuildSummaryDto | null,
    purchaseTransactionId: number | null,
    notes: string | null,
}

export interface AssetCreationDto {
    name: string,
    typeValue: string,
    buildId: number | null,
    notes: string | null,
    newTransaction: EmbeddedTransactionCreationDto | null
}

export interface AssetUpdateDto {
    name: string | null,
    typeValue: string | null,
    buildId: number | null,
    purchaseTransactionId: number | null,
    notes: string | null
}