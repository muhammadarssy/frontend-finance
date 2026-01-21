"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useBillStore } from "@/stores/bill-store";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, ToggleLeft, ToggleRight } from "lucide-react";
import { toast } from "sonner";

export default function RecurringBillsPage() {
  const bills = useBillStore((state) => state.bills);
  const updateBill = useBillStore((state) => state.updateBill);
  const deleteBill = useBillStore((state) => state.deleteBill);

  const recurringBills = useMemo(() => {
    return bills.filter((b) => b.repeat !== "none");
  }, [bills]);

  const handleToggle = (bill: typeof bills[0]) => {
    // For now, we'll just show a message
    // In a real app, you might want to add an "enabled" field
    toast.info("Toggle functionality - to be implemented");
  };

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this recurring bill?")) {
      return;
    }
    deleteBill(id);
    toast.success("Recurring bill deleted");
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-2xl mb-2">Recurring Bills</h1>
          <p className="text-base text-text-secondary">
            {recurringBills.length} recurring bill{recurringBills.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/bills/add">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Recurring Bill
          </Button>
        </Link>
      </div>

      {recurringBills.length > 0 ? (
        <div className="space-y-4">
          {recurringBills.map((bill) => (
            <Card key={bill.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-base font-medium mb-2">{bill.name}</p>
                    <p className="text-base font-medium mb-2">
                      {formatCurrency(bill.amount)}
                    </p>
                    <div className="space-y-1 text-sm text-text-secondary">
                      <p>Repeats: {bill.repeat}</p>
                      {bill.reminder !== "none" && (
                        <p>Reminder: {bill.reminder} days before</p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleToggle(bill)}
                      className="p-2 hover:bg-surface transition-colors"
                      aria-label="Toggle"
                    >
                      <ToggleRight className="w-5 h-5" />
                    </button>
                    <Link href={`/bills/${bill.id}/edit`}>
                      <Button variant="ghost" size="default" className="px-3">
                        Edit
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="default"
                      className="px-3 text-danger hover:text-danger"
                      onClick={() => handleDelete(bill.id)}
                    >
                      Delete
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
            No recurring bills yet
          </p>
          <p className="text-sm text-text-muted mb-6">
            Create recurring bills to track regular expenses
          </p>
          <Link href="/bills/add">
            <Button>Add Recurring Bill</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
