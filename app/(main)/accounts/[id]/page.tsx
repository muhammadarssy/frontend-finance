"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAccountStore } from "@/stores/account-store";
import { useTransactionStore } from "@/stores/transaction-store";
import { formatCurrency, formatDateShort } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TransactionListItem } from "@/components/transactions/transaction-list-item";
import { ArrowLeft, Edit } from "lucide-react";

export default function AccountDetailPage() {
  const params = useParams();
  const router = useRouter();
  const accountId = params.id as string;

  const getAccountById = useAccountStore((state) => state.getAccountById);
  const transactions = useTransactionStore((state) => state.transactions);

  const account = getAccountById(accountId);

  const accountTransactions = useMemo(() => {
    if (!account) return [];
    return transactions
      .filter((t) => t.account === account.id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, account]);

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

  const { income, expense } = useMemo(() => {
    let income = 0;
    let expense = 0;

    accountTransactions.forEach((t) => {
      if (t.type === "income") {
        income += t.amount;
      } else if (t.type === "expense") {
        expense += t.amount;
      }
    });

    return { income, expense };
  }, [accountTransactions]);

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
      <Link
        href="/accounts"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="mb-12">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl mb-2">{account.name}</h1>
            <p className="text-base text-text-secondary">
              {account.type.charAt(0).toUpperCase() + account.type.slice(1)} Account
            </p>
          </div>
          <Link href={`/accounts/${account.id}/edit`}>
            <Button variant="secondary">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </Link>
        </div>
      </div>

      {/* Account Summary */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="mb-6">
            <p className="text-sm text-text-secondary mb-2">Current Balance</p>
            <p className="text-2xl font-medium">{formatCurrency(account.balance)}</p>
            <p className="text-xs text-text-secondary mt-1">{account.currency}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
            <div>
              <p className="text-sm text-text-secondary mb-1">Total Income</p>
              <p className="text-base font-medium">{formatCurrency(income)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary mb-1">Total Expense</p>
              <p className="text-base font-medium">{formatCurrency(expense)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl">Transaction History</h2>
          <p className="text-sm text-text-secondary">
            {accountTransactions.length} transaction{accountTransactions.length !== 1 ? "s" : ""}
          </p>
        </div>

        {accountTransactions.length > 0 ? (
          <div className="space-y-0">
            {accountTransactions.map((transaction) => (
              <TransactionListItem
                key={transaction.id}
                transaction={transaction}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-base text-text-secondary mb-2">
              No transactions yet
            </p>
            <p className="text-sm text-text-muted">
              Transactions for this account will appear here
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
