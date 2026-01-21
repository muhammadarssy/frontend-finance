"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useInvestmentStore } from "@/stores/investment-store";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search, TrendingUp, TrendingDown } from "lucide-react";

export default function InvestPage() {
  const holdings = useInvestmentStore((state) => state.getHoldings());
  const getPortfolioValue = useInvestmentStore((state) => state.getPortfolioValue);
  const [searchQuery, setSearchQuery] = useState("");

  const portfolioValue = getPortfolioValue();
  
  const { totalUnrealizedPL, totalRealizedPL } = useMemo(() => {
    const unrealized = holdings.reduce((sum, h) => sum + h.unrealizedPL, 0);
    // Realized P/L would be calculated from sell transactions
    const realized = 0; // TODO: Calculate from sell transactions
    return { totalUnrealizedPL: unrealized, totalRealizedPL: realized };
  }, [holdings]);

  const totalPL = totalUnrealizedPL + totalRealizedPL;

  const filteredHoldings = useMemo(() => {
    if (!searchQuery) return holdings;
    const query = searchQuery.toLowerCase();
    return holdings.filter(
      (h) =>
        h.ticker.toLowerCase().includes(query) ||
        h.asset.toLowerCase().includes(query)
    );
  }, [holdings, searchQuery]);

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-2xl mb-2">Investment Portfolio</h1>
          <p className="text-base text-text-secondary">
            {holdings.length} holding{holdings.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/invest/watchlist">
            <Button variant="secondary">Watchlist</Button>
          </Link>
          <Link href="/invest/add">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Transaction
            </Button>
          </Link>
        </div>
      </div>

      {/* Portfolio Summary */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="mb-6">
            <p className="text-sm text-text-secondary mb-2">Portfolio Value</p>
            <p className="text-2xl font-medium mb-4">{formatCurrency(portfolioValue)}</p>
            <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
              <div>
                <p className="text-sm text-text-secondary mb-1">Unrealized P/L</p>
                <p
                  className={`text-base font-medium ${
                    totalUnrealizedPL >= 0 ? "text-text-primary" : "text-danger"
                  }`}
                >
                  {totalUnrealizedPL >= 0 ? "+" : ""}
                  {formatCurrency(totalUnrealizedPL)}
                </p>
              </div>
              <div>
                <p className="text-sm text-text-secondary mb-1">Realized P/L</p>
                <p
                  className={`text-base font-medium ${
                    totalRealizedPL >= 0 ? "text-text-primary" : "text-danger"
                  }`}
                >
                  {totalRealizedPL >= 0 ? "+" : ""}
                  {formatCurrency(totalRealizedPL)}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
          <Input
            type="text"
            placeholder="Search holdings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Holdings List */}
      {filteredHoldings.length > 0 ? (
        <div className="space-y-4">
          {filteredHoldings.map((holding) => (
            <Link key={holding.ticker} href={`/invest/${holding.ticker}`}>
              <Card className="hover:bg-surface transition-colors cursor-pointer">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-medium mb-1">{holding.asset}</p>
                      <p className="text-sm text-text-secondary mb-4">{holding.ticker}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-text-secondary mb-1">Units</p>
                          <p className="font-medium">{holding.units.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-text-secondary mb-1">Avg Buy</p>
                          <p className="font-medium">{formatCurrency(holding.averageBuyPrice)}</p>
                        </div>
                        <div>
                          <p className="text-text-secondary mb-1">Current Price</p>
                          <p className="font-medium">{formatCurrency(holding.currentPrice)}</p>
                        </div>
                        <div>
                          <p className="text-text-secondary mb-1">Market Value</p>
                          <p className="font-medium">{formatCurrency(holding.totalValue)}</p>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 text-right">
                      <p
                        className={`text-base font-medium mb-1 ${
                          holding.unrealizedPL >= 0 ? "text-text-primary" : "text-danger"
                        }`}
                      >
                        {holding.unrealizedPL >= 0 ? "+" : ""}
                        {formatCurrency(holding.unrealizedPL)}
                      </p>
                      <p
                        className={`text-sm flex items-center justify-end gap-1 ${
                          holding.unrealizedPL >= 0 ? "text-text-primary" : "text-danger"
                        }`}
                      >
                        {holding.unrealizedPL >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        {(
                          ((holding.currentPrice - holding.averageBuyPrice) /
                            holding.averageBuyPrice) *
                          100
                        ).toFixed(2)}
                        %
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-base text-text-secondary mb-2">
            {searchQuery ? "No holdings match your search" : "No holdings yet"}
          </p>
          <p className="text-sm text-text-muted mb-6">
            {searchQuery
              ? "Try a different search term"
              : "Start by adding your first investment transaction"}
          </p>
          {!searchQuery && (
            <Link href="/invest/add">
              <Button>Add Transaction</Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
