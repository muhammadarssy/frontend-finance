"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useTransactionStore } from "@/stores/transaction-store";
import { useAccountStore } from "@/stores/account-store";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { PieChartComponent } from "@/components/charts/pie-chart";
import { LineChartComponent } from "@/components/charts/line-chart";
import { EXPENSE_CATEGORIES } from "@/constants/categories";
import { Download } from "lucide-react";
import { usePathname } from "next/navigation";

export default function ReportsPage() {
  const pathname = usePathname();
  const transactions = useTransactionStore((state) => state.transactions);
  const accounts = useAccountStore((state) => state.accounts);

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const [startDate, setStartDate] = useState(
    startOfMonth.toISOString().split("T")[0]
  );
  const [endDate, setEndDate] = useState(
    endOfMonth.toISOString().split("T")[0]
  );
  const [selectedAccount, setSelectedAccount] = useState<string>("all");

  const filteredTransactions = useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    return transactions.filter((t) => {
      const date = new Date(t.date);
      const accountMatch =
        selectedAccount === "all" || t.account === selectedAccount;
      return date >= start && date <= end && accountMatch;
    });
  }, [transactions, startDate, endDate, selectedAccount]);

  const { totalIncome, totalExpense, cashflow } = useMemo(() => {
    const income = filteredTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = filteredTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      totalIncome: income,
      totalExpense: expense,
      cashflow: income - expense,
    };
  }, [filteredTransactions]);

  // Expense by category
  const expenseByCategory = useMemo(() => {
    const categoryMap = new Map<string, number>();
    filteredTransactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        const current = categoryMap.get(t.category) || 0;
        categoryMap.set(t.category, current + t.amount);
      });

    return Array.from(categoryMap.entries())
      .map(([category, amount]) => {
        const cat = EXPENSE_CATEGORIES.find((c) => c.id === category);
        return {
          name: cat ? cat.name : category,
          value: amount,
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  // Trend expense (by day)
  const trendExpense = useMemo(() => {
    const dayMap = new Map<string, number>();
    filteredTransactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        const date = new Date(t.date);
        const dayKey = date.toISOString().split("T")[0];
        const current = dayMap.get(dayKey) || 0;
        dayMap.set(dayKey, current + t.amount);
      });

    return Array.from(dayMap.entries())
      .map(([date, amount]) => ({
        name: new Date(date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        value: amount,
      }))
      .sort((a, b) => new Date(a.name).getTime() - new Date(b.name).getTime());
  }, [filteredTransactions]);

  // Top spending
  const topSpending = useMemo(() => {
    return filteredTransactions
      .filter((t) => t.type === "expense")
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 10)
      .map((t) => {
        const cat = EXPENSE_CATEGORIES.find((c) => c.id === t.category);
        return {
          ...t,
          categoryName: cat ? cat.name : t.category,
        };
      });
  }, [filteredTransactions]);

  const handleExport = () => {
    // TODO: Implement CSV export
    alert("Export functionality will be implemented");
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl mb-2">Reports</h1>
          <p className="text-base text-text-secondary">
            Financial insights and analytics
          </p>
        </div>
        <Button variant="secondary" onClick={handleExport}>
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="flex gap-2 border-b border-border">
          <Link
            href="/reports"
            className={`px-4 py-2 text-sm transition-colors ${
              pathname === "/reports"
                ? "text-text-primary border-b-2 border-black dark:border-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Finance
          </Link>
          <Link
            href="/reports/networth"
            className={`px-4 py-2 text-sm transition-colors ${
              pathname === "/reports/networth"
                ? "text-text-primary border-b-2 border-black dark:border-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Net Worth
          </Link>
        </div>
      </div>

      {/* Date Range & Filters */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="account">Account</Label>
              <select
                id="account"
                value={selectedAccount}
                onChange={(e) => setSelectedAccount(e.target.value)}
                className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors mt-2"
              >
                <option value="all">All accounts</option>
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-text-secondary mb-2">Total Income</p>
            <p className="text-2xl font-medium">{formatCurrency(totalIncome)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-text-secondary mb-2">Total Expense</p>
            <p className="text-2xl font-medium">{formatCurrency(totalExpense)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-text-secondary mb-2">Cashflow</p>
            <p
              className={`text-2xl font-medium ${
                cashflow >= 0 ? "text-text-primary" : "text-danger"
              }`}
            >
              {formatCurrency(cashflow)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Expense by Category Chart */}
      {expenseByCategory.length > 0 && (
        <Card className="mb-8">
          <CardContent className="pt-6">
            <h2 className="text-xl mb-6">Expense by Category</h2>
            <PieChartComponent data={expenseByCategory} />
          </CardContent>
        </Card>
      )}

      {/* Trend Expense Chart */}
      {trendExpense.length > 0 && (
        <Card className="mb-8">
          <CardContent className="pt-6">
            <h2 className="text-xl mb-6">Expense Trend</h2>
            <LineChartComponent data={trendExpense} dataKey="value" />
          </CardContent>
        </Card>
      )}

      {/* Top Spending Table */}
      {topSpending.length > 0 && (
        <Card>
          <CardContent className="pt-6">
            <h2 className="text-xl mb-6">Top Spending</h2>
            <div className="space-y-0">
              {topSpending.map((transaction, index) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between py-4 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-text-secondary w-6">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-base">{transaction.categoryName}</p>
                      <p className="text-sm text-text-secondary">
                        {new Date(transaction.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className="text-base font-medium">
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {filteredTransactions.length === 0 && (
        <div className="text-center py-16">
          <p className="text-base text-text-secondary mb-2">
            No transactions in this period
          </p>
          <p className="text-sm text-text-muted">
            Try adjusting the date range or filters
          </p>
        </div>
      )}
    </div>
  );
}
