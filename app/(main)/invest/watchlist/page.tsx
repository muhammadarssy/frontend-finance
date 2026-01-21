"use client";

import { useState } from "react";
import Link from "next/link";
import { useWatchlistStore } from "@/stores/watchlist-store";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search, X, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner";
import { Sheet } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/ui/form-error";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const addWatchlistSchema = z.object({
  ticker: z.string().min(1, "Ticker is required"),
  name: z.string().min(1, "Asset name is required"),
  currentPrice: z.number().min(0.01, "Price must be greater than 0"),
  dailyChange: z.number(),
  dailyChangePercent: z.number(),
});

type AddWatchlistFormData = z.infer<typeof addWatchlistSchema>;

export default function WatchlistPage() {
  const items = useWatchlistStore((state) => state.items);
  const removeFromWatchlist = useWatchlistStore((state) => state.removeFromWatchlist);
  const addToWatchlist = useWatchlistStore((state) => state.addToWatchlist);
  const isInWatchlist = useWatchlistStore((state) => state.isInWatchlist);

  const [searchQuery, setSearchQuery] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AddWatchlistFormData>({
    resolver: zodResolver(addWatchlistSchema),
    defaultValues: {
      dailyChange: 0,
      dailyChangePercent: 0,
    },
  });

  const filteredItems = items.filter((item) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      item.ticker.toLowerCase().includes(query) ||
      item.name.toLowerCase().includes(query)
    );
  });

  const onSubmit = (data: AddWatchlistFormData) => {
    if (isInWatchlist(data.ticker.toUpperCase())) {
      toast.error("This asset is already in your watchlist");
      return;
    }

    addToWatchlist({
      ticker: data.ticker.toUpperCase(),
      name: data.name,
      currentPrice: data.currentPrice,
      dailyChange: data.dailyChange,
      dailyChangePercent: data.dailyChangePercent,
    });

    toast.success("Added to watchlist");
    reset();
    setSheetOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-2xl mb-2">Watchlist</h1>
          <p className="text-base text-text-secondary">
            {items.length} asset{items.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={() => setSheetOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Asset
        </Button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
          <Input
            type="text"
            placeholder="Search watchlist..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Watchlist Items */}
      {filteredItems.length > 0 ? (
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-base font-medium mb-1">{item.name}</p>
                    <p className="text-sm text-text-secondary mb-4">{item.ticker}</p>
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-sm text-text-secondary mb-1">Price</p>
                        <p className="text-base font-medium">
                          {formatCurrency(item.currentPrice)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary mb-1">Change</p>
                        <p
                          className={`text-base font-medium flex items-center gap-1 ${
                            item.dailyChange >= 0 ? "text-text-primary" : "text-danger"
                          }`}
                        >
                          {item.dailyChange >= 0 ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          {item.dailyChange >= 0 ? "+" : ""}
                          {formatCurrency(item.dailyChange)} ({item.dailyChangePercent >= 0 ? "+" : ""}
                          {item.dailyChangePercent.toFixed(2)}%)
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Link href={`/invest/${item.ticker}`}>
                      <Button variant="secondary" size="default" className="px-3">
                        View
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="default"
                      className="px-3 text-danger hover:text-danger"
                      onClick={() => {
                        removeFromWatchlist(item.id);
                        toast.success("Removed from watchlist");
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-base text-text-secondary mb-2">
            {searchQuery ? "No assets match your search" : "No assets in watchlist"}
          </p>
          <p className="text-sm text-text-muted mb-6">
            {searchQuery
              ? "Try a different search term"
              : "Add assets to track their prices"}
          </p>
          {!searchQuery && (
            <Button onClick={() => setSheetOpen(true)}>Add Asset</Button>
          )}
        </div>
      )}

      {/* Add to Watchlist Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <div className="mb-6">
          <h2 className="text-xl mb-2">Add to Watchlist</h2>
          <p className="text-sm text-text-secondary">
            Add an asset to track its price
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Label htmlFor="ticker">Ticker Symbol</Label>
            <Input
              id="ticker"
              type="text"
              placeholder="e.g., AAPL"
              {...register("ticker")}
              className="uppercase"
            />
            <FormError message={errors.ticker?.message} />
          </div>

          <div>
            <Label htmlFor="name">Asset Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="e.g., Apple Inc."
              {...register("name")}
            />
            <FormError message={errors.name?.message} />
          </div>

          <div>
            <Label htmlFor="currentPrice">Current Price</Label>
            <Input
              id="currentPrice"
              type="number"
              step="0.01"
              placeholder="0.00"
              {...register("currentPrice", { valueAsNumber: true })}
            />
            <FormError message={errors.currentPrice?.message} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="dailyChange">Daily Change</Label>
              <Input
                id="dailyChange"
                type="number"
                step="0.01"
                placeholder="0.00"
                {...register("dailyChange", { valueAsNumber: true })}
              />
              <FormError message={errors.dailyChange?.message} />
            </div>
            <div>
              <Label htmlFor="dailyChangePercent">Change %</Label>
              <Input
                id="dailyChangePercent"
                type="number"
                step="0.01"
                placeholder="0.00"
                {...register("dailyChangePercent", { valueAsNumber: true })}
              />
              <FormError message={errors.dailyChangePercent?.message} />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1">
              Add to Watchlist
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => setSheetOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Sheet>
    </div>
  );
}
