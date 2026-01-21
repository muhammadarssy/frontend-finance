"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useBudgetStore } from "@/stores/budget-store";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/ui/form-error";
import { toast } from "sonner";
import { ArrowLeft, Plus, X } from "lucide-react";
import Link from "next/link";
import { EXPENSE_CATEGORIES } from "@/constants/categories";

interface BudgetItem {
  category: string;
  limit: number;
}

export default function SetBudgetPage() {
  const router = useRouter();
  const addBudget = useBudgetStore((state) => state.addBudget);
  const budgets = useBudgetStore((state) => state.budgets);

  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
  );
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Get existing budgets for selected month
  const existingBudgets = useMemo(() => {
    return budgets.filter((b) => b.month === selectedMonth);
  }, [budgets, selectedMonth]);

  const addBudgetItem = () => {
    setBudgetItems([...budgetItems, { category: "", limit: 0 }]);
  };

  const removeBudgetItem = (index: number) => {
    setBudgetItems(budgetItems.filter((_, i) => i !== index));
  };

  const updateBudgetItem = (index: number, field: keyof BudgetItem, value: string | number) => {
    const updated = [...budgetItems];
    updated[index] = { ...updated[index], [field]: value };
    setBudgetItems(updated);
    // Clear error for this field
    if (errors[`${index}-${field}`]) {
      const newErrors = { ...errors };
      delete newErrors[`${index}-${field}`];
      setErrors(newErrors);
    }
  };

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};

    // Validate budget items
    budgetItems.forEach((item, index) => {
      if (!item.category) {
        newErrors[`${index}-category`] = "Category is required";
      }
      if (item.limit <= 0) {
        newErrors[`${index}-limit`] = "Limit must be greater than 0";
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fix the errors");
      return;
    }

    try {
      // Add all budget items
      budgetItems.forEach((item) => {
        addBudget({
          category: item.category,
          limit: item.limit,
          month: selectedMonth,
        });
      });

      toast.success("Budget set successfully");
      router.push("/budget");
    } catch (error) {
      toast.error("Failed to set budget");
    }
  };

  const getCategoryName = (categoryId: string) => {
    const category = EXPENSE_CATEGORIES.find((c) => c.id === categoryId);
    return category ? `${category.icon} ${category.name}` : categoryId;
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <Link
        href="/budget"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="mb-12">
        <h1 className="text-2xl mb-2">Set Budget</h1>
        <p className="text-base text-text-secondary">
          Set your monthly budget by category
        </p>
      </div>

      <div className="space-y-8">
        {/* Month Selector */}
        <div>
          <Label htmlFor="month">Month</Label>
          <Input
            id="month"
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="mt-2"
          />
        </div>

        {/* Existing Budgets */}
        {existingBudgets.length > 0 && (
          <div>
            <h2 className="text-lg mb-4">Existing Budgets</h2>
            <div className="space-y-2">
              {existingBudgets.map((budget) => (
                <div
                  key={budget.id}
                  className="flex justify-between items-center p-4 border-b border-border"
                >
                  <span className="text-base">
                    {getCategoryName(budget.category)}
                  </span>
                  <span className="text-base font-medium">
                    {formatCurrency(budget.limit)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* New Budget Items */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg">New Budget Items</h2>
            <Button
              type="button"
              variant="secondary"
              onClick={addBudgetItem}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Category
            </Button>
          </div>

          {budgetItems.length > 0 ? (
            <div className="space-y-4">
              {budgetItems.map((item, index) => (
                <div
                  key={index}
                  className="p-4 border-b border-border space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1 space-y-4">
                      {/* Category */}
                      <div>
                        <Label htmlFor={`category-${index}`}>Category</Label>
                        <select
                          id={`category-${index}`}
                          value={item.category}
                          onChange={(e) =>
                            updateBudgetItem(index, "category", e.target.value)
                          }
                          className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors mt-2"
                        >
                          <option value="">Select category</option>
                          {EXPENSE_CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.icon} {cat.name}
                            </option>
                          ))}
                        </select>
                        <FormError message={errors[`${index}-category`]} />
                      </div>

                      {/* Limit */}
                      <div>
                        <Label htmlFor={`limit-${index}`}>Budget Limit</Label>
                        <Input
                          id={`limit-${index}`}
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          value={item.limit || ""}
                          onChange={(e) =>
                            updateBudgetItem(
                              index,
                              "limit",
                              e.target.value ? Number(e.target.value) : 0
                            )
                          }
                          className="mt-2"
                        />
                        <FormError message={errors[`${index}-limit`]} />
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      className="ml-4 text-danger hover:text-danger"
                      onClick={() => removeBudgetItem(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 border-b border-border">
              <p className="text-sm text-text-secondary mb-4">
                No budget items added yet
              </p>
              <Button
                type="button"
                variant="secondary"
                onClick={addBudgetItem}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Category
              </Button>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-4">
          <Button
            onClick={handleSubmit}
            disabled={budgetItems.length === 0}
            className="flex-1"
          >
            Save Budget
          </Button>
          <Link href="/budget" className="flex-1">
            <Button variant="secondary" type="button" className="w-full">
              Cancel
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
