"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useInvestmentStore } from "@/stores/investment-store";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";

export default function HoldingDetailPage() {
  const params = useParams();
  const ticker = params.ticker as string;

  const holdings = useInvestmentStore((state) => state.getHoldings());
  const investments = useInvestmentStore((state) => state.investments);
  const [activeTab, setActiveTab] = useState<"transactions" | "performance" | "notes">("transactions");

  const holding = holdings.find((h) => h.ticker === ticker);
  const holdingTransactions = investments.filter((inv) => inv.ticker === ticker);

  if (!holding) {
    return (
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <Link
          href="/invest"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <div className="text-center py-16">
          <p className="text-base text-text-secondary mb-2">Holding not found</p>
          <Link href="/invest">
            <Button>Back to Portfolio</Button>
          </Link>
        </div>
      </div>
    );
  }

  const priceChange = holding.currentPrice - holding.averageBuyPrice;
  const priceChangePercent = (priceChange / holding.averageBuyPrice) * 100;

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <Link
        href="/invest"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      {/* Asset Header */}
      <div className="mb-12">
        <h1 className="text-2xl mb-2">{holding.asset}</h1>
        <p className="text-base text-text-secondary mb-4">{holding.ticker}</p>
        <div className="flex items-center gap-4">
          <div>
            <p className="text-sm text-text-secondary mb-1">Current Price</p>
            <p className="text-2xl font-medium">{formatCurrency(holding.currentPrice)}</p>
          </div>
          <div>
            <p className="text-sm text-text-secondary mb-1">Daily Change</p>
            <p
              className={`text-base font-medium flex items-center gap-1 ${
                priceChange >= 0 ? "text-text-primary" : "text-danger"
              }`}
            >
              {priceChange >= 0 ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              {priceChange >= 0 ? "+" : ""}
              {formatCurrency(priceChange)} ({priceChangePercent >= 0 ? "+" : ""}
              {priceChangePercent.toFixed(2)}%)
            </p>
          </div>
        </div>
      </div>

      {/* Holdings Summary */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-text-secondary mb-2">Units</p>
              <p className="text-base font-medium">{holding.units.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary mb-2">Average Buy Price</p>
              <p className="text-base font-medium">{formatCurrency(holding.averageBuyPrice)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary mb-2">Market Value</p>
              <p className="text-base font-medium">{formatCurrency(holding.totalValue)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary mb-2">Unrealized P/L</p>
              <p
                className={`text-base font-medium ${
                  holding.unrealizedPL >= 0 ? "text-text-primary" : "text-danger"
                }`}
              >
                {holding.unrealizedPL >= 0 ? "+" : ""}
                {formatCurrency(holding.unrealizedPL)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex gap-2 border-b border-border">
          <button
            onClick={() => setActiveTab("transactions")}
            className={`px-4 py-2 text-sm transition-colors ${
              activeTab === "transactions"
                ? "text-text-primary border-b-2 border-black dark:border-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Transactions
          </button>
          <button
            onClick={() => setActiveTab("performance")}
            className={`px-4 py-2 text-sm transition-colors ${
              activeTab === "performance"
                ? "text-text-primary border-b-2 border-black dark:border-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Performance
          </button>
          <button
            onClick={() => setActiveTab("notes")}
            className={`px-4 py-2 text-sm transition-colors ${
              activeTab === "notes"
                ? "text-text-primary border-b-2 border-black dark:border-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Notes
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "transactions" && (
          <div className="space-y-4">
            {holdingTransactions.length > 0 ? (
              holdingTransactions
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map((inv) => (
                  <Card key={inv.id}>
                    <CardContent className="pt-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-base font-medium mb-2">
                            {inv.type.charAt(0).toUpperCase() + inv.type.slice(1)}
                          </p>
                          <div className="space-y-1 text-sm text-text-secondary">
                            <p>
                              {inv.units} units @ {formatCurrency(inv.pricePerUnit)}
                            </p>
                            <p>Total: {formatCurrency(inv.units * inv.pricePerUnit)}</p>
                            {inv.fee > 0 && <p>Fee: {formatCurrency(inv.fee)}</p>}
                            <p>{new Date(inv.date).toLocaleDateString()}</p>
                            {inv.note && <p className="mt-2">{inv.note}</p>}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
            ) : (
              <div className="text-center py-12">
                <p className="text-base text-text-secondary">No transactions yet</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "performance" && (
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-text-secondary mb-2">Total Return</p>
                  <p
                    className={`text-2xl font-medium ${
                      holding.unrealizedPL >= 0 ? "text-text-primary" : "text-danger"
                    }`}
                  >
                    {holding.unrealizedPL >= 0 ? "+" : ""}
                    {formatCurrency(holding.unrealizedPL)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary mb-2">Return Percentage</p>
                  <p
                    className={`text-base font-medium ${
                      priceChangePercent >= 0 ? "text-text-primary" : "text-danger"
                    }`}
                  >
                    {priceChangePercent >= 0 ? "+" : ""}
                    {priceChangePercent.toFixed(2)}%
                  </p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-sm text-text-secondary mb-2">Performance Summary</p>
                  <p className="text-sm text-text-secondary">
                    Chart visualization will be added here
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "notes" && (
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-text-secondary">
                Notes feature will be added here
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
