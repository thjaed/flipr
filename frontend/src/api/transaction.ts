import type { TransactionSummaryDto } from "../models/Transaction";

export async function getTransactions() {
    const response = await fetch("http://localhost:5023/transactions");

    if (response.ok) {
        const transactions = await response.json() as TransactionSummaryDto[];
        return transactions;
    } else {
        throw new Error(`Failed to get transactions (${response.status})`)
    }
}

export async function recordTransaction() {
    const response = await fetch("http://localhost:5023/transactions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
    })

    if (!response.ok) {
        throw new Error(`Failed to record transaction`)
    }
}