import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AccountType = "cash" | "bank" | "ewallet" | "investment";

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  currency: string;
  lastUpdated: string;
}

interface AccountState {
  accounts: Account[];
  addAccount: (account: Omit<Account, "id" | "lastUpdated">) => void;
  updateAccount: (id: string, updates: Partial<Account>) => void;
  deleteAccount: (id: string) => void;
  getAccountById: (id: string) => Account | undefined;
  getTotalBalance: () => number;
}

export const useAccountStore = create<AccountState>()(
  persist(
    (set, get) => ({
      accounts: [],
      addAccount: (account) => {
        const newAccount: Account = {
          ...account,
          id: Date.now().toString(),
          lastUpdated: new Date().toISOString(),
        };
        set((state) => ({
          accounts: [...state.accounts, newAccount],
        }));
      },
      updateAccount: (id, updates) => {
        set((state) => ({
          accounts: state.accounts.map((a) =>
            a.id === id
              ? { ...a, ...updates, lastUpdated: new Date().toISOString() }
              : a
          ),
        }));
      },
      deleteAccount: (id) => {
        set((state) => ({
          accounts: state.accounts.filter((a) => a.id !== id),
        }));
      },
      getAccountById: (id) => {
        return get().accounts.find((a) => a.id === id);
      },
      getTotalBalance: () => {
        return get().accounts.reduce((sum, account) => sum + account.balance, 0);
      },
    }),
    {
      name: "account-storage",
    }
  )
);
