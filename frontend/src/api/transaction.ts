import type { EnumOption } from "@/models/EnumOption";
import type { TransactionCreationDto, TransactionSummaryDto } from "../models/Transaction";

export async function getTransactions() {
    const response = await fetch("http://localhost:5023/transactions");

    if (response.ok) {
        const transactions = await response.json() as TransactionSummaryDto[];
        return transactions;
    } else {
        throw new Error(`Failed to get transactions (${response.status})`)
    }
}

export async function getTransactionTypes() {
    const response = await fetch("http://localhost:5023/transaction-types");

    if (response.ok) {
        const types = await response.json() as EnumOption[];
        return types;
    } else {
        throw new Error(`Failed to get transaction types (${response.status})`)
    }
}

export async function recordTransaction(transaction: TransactionCreationDto) {
    const response = await fetch("http://localhost:5023/transactions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(transaction)
    })

    if (!response.ok) {
        throw new Error(`Failed to record transaction (${response.status})`)
    }
}