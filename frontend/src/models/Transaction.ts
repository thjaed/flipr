import type { EnumOption } from "./EnumOption";

export interface TransactionSummaryDto {
    id: string,
    date: string,
    type: EnumOption,
    memo: string,
    amount: string
}

export interface TransactionCreationDto {
    date: string,
    typeValue: string,
    memo: string,
    amount: number,
    notes?: string,
    purchaseAssets?: number[]
}
