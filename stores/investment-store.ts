import { create } from "zustand";
import { persist } from "zustand/middleware";

export type InvestmentType = "buy" | "sell" | "dividend" | "fee" | "deposit" | "withdraw";

export interface Investment {
  id: string;
  type: InvestmentType;
  asset: string;
  ticker: string;
  units: number;
  pricePerUnit: number;
  fee: number;
  date: string;
  account: string;
  note?: string;
}

export interface Holding {
  ticker: string;
  asset: string;
  units: number;
  averageBuyPrice: number;
  currentPrice: number;
  totalValue: number;
  unrealizedPL: number;
}

interface InvestmentState {
  investments: Investment[];
  addInvestment: (investment: Omit<Investment, "id">) => void;
  updateInvestment: (id: string, updates: Partial<Investment>) => void;
  deleteInvestment: (id: string) => void;
  getHoldings: () => Holding[];
  getPortfolioValue: () => number;
}

export const useInvestmentStore = create<InvestmentState>()(
  persist(
    (set, get) => ({
      investments: [],
      addInvestment: (investment) => {
        const newInvestment: Investment = {
          ...investment,
          id: Date.now().toString(),
        };
        set((state) => ({
          investments: [newInvestment, ...state.investments],
        }));
      },
      updateInvestment: (id, updates) => {
        set((state) => ({
          investments: state.investments.map((i) =>
            i.id === id ? { ...i, ...updates } : i
          ),
        }));
      },
      deleteInvestment: (id) => {
        set((state) => ({
          investments: state.investments.filter((i) => i.id !== id),
        }));
      },
      getHoldings: () => {
        const investments = get().investments;
        const holdingsMap = new Map<string, Holding>();

        investments.forEach((inv) => {
          if (inv.type === "buy" || inv.type === "sell") {
            const existing = holdingsMap.get(inv.ticker) || {
              ticker: inv.ticker,
              asset: inv.asset,
              units: 0,
              averageBuyPrice: 0,
              currentPrice: inv.pricePerUnit, // Use last price as current
              totalValue: 0,
              unrealizedPL: 0,
            };

            if (inv.type === "buy") {
              const totalCost = existing.units * existing.averageBuyPrice + inv.units * inv.pricePerUnit;
              existing.units += inv.units;
              existing.averageBuyPrice = existing.units > 0 ? totalCost / existing.units : 0;
            } else if (inv.type === "sell") {
              existing.units = Math.max(0, existing.units - inv.units);
            }

            existing.currentPrice = inv.pricePerUnit;
            existing.totalValue = existing.units * existing.currentPrice;
            existing.unrealizedPL = (existing.currentPrice - existing.averageBuyPrice) * existing.units;

            if (existing.units > 0) {
              holdingsMap.set(inv.ticker, existing);
            } else {
              holdingsMap.delete(inv.ticker);
            }
          }
        });

        return Array.from(holdingsMap.values());
      },
      getPortfolioValue: () => {
        const holdings = get().getHoldings();
        return holdings.reduce((sum, h) => sum + h.totalValue, 0);
      },
    }),
    {
      name: "investment-storage",
    }
  )
);
