import type { Asset } from "./Asset";
import type { EnumOption } from "./EnumOption";


export interface TransactionDto {
    id: number,
    date: string,
    type: EnumOption,
    memo: string,
    amount: number,
    notes: string,
    assets: Asset[]
}

export interface TransactionSummaryDto {
    id: number,
    date: string,
    type: EnumOption,
    memo: string,
    amount: number
}

export interface TransactionCreationDto {
    date: string,
    typeValue: string,
    memo: string,
    amount: number,
    notes?: string,
    purchaseAssets?: number[]
}

export interface TransactionEditDto {
    date?: string,
    typeValue?: string,
    memo?: string,
    amount?: number,
    notes?: string,
    purchaseAssets?: number[]
}

export interface AssetTransactionCreationDto {
    memo: string,
    date: string,
    amount: number
}