"use client";

import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useBillStore, RepeatType, ReminderType } from "@/stores/bill-store";
import { useAccountStore } from "@/stores/account-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/ui/form-error";
import { EXPENSE_CATEGORIES } from "@/constants/categories";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

const billSchema = z.object({
  name: z.string().min(1, "Bill name is required").min(2, "Name must be at least 2 characters"),
  amount: z.number().min(0.01, "Amount must be greater than 0"),
  category: z.string().min(1, "Category is required"),
  account: z.string().min(1, "Account is required"),
  dueDate: z.string().min(1, "Due date is required"),
  repeat: z.enum(["monthly", "weekly", "custom", "none"]),
  reminder: z.enum(["7", "3", "1", "none"]),
});

type BillFormData = z.infer<typeof billSchema>;

export default function EditBillPage() {
  const params = useParams();
  const router = useRouter();
  const billId = params.id as string;

  const bills = useBillStore((state) => state.bills);
  const updateBill = useBillStore((state) => state.updateBill);
  const accounts = useAccountStore((state) => state.accounts);

  const bill = bills.find((b) => b.id === billId);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BillFormData>({
    resolver: zodResolver(billSchema),
  });

  useEffect(() => {
    if (bill) {
      reset({
        name: bill.name,
        amount: bill.amount,
        category: bill.category,
        account: bill.account,
        dueDate: bill.dueDate.split("T")[0],
        repeat: bill.repeat,
        reminder: bill.reminder,
      });
    }
  }, [bill, reset]);

  const onSubmit = async (data: BillFormData) => {
    if (!bill) return;

    try {
      updateBill(bill.id, {
        name: data.name,
        amount: data.amount,
        category: data.category,
        account: data.account,
        dueDate: data.dueDate,
        repeat: data.repeat as RepeatType,
        reminder: data.reminder as ReminderType,
      });

      toast.success("Bill updated successfully");
      router.push("/bills");
    } catch (error) {
      toast.error("Failed to update bill");
    }
  };

  if (!bill) {
    return (
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <Link
          href="/bills"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <div className="text-center py-16">
          <p className="text-base text-text-secondary mb-2">Bill not found</p>
          <Link href="/bills">
            <Button>Back to Bills</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <Link
        href="/bills"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="mb-12">
        <h1 className="text-2xl mb-2">Edit Bill</h1>
        <p className="text-base text-text-secondary">
          Update bill information
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Bill Name */}
        <div>
          <Label htmlFor="name">Bill Name</Label>
          <Input
            id="name"
            type="text"
            placeholder="e.g., Electricity, Internet, Rent"
            {...register("name")}
          />
          <FormError message={errors.name?.message} />
        </div>

        {/* Amount */}
        <div>
          <Label htmlFor="amount">Amount</Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            {...register("amount", { valueAsNumber: true })}
          />
          <FormError message={errors.amount?.message} />
        </div>

        {/* Category */}
        <div>
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            {...register("category")}
            className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
          >
            <option value="">Select category</option>
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
          <FormError message={errors.category?.message} />
        </div>

        {/* Account */}
        <div>
          <Label htmlFor="account">Account</Label>
          <select
            id="account"
            {...register("account")}
            className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
          >
            <option value="">Select account</option>
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name}
              </option>
            ))}
          </select>
          <FormError message={errors.account?.message} />
        </div>

        {/* Due Date */}
        <div>
          <Label htmlFor="dueDate">Due Date</Label>
          <Input id="dueDate" type="date" {...register("dueDate")} />
          <FormError message={errors.dueDate?.message} />
        </div>

        {/* Repeat */}
        <div>
          <Label htmlFor="repeat">Repeat</Label>
          <select
            id="repeat"
            {...register("repeat")}
            className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
          >
            <option value="none">No repeat</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="custom">Custom</option>
          </select>
          <FormError message={errors.repeat?.message} />
        </div>

        {/* Reminder */}
        <div>
          <Label htmlFor="reminder">Reminder</Label>
          <select
            id="reminder"
            {...register("reminder")}
            className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
          >
            <option value="none">No reminder</option>
            <option value="7">7 days before</option>
            <option value="3">3 days before</option>
            <option value="1">1 day before</option>
          </select>
          <FormError message={errors.reminder?.message} />
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="submit" className="flex-1">
            Save Changes
          </Button>
          <Link href="/bills" className="flex-1">
            <Button variant="secondary" type="button" className="w-full">
              Cancel
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
