import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WatchlistItem {
  id: string;
  ticker: string;
  name: string;
  currentPrice: number;
  dailyChange: number;
  dailyChangePercent: number;
  addedAt: string;
}

interface WatchlistState {
  items: WatchlistItem[];
  addToWatchlist: (item: Omit<WatchlistItem, "id" | "addedAt">) => void;
  removeFromWatchlist: (id: string) => void;
  updatePrice: (ticker: string, price: number, change: number, changePercent: number) => void;
  isInWatchlist: (ticker: string) => boolean;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addToWatchlist: (item) => {
        // Check if already exists
        if (get().isInWatchlist(item.ticker)) {
          return;
        }
        const newItem: WatchlistItem = {
          ...item,
          id: Date.now().toString(),
          addedAt: new Date().toISOString(),
        };
        set((state) => ({
          items: [...state.items, newItem],
        }));
      },
      removeFromWatchlist: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },
      updatePrice: (ticker, price, change, changePercent) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.ticker === ticker
              ? {
                  ...item,
                  currentPrice: price,
                  dailyChange: change,
                  dailyChangePercent: changePercent,
                }
              : item
          ),
        }));
      },
      isInWatchlist: (ticker) => {
        return get().items.some((item) => item.ticker === ticker);
      },
    }),
    {
      name: "watchlist-storage",
    }
  )
);
