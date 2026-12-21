import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { formatCurrency } from "@/helpers/currency";
import { formatDate } from "@/helpers/date";
import { getTransactionIcon } from "@/helpers/icons";
import type { TransactionSummaryDto } from "@/models/Transaction";
import clsx from "clsx";

interface TransactionTableProps {
  transactions: TransactionSummaryDto[];
  onTransactionClick: (id: number) => void;
}

interface RenderTransactionProps {
  transaction: TransactionSummaryDto;
  onClick: () => void;
}

function renderTransaction({ transaction, onClick }: RenderTransactionProps) {
  const Icon = getTransactionIcon(transaction.type.value);

  return (
    <TableRow
      key={transaction.id}
      className="hover:cursor-pointer"
      onClick={onClick}
    >
      <TableCell className="w-px">
        <div className="flex items-center justify-center size-10 p-2 rounded-lg bg-muted">
          <Icon size={18} />
        </div>
      </TableCell>
      <TableCell className="lg:w-100 w-80 whitespace-nowrap">
        <div className="flex flex-col">
          <p className="font-medium">{transaction.memo}</p>
          <p className="text-muted-foreground">{transaction.type.label}</p>
        </div>
      </TableCell>

      <TableCell className="whitespace-nowrap text-muted-foreground">
        {formatDate(transaction.date)}
      </TableCell>
      <TableCell
        className={clsx(
          "w-px text-right whitespace-nowrap font-semibold tabular-nums",
          transaction.amount >= 0 && "text-emerald-500",
        )}
      >
        {formatCurrency(transaction.amount, "+", "")}
      </TableCell>
    </TableRow>
  );
}
export function TransactionTable(props: TransactionTableProps) {
  return (
    <Table className="text-sm">
      <TableBody>
        {props.transactions.map((transaction) =>
          renderTransaction({
            transaction,
            onClick: () => props.onTransactionClick(transaction.id),
          }),
        )}
      </TableBody>
    </Table>
  );
}
