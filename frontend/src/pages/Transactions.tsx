import { useEffect, useState } from "react";
import { type TransactionSummary } from "../models/Transaction";
import { getTransactions } from "../api/transaction";
import { Landmark, Plus } from "lucide-react";
import TransactionCreationFlyout from "../components/TransactionCreationFlyout";
import { TransactionTable } from "@/components/TransactionTable";
import TransactionEditFlyout from "@/components/TransactionEditFlyout";
import { Button } from "@/components/ui/button.tsx";

export default function Transactions() {
  const [transactions, setTransactions] = useState<TransactionSummary[] | null>(
    null,
  );
  const [isCreationFlyoutOpen, setIsCreationFlyoutOpen] = useState(false);
  const [editingTransactionId, setEditingTransactionId] = useState<
    number | null
  >(null);

  async function loadTransactions() {
    try {
      setTransactions(await getTransactions());
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadTransactions();
  }, []);

  return (
    <>
      <div className="flex h-full min-h-0 w-full">
        <main className="min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto mt-10 max-w-5xl px-10">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold">Your Transactions</h1>
              <Button
                size="lg"
                className="px-4 py-5 text-md"
                onClick={() => {
                  setEditingTransactionId(null);
                  setIsCreationFlyoutOpen(true);
                }}
              >
                <span className="flex gap-1 items-center">
                  <Plus className="size-5" />
                  <p>Record Transaction</p>
                </span>
              </Button>
            </div>

            {transactions && transactions.length > 0 ? (
              <TransactionTable
                transactions={
                  transactions && transactions.length > 0 ? transactions : []
                }
                onTransactionClick={(id) => {
                  setIsCreationFlyoutOpen(false);
                  setEditingTransactionId(id);
                }}
              />
            ) : (
              transactions &&
              transactions.length === 0 && (
                <div className="flex flex-col gap-12 items-center justify-center h-[60vh]">
                  <Landmark size={64} />
                  <p className="text-lg">
                    You haven't recorded any transactions yet.
                  </p>
                </div>
              )
            )}
          </div>
        </main>
        <aside>
          <TransactionCreationFlyout
            open={isCreationFlyoutOpen}
            onClose={() => {
              setIsCreationFlyoutOpen(false);
            }}
            onTransactionCreation={() => loadTransactions()}
          />

          <TransactionEditFlyout
            open={editingTransactionId !== null}
            onClose={() => setEditingTransactionId(null)}
            onTransactionEdit={() => loadTransactions()}
            onTransactionDelete={() => loadTransactions()}
            transactonId={editingTransactionId}
          />
        </aside>
      </div>
    </>
  );
}
