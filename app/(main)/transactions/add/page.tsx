"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTransactionStore, TransactionType } from "@/stores/transaction-store";
import { useAccountStore } from "@/stores/account-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/ui/form-error";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/constants/categories";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useLastUsed } from "@/hooks/use-last-used";

const transactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  amount: z.number().min(0.01, "Amount must be greater than 0"),
  category: z.string().min(1, "Category is required"),
  account: z.string().min(1, "Account is required"),
  date: z.string().min(1, "Date is required"),
  note: z.string().optional(),
});

type TransactionFormData = z.infer<typeof transactionSchema>;

export default function AddTransactionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const addTransaction = useTransactionStore((state) => state.addTransaction);
  const accounts = useAccountStore((state) => state.accounts);
  const { preferences, updateLastUsed } = useLastUsed();

  const defaultType = (searchParams.get("type") as TransactionType) || preferences.transactionType || "expense";
  const [transactionType, setTransactionType] = useState<"income" | "expense">(
    defaultType === "income" ? "income" : "expense"
  );

  const categories =
    transactionType === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: transactionType,
      date: new Date().toISOString().split("T")[0],
      account: preferences.account || "",
      category: preferences.category || "",
    },
  });

  const watchedType = watch("type");

  useEffect(() => {
    setValue("type", transactionType);
    setValue("category", ""); // Reset category when type changes
  }, [transactionType, setValue]);

  const onSubmit = async (data: TransactionFormData) => {
    try {
      addTransaction({
        type: data.type,
        amount: data.amount,
        category: data.category,
        account: data.account,
        date: data.date,
        note: data.note,
      });

      // Update last used preferences
      updateLastUsed("account", data.account);
      updateLastUsed("category", data.category);
      updateLastUsed("transactionType", data.type);

      toast.success("Transaction added successfully");
      router.push("/transactions");
    } catch (error) {
      toast.error("Failed to add transaction");
    }
  };

  if (accounts.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <Link
          href="/transactions"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <div className="text-center py-16">
          <p className="text-base text-text-secondary mb-2">
            No accounts found
          </p>
          <p className="text-sm text-text-muted mb-6">
            You need to create an account first
          </p>
          <Link href="/accounts/add">
            <Button>Create Account</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <Link
        href="/transactions"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="mb-12">
        <h1 className="text-2xl mb-2">Add Transaction</h1>
        <p className="text-base text-text-secondary">
          Record a new {transactionType}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Type Toggle */}
        <div>
          <Label>Type</Label>
          <div className="flex gap-2 mt-2">
            <Button
              type="button"
              variant={transactionType === "income" ? "primary" : "secondary"}
              className="flex-1"
              onClick={() => setTransactionType("income")}
            >
              Income
            </Button>
            <Button
              type="button"
              variant={transactionType === "expense" ? "primary" : "secondary"}
              className="flex-1"
              onClick={() => setTransactionType("expense")}
            >
              Expense
            </Button>
          </div>
          <input type="hidden" {...register("type")} />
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
            {categories.map((cat) => (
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

        {/* Date */}
        <div>
          <Label htmlFor="date">Date</Label>
          <Input id="date" type="date" {...register("date")} />
          <FormError message={errors.date?.message} />
        </div>

        {/* Note */}
        <div>
          <Label htmlFor="note">Note (optional)</Label>
          <Input
            id="note"
            type="text"
            placeholder="Add a note..."
            {...register("note")}
          />
          <FormError message={errors.note?.message} />
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="submit" className="flex-1">
            Save Transaction
          </Button>
          <Link href="/transactions" className="flex-1">
            <Button variant="secondary" type="button" className="w-full">
              Cancel
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
