"use client";

import { useState } from "react";
import Link from "next/link";
import { useAccountStore } from "@/stores/account-store";
import { formatCurrency, formatDateShort } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Wallet, CreditCard, Smartphone, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AccountsPage() {
  const accounts = useAccountStore((state) => state.accounts);
  const getTotalBalance = useAccountStore((state) => state.getTotalBalance);
  const deleteAccount = useAccountStore((state) => state.deleteAccount);

  const [deletingId, setDeletingId] = useState<string | null>(null);

  const totalBalance = getTotalBalance();

  const getAccountIcon = (type: string) => {
    switch (type) {
      case "cash":
        return Wallet;
      case "bank":
        return CreditCard;
      case "ewallet":
        return Smartphone;
      case "investment":
        return TrendingUp;
      default:
        return Wallet;
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this account?")) {
      return;
    }

    setDeletingId(id);
    try {
      deleteAccount(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-2xl mb-2">Accounts</h1>
          <p className="text-base text-text-secondary">
            {accounts.length} account{accounts.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/accounts/add">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Account
          </Button>
        </Link>
      </div>

      {/* Total Balance */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-text-secondary mb-2">Total Balance</p>
              <p className="text-2xl font-medium">{formatCurrency(totalBalance)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accounts List */}
      {accounts.length > 0 ? (
        <div className="space-y-4">
          {accounts.map((account) => {
            const Icon = getAccountIcon(account.type);
            return (
              <Card key={account.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/accounts/${account.id}`}
                      className="flex items-center gap-4 flex-1 min-w-0"
                    >
                      <div className="flex-shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-base truncate">{account.name}</p>
                        <p className="text-sm text-text-secondary">
                          {account.type.charAt(0).toUpperCase() + account.type.slice(1)} • Last updated: {formatDateShort(account.lastUpdated)}
                        </p>
                      </div>
                      <div className="flex-shrink-0 ml-4">
                        <p className="text-base font-medium">
                          {formatCurrency(account.balance)}
                        </p>
                        <p className="text-xs text-text-secondary">
                          {account.currency}
                        </p>
                      </div>
                    </Link>
                    <div className="flex gap-2 ml-4">
                      <Link href={`/accounts/${account.id}/edit`}>
                        <Button variant="ghost" size="default" className="px-3">
                          Edit
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="default"
                        className="px-3 text-danger hover:text-danger"
                        onClick={() => handleDelete(account.id)}
                        disabled={deletingId === account.id}
                      >
                        {deletingId === account.id ? "Deleting..." : "Delete"}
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
          <p className="text-base text-text-secondary mb-2">No accounts yet</p>
          <p className="text-sm text-text-muted mb-6">
            Create your first account to get started
          </p>
          <Link href="/accounts/add">
            <Button>Create Account</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
