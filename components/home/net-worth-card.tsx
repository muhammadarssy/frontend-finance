"use client";

import { useAccountStore } from "@/stores/account-store";
import { useInvestmentStore } from "@/stores/investment-store";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export function NetWorthCard() {
  const getTotalBalance = useAccountStore((state) => state.getTotalBalance);
  const getPortfolioValue = useInvestmentStore(
    (state) => state.getPortfolioValue
  );

  const totalBalance = getTotalBalance();
  const portfolioValue = getPortfolioValue();
  const netWorth = totalBalance + portfolioValue;

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="mb-4">
          <p className="text-sm text-text-secondary mb-2">Net Worth</p>
          <p className="text-2xl font-medium">{formatCurrency(netWorth)}</p>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Cash & Bank</span>
            <span>{formatCurrency(totalBalance)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Investments</span>
            <span>{formatCurrency(portfolioValue)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
