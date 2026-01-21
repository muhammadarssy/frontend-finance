"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useAccountStore } from "@/stores/account-store";
import { useInvestmentStore } from "@/stores/investment-store";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LineChartComponent } from "@/components/charts/line-chart";
import { PieChartComponent } from "@/components/charts/pie-chart";
import { usePathname } from "next/navigation";

export default function NetWorthReportsPage() {
  const pathname = usePathname();
  const accounts = useAccountStore((state) => state.accounts);
  const getTotalBalance = useAccountStore((state) => state.getTotalBalance);
  const getPortfolioValue = useInvestmentStore(
    (state) => state.getPortfolioValue
  );

  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const endOfYear = new Date(now.getFullYear(), 11, 31);

  const [startDate, setStartDate] = useState(
    startOfYear.toISOString().split("T")[0]
  );
  const [endDate, setEndDate] = useState(
    endOfYear.toISOString().split("T")[0]
  );

  const totalBalance = getTotalBalance();
  const portfolioValue = getPortfolioValue();
  const netWorth = totalBalance + portfolioValue;

  // Net worth trend (monthly)
  const netWorthTrend = useMemo(() => {
    // For now, we'll use current values for all months
    // In a real app, this would track historical net worth
    const months: { name: string; value: number }[] = [];
    const start = new Date(startDate);
    const end = new Date(endDate);

    let current = new Date(start.getFullYear(), start.getMonth(), 1);
    while (current <= end) {
      months.push({
        name: current.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
        value: netWorth, // Use current net worth for all months
      });
      current = new Date(current.getFullYear(), current.getMonth() + 1, 1);
    }

    return months;
  }, [startDate, endDate, netWorth]);

  // Asset breakdown
  const assetBreakdown = useMemo(() => {
    const cashBank = accounts
      .filter((a) => a.type !== "investment")
      .reduce((sum, a) => sum + a.balance, 0);

    return [
      { name: "Cash & Bank", value: cashBank },
      { name: "Investment", value: portfolioValue },
    ].filter((item) => item.value > 0);
  }, [accounts, portfolioValue]);

  // Liabilities (for now, we don't have debt tracking, so this is empty)
  const liabilitiesBreakdown = useMemo(() => {
    // TODO: Add debt tracking
    return [];
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <div className="mb-8">
        <h1 className="text-2xl mb-2">Net Worth Report</h1>
        <p className="text-base text-text-secondary">
          Track your net worth over time
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="flex gap-2 border-b border-border">
          <Link
            href="/reports"
            className={`px-4 py-2 text-sm transition-colors ${
              pathname === "/reports"
                ? "text-text-primary border-b-2 border-black dark:border-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Finance
          </Link>
          <Link
            href="/reports/networth"
            className={`px-4 py-2 text-sm transition-colors ${
              pathname === "/reports/networth"
                ? "text-text-primary border-b-2 border-black dark:border-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Net Worth
          </Link>
        </div>
      </div>

      {/* Date Range */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-2"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Net Worth */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="mb-6">
            <p className="text-sm text-text-secondary mb-2">Current Net Worth</p>
            <p className="text-2xl font-medium">{formatCurrency(netWorth)}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
            <div>
              <p className="text-sm text-text-secondary mb-1">Assets</p>
              <p className="text-base font-medium">
                {formatCurrency(totalBalance + portfolioValue)}
              </p>
            </div>
            <div>
              <p className="text-sm text-text-secondary mb-1">Liabilities</p>
              <p className="text-base font-medium">
                {formatCurrency(0)} {/* TODO: Add debt tracking */}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Net Worth Trend Chart */}
      {netWorthTrend.length > 0 && (
        <Card className="mb-8">
          <CardContent className="pt-6">
            <h2 className="text-xl mb-6">Net Worth Trend</h2>
            <LineChartComponent data={netWorthTrend} dataKey="value" />
          </CardContent>
        </Card>
      )}

      {/* Asset Breakdown */}
      {assetBreakdown.length > 0 && (
        <Card className="mb-8">
          <CardContent className="pt-6">
            <h2 className="text-xl mb-6">Asset Breakdown</h2>
            <PieChartComponent data={assetBreakdown} />
          </CardContent>
        </Card>
      )}

      {/* Liabilities Breakdown */}
      {liabilitiesBreakdown.length > 0 && (
        <Card>
          <CardContent className="pt-6">
            <h2 className="text-xl mb-6">Liabilities Breakdown</h2>
            <PieChartComponent data={liabilitiesBreakdown} />
          </CardContent>
        </Card>
      )}

      {liabilitiesBreakdown.length === 0 && (
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-text-secondary">
              Debt tracking will be added in the future
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
