import { Trash2Icon } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { Transaction } from "@/models/Transaction";
import { getTransactionIcon } from "@/helpers/icons";
import { clsx } from "cn";
import { formatCurrency } from "@/helpers/currency";
import { useState } from "react";

interface TransactionDeletePopupProps {
  transaction?: Transaction;
  onDelete: () => void;
}

export function TransactionDeletePopup(props: TransactionDeletePopupProps) {
  const [open, setOpen] = useState(false);
  
  function getIconElement() {
    if (props.transaction) {
      const Icon = getTransactionIcon(props.transaction.type.value);
      return <Icon size={18} />;
    }
  }

  return (
    <AlertDialog open={open}>
      <AlertDialogTrigger
        render={
          <Button
            className="py-5 px-4"
            variant="destructive"
            onClick={() => setOpen(true)}
          >
            Delete
          </Button>
        }
      />
      <AlertDialogContent className="w-fit max-w-lg!" size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete transaction?</AlertDialogTitle>
          <AlertDialogDescription>
            <div className="flex flex-col w-100 gap-3">
              <p>This will permanently delete this transaction.</p>
              {props.transaction && (
                <div className="flex justify-between mx-auto w-full gap-4 p-4 rounded-lg bg-muted">
                  <div className="flex items-center justify-center gap-3 text-foreground">
                    {getIconElement()}
                    <p className="text-foreground font-semibold whitespace-nowrap">
                      {props.transaction.memo}
                    </p>
                  </div>

                  <p className="whitespace-nowrap">
                    {props.transaction.type.label}
                  </p>
                  <p
                    className={clsx(
                      "whitespace-nowrap text-foreground font-semibold",
                      props.transaction.amount >= 0 && "text-emerald-500",
                    )}
                  >
                    {formatCurrency(props.transaction.amount, "+", "")}
                  </p>
                </div>
              )}
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setOpen(false)} variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={() => {
            props.onDelete()
            setOpen(false)
          }} variant="destructive">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
