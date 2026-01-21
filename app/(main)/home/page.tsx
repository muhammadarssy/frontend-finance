"use client";

import { Suspense } from "react";
import { GreetingHeader } from "@/components/home/greeting-header";
import { NetWorthCard } from "@/components/home/net-worth-card";
import { MonthOverviewCard } from "@/components/home/month-overview-card";
import { BudgetStatusCard } from "@/components/home/budget-status-card";
import { InvestmentSnapshotCard } from "@/components/home/investment-snapshot-card";
import { RecentActivity } from "@/components/home/recent-activity";
import { FloatingActionButton } from "@/components/home/floating-action-button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

function HomeContent() {
  return (
    <>
      <GreetingHeader />

      <div className="space-y-8 mb-12">
        <NetWorthCard />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MonthOverviewCard />
          <BudgetStatusCard />
        </div>
        <InvestmentSnapshotCard />
      </div>

      <RecentActivity />

      <FloatingActionButton />
    </>
  );
}

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <Suspense fallback={<LoadingSpinner />}>
        <HomeContent />
      </Suspense>
    </div>
  );
}
