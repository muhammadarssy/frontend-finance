import { create } from "zustand";
import { persist } from "zustand/middleware";

export type RepeatType = "monthly" | "weekly" | "custom" | "none";
export type ReminderType = "7" | "3" | "1" | "none";

export interface Bill {
  id: string;
  name: string;
  amount: number;
  category: string;
  account: string;
  dueDate: string;
  repeat: RepeatType;
  reminder: ReminderType;
  isPaid: boolean;
  paidDate?: string;
  createdAt: string;
}

interface BillState {
  bills: Bill[];
  addBill: (bill: Omit<Bill, "id" | "isPaid" | "createdAt">) => void;
  updateBill: (id: string, updates: Partial<Bill>) => void;
  deleteBill: (id: string) => void;
  markAsPaid: (id: string) => void;
  markAsUnpaid: (id: string) => void;
  getUpcomingBills: () => Bill[];
}

export const useBillStore = create<BillState>()(
  persist(
    (set, get) => ({
      bills: [],
      addBill: (bill) => {
        const newBill: Bill = {
          ...bill,
          id: Date.now().toString(),
          isPaid: false,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          bills: [...state.bills, newBill],
        }));
      },
      updateBill: (id, updates) => {
        set((state) => ({
          bills: state.bills.map((b) =>
            b.id === id ? { ...b, ...updates } : b
          ),
        }));
      },
      deleteBill: (id) => {
        set((state) => ({
          bills: state.bills.filter((b) => b.id !== id),
        }));
      },
      markAsPaid: (id) => {
        set((state) => ({
          bills: state.bills.map((b) =>
            b.id === id
              ? { ...b, isPaid: true, paidDate: new Date().toISOString() }
              : b
          ),
        }));
      },
      markAsUnpaid: (id) => {
        set((state) => ({
          bills: state.bills.map((b) =>
            b.id === id ? { ...b, isPaid: false, paidDate: undefined } : b
          ),
        }));
      },
      getUpcomingBills: () => {
        const now = new Date();
        return get()
          .bills.filter((b) => !b.isPaid && new Date(b.dueDate) >= now)
          .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
      },
    }),
    {
      name: "bill-storage",
    }
  )
);
