"use client";

import { useState } from "react";
import { Sheet } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAccountStore } from "@/stores/account-store";
import { TransactionType } from "@/stores/transaction-store";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/constants/categories";

interface TransactionFilters {
  type?: TransactionType;
  account?: string;
  category?: string;
  minAmount?: number;
  maxAmount?: number;
  startDate?: string;
  endDate?: string;
}

interface TransactionFiltersProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters: TransactionFilters;
  onFiltersChange: (filters: TransactionFilters) => void;
}

export function TransactionFilters({
  open,
  onOpenChange,
  filters,
  onFiltersChange,
}: TransactionFiltersProps) {
  const accounts = useAccountStore((state) => state.accounts);
  const [localFilters, setLocalFilters] = useState<TransactionFilters>(filters);

  const categories =
    localFilters.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleApply = () => {
    onFiltersChange(localFilters);
    onOpenChange(false);
  };

  const handleReset = () => {
    const resetFilters: TransactionFilters = {};
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <div className="mb-6">
        <h2 className="text-xl mb-2">Filters</h2>
        <p className="text-sm text-text-secondary">Filter your transactions</p>
      </div>

      <div className="space-y-6">
        {/* Type Filter */}
        <div>
          <Label>Type</Label>
          <div className="flex gap-2 mt-2">
            <Button
              variant={localFilters.type === "income" ? "primary" : "secondary"}
              size="default"
              className="flex-1"
              onClick={() =>
                setLocalFilters({ ...localFilters, type: "income" })
              }
            >
              Income
            </Button>
            <Button
              variant={localFilters.type === "expense" ? "primary" : "secondary"}
              size="default"
              className="flex-1"
              onClick={() =>
                setLocalFilters({ ...localFilters, type: "expense" })
              }
            >
              Expense
            </Button>
            <Button
              variant={localFilters.type === "transfer" ? "primary" : "secondary"}
              size="default"
              className="flex-1"
              onClick={() =>
                setLocalFilters({ ...localFilters, type: "transfer" })
              }
            >
              Transfer
            </Button>
          </div>
          {localFilters.type && (
            <Button
              variant="ghost"
              size="default"
              className="mt-2 text-sm"
              onClick={() => setLocalFilters({ ...localFilters, type: undefined })}
            >
              Clear type
            </Button>
          )}
        </div>

        {/* Account Filter */}
        {accounts.length > 0 && (
          <div>
            <Label htmlFor="account">Account</Label>
            <select
              id="account"
              value={localFilters.account || ""}
              onChange={(e) =>
                setLocalFilters({
                  ...localFilters,
                  account: e.target.value || undefined,
                })
              }
              className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
            >
              <option value="">All accounts</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Category Filter */}
        {localFilters.type && categories.length > 0 && (
          <div>
            <Label htmlFor="category">Category</Label>
            <select
              id="category"
              value={localFilters.category || ""}
              onChange={(e) =>
                setLocalFilters({
                  ...localFilters,
                  category: e.target.value || undefined,
                })
              }
              className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
            >
              <option value="">All categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Date Range */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="startDate">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              value={localFilters.startDate || ""}
              onChange={(e) =>
                setLocalFilters({
                  ...localFilters,
                  startDate: e.target.value || undefined,
                })
              }
            />
          </div>
          <div>
            <Label htmlFor="endDate">End Date</Label>
            <Input
              id="endDate"
              type="date"
              value={localFilters.endDate || ""}
              onChange={(e) =>
                setLocalFilters({
                  ...localFilters,
                  endDate: e.target.value || undefined,
                })
              }
            />
          </div>
        </div>

        {/* Amount Range */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="minAmount">Min Amount</Label>
            <Input
              id="minAmount"
              type="number"
              placeholder="0"
              value={localFilters.minAmount || ""}
              onChange={(e) =>
                setLocalFilters({
                  ...localFilters,
                  minAmount: e.target.value
                    ? Number(e.target.value)
                    : undefined,
                })
              }
            />
          </div>
          <div>
            <Label htmlFor="maxAmount">Max Amount</Label>
            <Input
              id="maxAmount"
              type="number"
              placeholder="0"
              value={localFilters.maxAmount || ""}
              onChange={(e) =>
                setLocalFilters({
                  ...localFilters,
                  maxAmount: e.target.value
                    ? Number(e.target.value)
                    : undefined,
                })
              }
            />
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <Button className="w-full" onClick={handleApply}>
          Apply Filters
        </Button>
        <Button variant="secondary" className="w-full" onClick={handleReset}>
          Reset
        </Button>
      </div>
    </Sheet>
  );
}
