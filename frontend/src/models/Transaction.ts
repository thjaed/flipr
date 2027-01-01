import type { Asset } from "./Asset";
import type { EnumOption } from "./EnumOption";


export interface Transaction {
    id: number,
    date: string,
    type: EnumOption,
    memo: string,
    amount: number,
    notes: string | null,
    assets: Asset[]
}

export interface TransactionSummary {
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
    notes: string | null
}

export interface TransactionEditDto {
    date: string | null,
    typeValue: string | null,
    memo: string | null,
    amount: number | null,
    notes: string | null
}

export interface EmbeddedTransactionCreationDto {
    memo: string,
    date: string,
    amount: number
}

export interface EmbeddedTransactionErrors {
  form?: string;
  memo?: string;
  amount?: string;
  date?: string;
}