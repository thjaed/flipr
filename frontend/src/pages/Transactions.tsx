import { useEffect, useState } from "react"
import { type TransactionSummaryDto } from "../models/Transaction"
import { getTransactions, recordTransaction } from "../api/transaction";
import { Plus } from "lucide-react";

function renderTransaction(transaction: TransactionSummaryDto) {
    return (
        <li key={transaction.id}
            className="flex items-center gap-6 px-5 py-4 border border-neutral-800 justify-between">
            <p>{transaction.description}</p>
        </li>
    )
}
export default function Transactions() {
    const [transactions, setTransactions] = useState<TransactionSummaryDto[] | null>(null);

    async function loadTransactions() {
        try {
            setTransactions(await getTransactions());
        } catch (e) {
            console.error(e);
        }
    }

    async function handleTransactionCreation() {
        try {
            await recordTransaction();
            loadTransactions();
        } catch (e) {
            console.error(e);
        }
    }

    useEffect(() => {
        loadTransactions();
    }, [])

    return (
        <>
            <div className="flex w-full">
                <main className="flex-1 mx-auto px-10 mt-10 max-w-5xl">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold">Your Transactions</h1>
                        <button

                            className="bg-green-700/80 p-2 hover:cursor-pointer border border-transparent hover:border-white"
                            onClick={() => {
                                handleTransactionCreation()
                            }}
                        >
                            <span className="flex gap-1 px-1 items-center">
                                <Plus size={22} />
                                Record Transaction
                            </span>
                        </button>
                    </div>

                    {transactions && transactions.length > 0 && (
                        <ul className="divide-y divide-neutral-600 border-neutral-600 bg-neutral-950 shadow-sm my-6">

                            {transactions.map((x) => renderTransaction(x))}
                        </ul>
                    )}
                </main>
            </div>
        </>
    )
}