import { ArrowDownCircle, ArrowUpCircle, Wallet, WalletCards } from "lucide-react";

import { DashboardCard } from "@/components/dashboard-card";
import { formatCurrency } from "@/lib/utils";

export function DashboardOverview({
  totalIncome,
  totalExpense,
  totalBalance,
  totalTransactions,
}: {
  totalIncome: number;
  totalExpense: number;
  totalBalance: number;
  totalTransactions: number;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <DashboardCard
        title="Total Balance"
        value={formatCurrency(totalBalance)}
        bonus="Current balance"
        icon={<Wallet className="h-5 w-5" />}
      />
      <DashboardCard
        title="Income"
        value={formatCurrency(totalIncome)}
        bonus="Total income"
        icon={<ArrowUpCircle className="h-5 w-5 text-emerald-600" />}
      />
      <DashboardCard
        title="Expense"
        value={formatCurrency(totalExpense)}
        bonus="Total spending"
        icon={<ArrowDownCircle className="h-5 w-5 text-rose-600" />}
      />
      <DashboardCard
        title="Transactions"
        value={String(totalTransactions)}
        bonus="Total records"
        icon={<WalletCards className="h-5 w-5" />}
      />
    </div>
  );
}
