import type { EnumOption } from "@/models/EnumOption";
import type { TransactionCreationDto, TransactionDto, TransactionEditDto, TransactionSummaryDto } from "../models/Transaction";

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
        const text = await response.json()
        throw text
    }
}

export async function getTransaction(id: number) {
    const response = await fetch(`http://localhost:5023/transactions/${id}`);

    if (response.ok) {
        const transaction = await response.json() as TransactionDto;
        return transaction;
    } else {
        const text = await response.json()
        throw text
    }
}

export async function updateTransaction(id: number, transaction: TransactionEditDto) {
    const response = await fetch(`http://localhost:5023/transactions/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(transaction)
    })

    if (!response.ok) {
        const text = await response.json()
        throw text
    }
}

export async function deleteTransaction(id: number) {
    const response = await fetch(`http://localhost:5023/transactions/${id}`, {
        method: "DELETE",
    })

    if (!response.ok) {
        throw await response.json()
    }
}