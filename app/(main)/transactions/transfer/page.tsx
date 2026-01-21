"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTransactionStore } from "@/stores/transaction-store";
import { useAccountStore } from "@/stores/account-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/ui/form-error";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const transferSchema = z
  .object({
    amount: z.number().min(0.01, "Amount must be greater than 0"),
    fromAccount: z.string().min(1, "From account is required"),
    toAccount: z.string().min(1, "To account is required"),
    date: z.string().min(1, "Date is required"),
    note: z.string().optional(),
  })
  .refine((data) => data.fromAccount !== data.toAccount, {
    message: "From and to accounts must be different",
    path: ["toAccount"],
  });

type TransferFormData = z.infer<typeof transferSchema>;

export default function TransferPage() {
  const router = useRouter();
  const addTransaction = useTransactionStore((state) => state.addTransaction);
  const accounts = useAccountStore((state) => state.accounts);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<TransferFormData>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
    },
  });

  const fromAccount = watch("fromAccount");

  const onSubmit = async (data: TransferFormData) => {
    try {
      const fromAccountData = accounts.find((a) => a.id === data.fromAccount);
      const toAccountData = accounts.find((a) => a.id === data.toAccount);

      if (!fromAccountData || !toAccountData) {
        toast.error("Account not found");
        return;
      }

      // Create transfer transaction (expense from source, income to destination)
      addTransaction({
        type: "transfer",
        amount: data.amount,
        category: "Transfer",
        account: `${fromAccountData.name} → ${toAccountData.name}`,
        date: data.date,
        note: data.note,
      });

      toast.success("Transfer completed successfully");
      router.push("/transactions");
    } catch (error) {
      toast.error("Failed to complete transfer");
    }
  };

  if (accounts.length < 2) {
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
            Need at least 2 accounts
          </p>
          <p className="text-sm text-text-muted mb-6">
            You need at least 2 accounts to make a transfer
          </p>
          <Link href="/accounts/add">
            <Button>Create Account</Button>
          </Link>
        </div>
      </div>
    );
  }

  const availableToAccounts = accounts.filter(
    (account) => account.id !== fromAccount
  );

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
        <h1 className="text-2xl mb-2">Transfer</h1>
        <p className="text-base text-text-secondary">
          Transfer money between accounts
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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

        {/* From Account */}
        <div>
          <Label htmlFor="fromAccount">From Account</Label>
          <select
            id="fromAccount"
            {...register("fromAccount")}
            className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
          >
            <option value="">Select account</option>
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name} ({account.balance.toLocaleString()})
              </option>
            ))}
          </select>
          <FormError message={errors.fromAccount?.message} />
        </div>

        {/* To Account */}
        <div>
          <Label htmlFor="toAccount">To Account</Label>
          <select
            id="toAccount"
            {...register("toAccount")}
            className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
            disabled={!fromAccount}
          >
            <option value="">Select account</option>
            {availableToAccounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name} ({account.balance.toLocaleString()})
              </option>
            ))}
          </select>
          <FormError message={errors.toAccount?.message} />
          {!fromAccount && (
            <p className="text-sm text-text-muted mt-1">
              Select from account first
            </p>
          )}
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
            Complete Transfer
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
