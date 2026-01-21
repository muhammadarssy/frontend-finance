import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Budget {
  id: string;
  category: string;
  limit: number;
  month: string; // YYYY-MM format
  spent: number;
}

interface BudgetState {
  budgets: Budget[];
  addBudget: (budget: Omit<Budget, "id" | "spent">) => void;
  updateBudget: (id: string, updates: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;
  getBudgetsByMonth: (month: string) => Budget[];
  updateSpent: (category: string, amount: number, month: string) => void;
}

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set, get) => ({
      budgets: [],
      addBudget: (budget) => {
        const newBudget: Budget = {
          ...budget,
          id: Date.now().toString(),
          spent: 0,
        };
        set((state) => ({
          budgets: [...state.budgets, newBudget],
        }));
      },
      updateBudget: (id, updates) => {
        set((state) => ({
          budgets: state.budgets.map((b) =>
            b.id === id ? { ...b, ...updates } : b
          ),
        }));
      },
      deleteBudget: (id) => {
        set((state) => ({
          budgets: state.budgets.filter((b) => b.id !== id),
        }));
      },
      getBudgetsByMonth: (month) => {
        return get().budgets.filter((b) => b.month === month);
      },
      updateSpent: (category, amount, month) => {
        set((state) => ({
          budgets: state.budgets.map((b) =>
            b.category === category && b.month === month
              ? { ...b, spent: b.spent + amount }
              : b
          ),
        }));
      },
    }),
    {
      name: "budget-storage",
    }
  )
);
