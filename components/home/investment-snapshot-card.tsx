"use client";

import { useInvestmentStore } from "@/stores/investment-store";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export function InvestmentSnapshotCard() {
  const getPortfolioValue = useInvestmentStore(
    (state) => state.getPortfolioValue
  );
  const getHoldings = useInvestmentStore((state) => state.getHoldings);

  const portfolioValue = getPortfolioValue();
  const holdings = getHoldings();

  // Calculate P/L (simplified - in real app, calculate from holdings)
  const unrealizedPL = holdings.reduce((sum, h) => sum + h.unrealizedPL, 0);
  const realizedPL = 0; // TODO: Calculate from investment transactions
  const totalPL = unrealizedPL + realizedPL;

  // Mock today change (in real app, fetch from API)
  const todayChange = 0;
  const todayChangePercent = portfolioValue > 0 ? (todayChange / portfolioValue) * 100 : 0;

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="mb-4">
          <p className="text-sm text-text-secondary mb-2">Investment Portfolio</p>
          <p className="text-2xl font-medium mb-2">{formatCurrency(portfolioValue)}</p>
          <div className="flex items-center gap-2">
            <span
              className={`text-sm ${
                todayChange >= 0 ? "text-text-primary" : "text-danger"
              }`}
            >
              {todayChange >= 0 ? "+" : ""}
              {formatCurrency(todayChange)} ({todayChangePercent >= 0 ? "+" : ""}
              {todayChangePercent.toFixed(2)}%)
            </span>
            <span className="text-xs text-text-secondary">today</span>
          </div>
        </div>
        <div className="space-y-2 text-sm border-t border-border pt-4">
          <div className="flex justify-between">
            <span className="text-text-secondary">Unrealized P/L</span>
            <span
              className={
                unrealizedPL >= 0 ? "text-text-primary" : "text-danger"
              }
            >
              {formatCurrency(unrealizedPL)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Realized P/L</span>
            <span
              className={realizedPL >= 0 ? "text-text-primary" : "text-danger"}
            >
              {formatCurrency(realizedPL)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
