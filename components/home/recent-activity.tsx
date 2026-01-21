"use client";

import Link from "next/link";
import { useTransactionStore } from "@/stores/transaction-store";
import { formatCurrency, formatDateShort } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight, ArrowLeftRight } from "lucide-react";

export function RecentActivity() {
  const transactions = useTransactionStore((state) => state.transactions);

  const recentTransactions = transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "income":
        return <ArrowUpRight className="w-5 h-5 text-text-primary" />;
      case "expense":
        return <ArrowDownRight className="w-5 h-5 text-text-primary" />;
      case "transfer":
        return <ArrowLeftRight className="w-5 h-5 text-text-primary" />;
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
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl">Recent Activity</h2>
        <Link
          href="/transactions"
          className="text-sm text-text-secondary hover:text-text-primary transition-colors"
        >
          View all
        </Link>
      </div>

      {recentTransactions.length > 0 ? (
        <div className="space-y-4">
          {recentTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between pb-4 border-b border-border last:border-0"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="flex-shrink-0">
                  {getTransactionIcon(transaction.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-base truncate">{transaction.category}</p>
                  <p className="text-sm text-text-secondary">
                    {transaction.account} • {formatDateShort(transaction.date)}
                  </p>
                </div>
              </div>
              <div className="flex-shrink-0">
                <p
                  className={`text-base font-medium ${getTransactionColor(
                    transaction.type
                  )}`}
                >
                  {transaction.type === "expense" ? "-" : "+"}
                  {formatCurrency(transaction.amount)}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-base text-text-secondary mb-2">No transactions yet</p>
          <p className="text-sm text-text-muted">
            Start by adding your first transaction
          </p>
        </div>
      )}
    </div>
  );
}
