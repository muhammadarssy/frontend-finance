"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useInvestmentStore, InvestmentType } from "@/stores/investment-store";
import { useAccountStore } from "@/stores/account-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/ui/form-error";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const investmentSchema = z.object({
  type: z.enum(["buy", "sell", "dividend", "fee", "deposit", "withdraw"]),
  asset: z.string().min(1, "Asset name is required"),
  ticker: z.string().min(1, "Ticker is required"),
  units: z.number().min(0.0001, "Units must be greater than 0"),
  pricePerUnit: z.number().min(0.01, "Price must be greater than 0"),
  fee: z.number().min(0, "Fee cannot be negative").optional(),
  date: z.string().min(1, "Date is required"),
  account: z.string().min(1, "Account is required"),
  note: z.string().optional(),
});

type InvestmentFormData = z.infer<typeof investmentSchema>;

export default function AddInvestmentPage() {
  const router = useRouter();
  const addInvestment = useInvestmentStore((state) => state.addInvestment);
  const accounts = useAccountStore((state) => state.accounts);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<InvestmentFormData>({
    resolver: zodResolver(investmentSchema),
    defaultValues: {
      type: "buy",
      fee: 0,
      date: new Date().toISOString().split("T")[0],
    },
  });

  const units = watch("units") || 0;
  const pricePerUnit = watch("pricePerUnit") || 0;
  const fee = watch("fee") || 0;
  const total = units * pricePerUnit + fee;

  const onSubmit = async (data: InvestmentFormData) => {
    try {
      addInvestment({
        type: data.type as InvestmentType,
        asset: data.asset,
        ticker: data.ticker.toUpperCase(),
        units: data.units,
        pricePerUnit: data.pricePerUnit,
        fee: data.fee || 0,
        date: data.date,
        account: data.account,
        note: data.note,
      });

      toast.success("Investment transaction added successfully");
      router.push("/invest");
    } catch (error) {
      toast.error("Failed to add investment transaction");
    }
  };

  if (accounts.length === 0) {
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
          <p className="text-base text-text-secondary mb-2">No accounts found</p>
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
        href="/invest"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="mb-12">
        <h1 className="text-2xl mb-2">Add Investment Transaction</h1>
        <p className="text-base text-text-secondary">
          Record a new investment transaction
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Type */}
        <div>
          <Label htmlFor="type">Transaction Type</Label>
          <select
            id="type"
            {...register("type")}
            className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
          >
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
            <option value="dividend">Dividend</option>
            <option value="fee">Fee</option>
            <option value="deposit">Deposit</option>
            <option value="withdraw">Withdraw</option>
          </select>
          <FormError message={errors.type?.message} />
        </div>

        {/* Asset Name */}
        <div>
          <Label htmlFor="asset">Asset Name</Label>
          <Input
            id="asset"
            type="text"
            placeholder="e.g., Apple Inc."
            {...register("asset")}
          />
          <FormError message={errors.asset?.message} />
        </div>

        {/* Ticker */}
        <div>
          <Label htmlFor="ticker">Ticker Symbol</Label>
          <Input
            id="ticker"
            type="text"
            placeholder="e.g., AAPL"
            {...register("ticker")}
            className="uppercase"
          />
          <FormError message={errors.ticker?.message} />
        </div>

        {/* Units and Price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="units">Units</Label>
            <Input
              id="units"
              type="number"
              step="0.0001"
              placeholder="0.0000"
              {...register("units", { valueAsNumber: true })}
            />
            <FormError message={errors.units?.message} />
          </div>
          <div>
            <Label htmlFor="pricePerUnit">Price per Unit</Label>
            <Input
              id="pricePerUnit"
              type="number"
              step="0.01"
              placeholder="0.00"
              {...register("pricePerUnit", { valueAsNumber: true })}
            />
            <FormError message={errors.pricePerUnit?.message} />
          </div>
        </div>

        {/* Total (calculated) */}
        <div>
          <Label>Total</Label>
          <div className="h-11 px-4 py-3 border-b border-border flex items-center">
            <p className="text-base font-medium">{formatCurrency(total)}</p>
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Calculated automatically
          </p>
        </div>

        {/* Fee */}
        <div>
          <Label htmlFor="fee">Fee (optional)</Label>
          <Input
            id="fee"
            type="number"
            step="0.01"
            placeholder="0.00"
            {...register("fee", { valueAsNumber: true })}
          />
          <FormError message={errors.fee?.message} />
        </div>

        {/* Date */}
        <div>
          <Label htmlFor="date">Date</Label>
          <Input id="date" type="date" {...register("date")} />
          <FormError message={errors.date?.message} />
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
          <Link href="/invest" className="flex-1">
            <Button variant="secondary" type="button" className="w-full">
              Cancel
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
