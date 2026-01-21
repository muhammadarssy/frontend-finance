"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useBillStore } from "@/stores/bill-store";
import { formatCurrency, formatDateShort } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Check, X } from "lucide-react";
import { toast } from "sonner";

export default function BillsPage() {
  const bills = useBillStore((state) => state.bills);
  const markAsPaid = useBillStore((state) => state.markAsPaid);
  const markAsUnpaid = useBillStore((state) => state.markAsUnpaid);
  const deleteBill = useBillStore((state) => state.deleteBill);

  const [filter, setFilter] = useState<"all" | "upcoming" | "paid">("upcoming");

  const upcomingBills = useBillStore((state) => state.getUpcomingBills());

  const filteredBills = useMemo(() => {
    switch (filter) {
      case "upcoming":
        return upcomingBills;
      case "paid":
        return bills.filter((b) => b.isPaid);
      default:
        return bills;
    }
  }, [bills, upcomingBills, filter]);

  const handleTogglePaid = (bill: typeof bills[0]) => {
    if (bill.isPaid) {
      markAsUnpaid(bill.id);
      toast.success("Bill marked as unpaid");
    } else {
      markAsPaid(bill.id);
      toast.success("Bill marked as paid");
    }
  };

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this bill?")) {
      return;
    }
    deleteBill(id);
    toast.success("Bill deleted");
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-2xl mb-2">Bills</h1>
          <p className="text-base text-text-secondary">
            {filteredBills.length} bill{filteredBills.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/bills/add">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Bill
          </Button>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-8">
        <Button
          variant={filter === "upcoming" ? "primary" : "secondary"}
          onClick={() => setFilter("upcoming")}
        >
          Upcoming
        </Button>
        <Button
          variant={filter === "paid" ? "primary" : "secondary"}
          onClick={() => setFilter("paid")}
        >
          Paid
        </Button>
        <Button
          variant={filter === "all" ? "primary" : "secondary"}
          onClick={() => setFilter("all")}
        >
          All
        </Button>
      </div>

      {/* Bills List */}
      {filteredBills.length > 0 ? (
        <div className="space-y-4">
          {filteredBills.map((bill) => {
            const daysUntilDue = getDaysUntilDue(bill.dueDate);
            const isOverdue = daysUntilDue < 0 && !bill.isPaid;

            return (
              <Card key={bill.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-base font-medium">{bill.name}</p>
                        {bill.isPaid && (
                          <span className="text-xs px-2 py-0.5 bg-surface border border-border text-text-secondary">
                            Paid
                          </span>
                        )}
                        {isOverdue && !bill.isPaid && (
                          <span className="text-xs px-2 py-0.5 bg-danger/10 border border-danger text-danger">
                            Overdue
                          </span>
                        )}
                      </div>
                      <p className="text-base font-medium mb-2">
                        {formatCurrency(bill.amount)}
                      </p>
                      <div className="space-y-1 text-sm text-text-secondary">
                        <p>Due: {formatDateShort(bill.dueDate)}</p>
                        {!bill.isPaid && (
                          <p>
                            {isOverdue
                              ? `${Math.abs(daysUntilDue)} days overdue`
                              : daysUntilDue === 0
                              ? "Due today"
                              : `${daysUntilDue} days remaining`}
                          </p>
                        )}
                        {bill.isPaid && bill.paidDate && (
                          <p>Paid on: {formatDateShort(bill.paidDate)}</p>
                        )}
                        {bill.repeat !== "none" && (
                          <p>Repeats: {bill.repeat}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="ghost"
                        size="default"
                        className="px-3"
                        onClick={() => handleTogglePaid(bill)}
                      >
                        {bill.isPaid ? (
                          <X className="w-4 h-4" />
                        ) : (
                          <Check className="w-4 h-4" />
                        )}
                      </Button>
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
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-base text-text-secondary mb-2">
            {filter === "upcoming"
              ? "No upcoming bills"
              : filter === "paid"
              ? "No paid bills"
              : "No bills yet"}
          </p>
          <p className="text-sm text-text-muted mb-6">
            {filter === "upcoming"
              ? "All your bills are paid or you haven't added any bills yet"
              : "Start by adding your first bill"}
          </p>
          {filter !== "paid" && (
            <Link href="/bills/add">
              <Button>Add Bill</Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
