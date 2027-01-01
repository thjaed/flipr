import type { EmbeddedTransactionForm } from "@/components/EmbeddedTransactionFields";
import type { EmbeddedTransactionErrors, EmbeddedTransactionCreationDto } from "@/models/Transaction";
import { format } from "date-fns";

export function getEmbeddedTransactionCreationDto(transaction: EmbeddedTransactionForm): { errors: EmbeddedTransactionErrors | null, transaction: EmbeddedTransactionCreationDto | null } {
    if (!transaction.memo || transaction.memo.trim() == "") {
        return { transaction: null, errors: { memo: "Memo is required." } };
    }

    if (!transaction.amount) {
        return { transaction: null, errors: { amount: "Amount is required." } };
    }

    if (!transaction.date) {
        return { transaction: null, errors: { date: "Date is required." } };
    }

    if (transaction.url) {
        transaction.url = transaction.url.trim()
        if (transaction.url === "") transaction.url = null
    }


    return {
        errors: null,
        transaction: {
            memo: transaction.memo,
            amount: Math.abs(transaction.amount!) * -1,
            date: format(transaction.date!.toDateString(), "yyyy-MM-dd"),
            url: transaction.url
        }
    }
}