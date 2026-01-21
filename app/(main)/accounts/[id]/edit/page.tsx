"use client";

import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAccountStore, AccountType } from "@/stores/account-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/ui/form-error";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

const accountSchema = z.object({
  name: z.string().min(1, "Account name is required").min(2, "Name must be at least 2 characters"),
  type: z.enum(["cash", "bank", "ewallet", "investment"]),
  balance: z.number().min(0, "Balance cannot be negative"),
  currency: z.string().min(1, "Currency is required"),
});

type AccountFormData = z.infer<typeof accountSchema>;

export default function EditAccountPage() {
  const params = useParams();
  const router = useRouter();
  const accountId = params.id as string;

  const getAccountById = useAccountStore((state) => state.getAccountById);
  const updateAccount = useAccountStore((state) => state.updateAccount);

  const account = getAccountById(accountId);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AccountFormData>({
    resolver: zodResolver(accountSchema),
  });

  useEffect(() => {
    if (account) {
      reset({
        name: account.name,
        type: account.type,
        balance: account.balance,
        currency: account.currency,
      });
    }
  }, [account, reset]);

  const onSubmit = async (data: AccountFormData) => {
    if (!account) return;

    try {
      updateAccount(account.id, {
        name: data.name,
        type: data.type,
        balance: data.balance,
        currency: data.currency,
      });

      toast.success("Account updated successfully");
      router.push(`/accounts/${account.id}`);
    } catch (error) {
      toast.error("Failed to update account");
    }
  };

  if (!account) {
    return (
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <Link
          href="/accounts"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <div className="text-center py-16">
          <p className="text-base text-text-secondary mb-2">Account not found</p>
          <Link href="/accounts">
            <Button>Back to Accounts</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <Link
        href={`/accounts/${account.id}`}
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="mb-12">
        <h1 className="text-2xl mb-2">Edit Account</h1>
        <p className="text-base text-text-secondary">
          Update account information
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Account Name */}
        <div>
          <Label htmlFor="name">Account Name</Label>
          <Input
            id="name"
            type="text"
            placeholder="e.g., BCA Savings, Cash Wallet"
            {...register("name")}
          />
          <FormError message={errors.name?.message} />
        </div>

        {/* Account Type */}
        <div>
          <Label htmlFor="type">Account Type</Label>
          <select
            id="type"
            {...register("type")}
            className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
          >
            <option value="cash">Cash</option>
            <option value="bank">Bank</option>
            <option value="ewallet">E-wallet</option>
            <option value="investment">Investment</option>
          </select>
          <FormError message={errors.type?.message} />
        </div>

        {/* Balance */}
        <div>
          <Label htmlFor="balance">Balance</Label>
          <Input
            id="balance"
            type="number"
            step="0.01"
            placeholder="0.00"
            {...register("balance", { valueAsNumber: true })}
          />
          <FormError message={errors.balance?.message} />
        </div>

        {/* Currency */}
        <div>
          <Label htmlFor="currency">Currency</Label>
          <select
            id="currency"
            {...register("currency")}
            className="w-full h-11 px-4 py-3 bg-transparent border-b border-border focus:border-black dark:focus:border-white focus:outline-none transition-colors"
          >
            <option value="IDR">IDR - Indonesian Rupiah</option>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="SGD">SGD - Singapore Dollar</option>
            <option value="MYR">MYR - Malaysian Ringgit</option>
          </select>
          <FormError message={errors.currency?.message} />
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="submit" className="flex-1">
            Save Changes
          </Button>
          <Link href={`/accounts/${account.id}`} className="flex-1">
            <Button variant="secondary" type="button" className="w-full">
              Cancel
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
