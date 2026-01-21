"use client";

import { useMemo } from "react";
import { useBudgetStore } from "@/stores/budget-store";
import { useTransactionStore } from "@/stores/transaction-store";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export function BudgetStatusCard() {
  const budgets = useBudgetStore((state) => state.budgets);
  const transactions = useTransactionStore((state) => state.transactions);

  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  const { totalBudget, totalSpent, topCategories } = useMemo(() => {
    const monthBudgets = budgets.filter((b) => b.month === currentMonth);
    const totalBudget = monthBudgets.reduce((sum, b) => sum + b.limit, 0);
    const totalSpent = monthBudgets.reduce((sum, b) => sum + b.spent, 0);

    // Get top 3 categories by spent
    const topCategories = monthBudgets
      .sort((a, b) => b.spent - a.spent)
      .slice(0, 3)
      .map((b) => ({
        category: b.category,
        spent: b.spent,
        limit: b.limit,
        percentage: b.limit > 0 ? (b.spent / b.limit) * 100 : 0,
      }));

    return { totalBudget, totalSpent, topCategories };
  }, [budgets, currentMonth]);

  const percentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="mb-4">
          <p className="text-sm text-text-secondary mb-2">Budget Status</p>
          <div className="flex justify-between items-center mb-2">
            <span className="text-base font-medium">{formatCurrency(totalSpent)}</span>
            <span className="text-sm text-text-secondary">
              of {formatCurrency(totalBudget)}
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-1 bg-surface border border-border mb-4">
            <div
              className="h-full bg-black dark:bg-white transition-all duration-300"
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        </div>
        {topCategories.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs text-text-secondary mb-2">Top Categories</p>
            {topCategories.map((cat) => (
              <div key={cat.category} className="text-sm">
                <div className="flex justify-between mb-1">
                  <span className="text-text-secondary">{cat.category}</span>
                  <span>
                    {formatCurrency(cat.spent)} / {formatCurrency(cat.limit)}
                  </span>
                </div>
                <div className="w-full h-0.5 bg-surface border border-border">
                  <div
                    className="h-full bg-black dark:bg-white transition-all duration-300"
                    style={{ width: `${Math.min(cat.percentage, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
        {topCategories.length === 0 && (
          <p className="text-sm text-text-secondary">No budget set for this month</p>
        )}
      </CardContent>
    </Card>
  );
}
