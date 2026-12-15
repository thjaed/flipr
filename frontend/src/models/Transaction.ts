import type { EnumOption } from "./EnumOption";

export interface TransactionSummaryDto {
    id: string,
    date: string,
    type: EnumOption,
    description: string,
    amount: string
}

export interface TransactionCreationDto {
    date: string,
    type: string,
    description: string,
    amount: string,
    notes?: string,
    purchaseAssets: number[]
}
