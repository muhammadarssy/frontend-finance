"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useBudgetStore } from "@/stores/budget-store";
import { useTransactionStore } from "@/stores/transaction-store";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { EXPENSE_CATEGORIES } from "@/constants/categories";

export default function BudgetPage() {
  const budgets = useBudgetStore((state) => state.budgets);
  const transactions = useTransactionStore((state) => state.transactions);
  const updateSpent = useBudgetStore((state) => state.updateSpent);

  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  // Get budgets for current month
  const monthBudgets = useMemo(() => {
    return budgets.filter((b) => b.month === currentMonth);
  }, [budgets, currentMonth]);

  // Calculate spent for each budget category
  const budgetsWithSpent = useMemo(() => {
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const monthTransactions = transactions.filter((t) => {
      const date = new Date(t.date);
      return (
        date >= startOfMonth &&
        date <= endOfMonth &&
        t.type === "expense"
      );
    });

    return monthBudgets.map((budget) => {
      const spent = monthTransactions
        .filter((t) => t.category === budget.category)
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        ...budget,
        spent,
        percentage: budget.limit > 0 ? (spent / budget.limit) * 100 : 0,
      };
    });
  }, [monthBudgets, transactions, now]);

  const totalBudget = monthBudgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgetsWithSpent.reduce((sum, b) => sum + b.spent, 0);
  const remaining = totalBudget - totalSpent;
  const percentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  const getCategoryName = (categoryId: string) => {
    const category = EXPENSE_CATEGORIES.find((c) => c.id === categoryId);
    return category ? `${category.icon} ${category.name}` : categoryId;
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-2xl mb-2">Budget</h1>
          <p className="text-base text-text-secondary">
            {now.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </p>
        </div>
        <Link href="/budget/set">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Set Budget
          </Button>
        </Link>
      </div>

      {/* Total Budget Summary */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="mb-4">
            <p className="text-sm text-text-secondary mb-2">Total Budget</p>
            <div className="flex justify-between items-center mb-2">
              <span className="text-2xl font-medium">{formatCurrency(totalSpent)}</span>
              <span className="text-sm text-text-secondary">
                of {formatCurrency(totalBudget)}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm mb-4">
              <span className="text-text-secondary">Remaining</span>
              <span
                className={remaining >= 0 ? "text-text-primary" : "text-danger"}
              >
                {formatCurrency(remaining)}
              </span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-2 bg-surface border border-border mb-2">
              <div
                className={`h-full transition-all duration-300 ${
                  percentage > 100
                    ? "bg-danger"
                    : percentage > 80
                    ? "bg-text-primary"
                    : "bg-black dark:bg-white"
                }`}
                style={{ width: `${Math.min(percentage, 100)}%` }}
              />
            </div>
            <p className="text-xs text-text-secondary">
              {percentage.toFixed(1)}% used
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Budget List by Category */}
      {budgetsWithSpent.length > 0 ? (
        <div className="space-y-4">
          <h2 className="text-xl mb-4">Budget by Category</h2>
          {budgetsWithSpent.map((budget) => (
            <Card key={budget.id}>
              <CardContent className="pt-6">
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-base font-medium">
                      {getCategoryName(budget.category)}
                    </p>
                    <div className="text-right">
                      <p className="text-base font-medium">
                        {formatCurrency(budget.spent)} / {formatCurrency(budget.limit)}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {formatCurrency(budget.limit - budget.spent)} remaining
                      </p>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-1 bg-surface border border-border mb-2">
                    <div
                      className={`h-full transition-all duration-300 ${
                        budget.percentage > 100
                          ? "bg-danger"
                          : budget.percentage > 80
                          ? "bg-text-primary"
                          : "bg-black dark:bg-white"
                      }`}
                      style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-text-secondary">
                    {budget.percentage.toFixed(1)}% used
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-base text-text-secondary mb-2">No budget set for this month</p>
          <p className="text-sm text-text-muted mb-6">
            Set a budget to track your spending
          </p>
          <Link href="/budget/set">
            <Button>Set Budget</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
