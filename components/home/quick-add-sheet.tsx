"use client";

import { useRouter } from "next/navigation";
import { Sheet } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownRight, ArrowLeftRight, TrendingUp } from "lucide-react";

interface QuickAddSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickAddSheet({ open, onOpenChange }: QuickAddSheetProps) {
  const router = useRouter();

  const handleOptionClick = (type: string) => {
    onOpenChange(false);
    // Navigate to appropriate form
    switch (type) {
      case "expense":
        router.push("/transactions/add?type=expense");
        break;
      case "income":
        router.push("/transactions/add?type=income");
        break;
      case "transfer":
        router.push("/transactions/transfer");
        break;
      case "investment":
        router.push("/invest/add");
        break;
    }
  };

  const options = [
    {
      type: "expense",
      label: "Add Expense",
      icon: ArrowDownRight,
      description: "Record an expense",
    },
    {
      type: "income",
      label: "Add Income",
      icon: ArrowUpRight,
      description: "Record income",
    },
    {
      type: "transfer",
      label: "Add Transfer",
      icon: ArrowLeftRight,
      description: "Transfer between accounts",
    },
    {
      type: "investment",
      label: "Add Investment",
      icon: TrendingUp,
      description: "Record investment transaction",
    },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <div className="mb-6">
        <h2 className="text-xl mb-2">Quick Add</h2>
        <p className="text-sm text-text-secondary">
          Choose what you want to add
        </p>
      </div>

      <div className="space-y-3">
        {options.map((option) => {
          const Icon = option.icon;
          return (
            <button
              key={option.type}
              onClick={() => handleOptionClick(option.type)}
              className="w-full flex items-center gap-4 p-4 border-b border-border hover:bg-surface transition-colors text-left"
            >
              <div className="flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-base">{option.label}</p>
                <p className="text-sm text-text-secondary">
                  {option.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        <Button
          variant="secondary"
          className="w-full"
          onClick={() => onOpenChange(false)}
        >
          Cancel
        </Button>
      </div>
    </Sheet>
  );
}
