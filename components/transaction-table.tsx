import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";

import { deleteTransaction } from "@/app/actions";
import { formatCurrency, formatDate } from "@/lib/utils";

export function TransactionTable({
  transactions,
}: {
  transactions: Array<{
    id: string;
    title: string;
    type: "INCOME" | "EXPENSE";
    amount: number;
    description?: string | null;
    date: Date | string;
    category: { name: string; icon?: string | null };
  }>;
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <tr>
              <th className="px-5 py-4 font-semibold">Title</th>
              <th className="px-5 py-4 font-semibold">Type</th>
              <th className="px-5 py-4 font-semibold">Category</th>
              <th className="px-5 py-4 font-semibold">Amount</th>
              <th className="px-5 py-4 font-semibold">Date</th>
              <th className="px-5 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-slate-500 dark:text-slate-400">
                  No transactions yet.
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => (
                <tr key={transaction.id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{transaction.title}</p>
                      {transaction.description ? (
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{transaction.description}</p>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={
                        transaction.type === "INCOME"
                          ? "rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700"
                          : "rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-700"
                      }
                    >
                      {transaction.type}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-700 dark:text-slate-200">
                    {transaction.category.icon ?? "•"} {transaction.category.name}
                  </td>
                  <td className={`px-5 py-4 font-semibold ${transaction.type === "INCOME" ? "text-emerald-600" : "text-rose-600"}`}>
                    {transaction.type === "INCOME" ? "+" : "-"}
                    {formatCurrency(Number(transaction.amount))}
                  </td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{formatDate(transaction.date)}</td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/transactions/${transaction.id}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        aria-label="Edit transaction"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <form action={deleteTransaction.bind(null, transaction.id)}>
                        <button
                          type="submit"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rose-200 text-rose-600 transition hover:bg-rose-50 dark:border-rose-900/40 dark:text-rose-300 dark:hover:bg-rose-900/20"
                          aria-label="Delete transaction"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
