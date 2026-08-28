import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

import { DashboardOverview } from "@/components/dashboard-overview";
import { ExpenseCategoryChart, IncomeExpenseChart } from "@/components/charts";
import { getDashboardSummary, getTransactions } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function HomePage() {
  const summary = await getDashboardSummary();
  const transactions = await getTransactions();

  const categoryData = Object.entries(
    transactions
      .filter((transaction) => transaction.type === "EXPENSE")
      .reduce<Record<string, number>>((acc, transaction) => {
        const key = transaction.category.name;
        acc[key] = (acc[key] ?? 0) + Number(transaction.amount);
        return acc;
      }, {})
  ).map(([name, value]) => ({ name, value }));

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Overview</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        </div>
        <Link
          href="/transactions/new"
          className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          Add Expense
        </Link>
      </div>

      <DashboardOverview
        totalIncome={summary.totalIncome}
        totalExpense={summary.totalExpense}
        totalBalance={summary.totalBalance}
        totalTransactions={summary.totalTransactions}
      />

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <IncomeExpenseChart data={summary.incomeExpenseSeries} />
        <ExpenseCategoryChart data={categoryData} />
      </div>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Recent Transactions</h2>
          <Link href="/transactions" className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600">
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="space-y-3">
          {transactions.slice(0, 5).map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950"
            >
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{transaction.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {transaction.category.name} • {formatDate(transaction.date)}
                </p>
              </div>
              <div className="text-right">
                <p className={transaction.type === "INCOME" ? "font-semibold text-emerald-600" : "font-semibold text-rose-600"}>
                  {transaction.type === "INCOME" ? "+" : "-"}
                  {formatCurrency(Number(transaction.amount))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
