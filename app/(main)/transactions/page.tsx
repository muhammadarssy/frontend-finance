"use client";

import { useState, useMemo } from "react";
import { useTransactionStore, TransactionType } from "@/stores/transaction-store";
import { TransactionListItem } from "@/components/transactions/transaction-list-item";
import { TransactionFilters } from "@/components/transactions/transaction-filters";
import { Button } from "@/components/ui/button";
import { Filter, Plus } from "lucide-react";
import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";
import { useRouter } from "next/navigation";

interface TransactionFilters {
  type?: TransactionType;
  account?: string;
  category?: string;
  minAmount?: number;
  maxAmount?: number;
  startDate?: string;
  endDate?: string;
}

export default function TransactionsPage() {
  const router = useRouter();
  const transactions = useTransactionStore((state) => state.transactions);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<TransactionFilters>({});

  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions];

    if (filters.type) {
      filtered = filtered.filter((t) => t.type === filters.type);
    }

    if (filters.account) {
      filtered = filtered.filter((t) => t.account === filters.account);
    }

    if (filters.category) {
      filtered = filtered.filter((t) => t.category === filters.category);
    }

    if (filters.startDate) {
      filtered = filtered.filter(
        (t) => new Date(t.date) >= new Date(filters.startDate!)
      );
    }

    if (filters.endDate) {
      filtered = filtered.filter(
        (t) => new Date(t.date) <= new Date(filters.endDate!)
      );
    }

    if (filters.minAmount !== undefined) {
      filtered = filtered.filter((t) => t.amount >= filters.minAmount!);
    }

    if (filters.maxAmount !== undefined) {
      filtered = filtered.filter((t) => t.amount <= filters.maxAmount!);
    }

    // Sort by date (newest first)
    return filtered.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [transactions, filters]);

  const activeFiltersCount = Object.values(filters).filter(
    (v) => v !== undefined && v !== ""
  ).length;

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-2xl mb-2">Transactions</h1>
          <p className="text-base text-text-secondary">
            {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="secondary"
            onClick={() => setFiltersOpen(true)}
            className="relative"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
            {activeFiltersCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-black dark:bg-white text-white dark:text-black text-xs rounded-full flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </Button>
          <Link href="/transactions/add">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </Link>
        </div>
      </div>

      {filteredTransactions.length > 0 ? (
        <div className="space-y-0">
          {filteredTransactions.map((transaction) => (
            <TransactionListItem
              key={transaction.id}
              transaction={transaction}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={
            transactions.length === 0
              ? "No transactions yet"
              : "No transactions match your filters"
          }
          description={
            transactions.length === 0
              ? "Start by adding your first transaction"
              : "Try adjusting your filters"
          }
          action={
            transactions.length === 0
              ? {
                  label: "Add Transaction",
                  onClick: () => router.push("/transactions/add"),
                }
              : undefined
          }
        />
      )}

      <TransactionFilters
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        filters={filters}
        onFiltersChange={setFilters}
      />
    </div>
  );
}
