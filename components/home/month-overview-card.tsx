"use client";

import { useMemo } from "react";
import { useTransactionStore } from "@/stores/transaction-store";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export function MonthOverviewCard() {
  const transactions = useTransactionStore((state) => state.transactions);

  const { income, expense, cashflow } = useMemo(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const monthTransactions = transactions.filter((t) => {
      const date = new Date(t.date);
      return date >= startOfMonth && date <= endOfMonth;
    });

    const income = monthTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = monthTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const cashflow = income - expense;

    return { income, expense, cashflow };
  }, [transactions]);

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="mb-4">
          <p className="text-sm text-text-secondary mb-2">This Month</p>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Income</span>
            <span className="text-base font-medium">{formatCurrency(income)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Expense</span>
            <span className="text-base font-medium">{formatCurrency(expense)}</span>
          </div>
          <div className="border-t border-border pt-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">Cashflow</span>
              <span
                className={`text-base font-medium ${
                  cashflow >= 0 ? "text-text-primary" : "text-danger"
                }`}
              >
                {formatCurrency(cashflow)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
