"use client";

import { Transaction } from "@/stores/transaction-store";
import { formatCurrency, formatDateShort } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight, ArrowLeftRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface TransactionListItemProps {
  transaction: Transaction;
  onClick?: () => void;
}

export function TransactionListItem({
  transaction,
  onClick,
}: TransactionListItemProps) {
  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "income":
        return <ArrowUpRight className="w-5 h-5" />;
      case "expense":
        return <ArrowDownRight className="w-5 h-5" />;
      case "transfer":
        return <ArrowLeftRight className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case "income":
        return "text-text-primary";
      case "expense":
        return "text-danger";
      case "transfer":
        return "text-text-secondary";
      default:
        return "text-text-primary";
    }
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center justify-between py-4 border-b border-border",
        "hover:bg-surface transition-colors text-left",
        onClick && "cursor-pointer"
      )}
    >
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="flex-shrink-0">{getTransactionIcon(transaction.type)}</div>
        <div className="flex-1 min-w-0">
          <p className="text-base truncate">{transaction.category}</p>
          <p className="text-sm text-text-secondary truncate">
            {transaction.account} • {formatDateShort(transaction.date)}
          </p>
          {transaction.note && (
            <p className="text-sm text-text-muted mt-1 truncate">
              {transaction.note}
            </p>
          )}
        </div>
      </div>
      <div className="flex-shrink-0 ml-4">
        <p
          className={cn(
            "text-base font-medium",
            getTransactionColor(transaction.type)
          )}
        >
          {transaction.type === "expense" ? "-" : transaction.type === "income" ? "+" : ""}
          {formatCurrency(transaction.amount)}
        </p>
      </div>
    </button>
  );
}
