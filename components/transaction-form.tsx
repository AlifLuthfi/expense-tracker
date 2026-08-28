import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { createTransaction, updateTransaction } from "@/app/actions";

export function TransactionForm({
  mode = "create",
  transaction,
  categories,
}: {
  mode?: "create" | "edit";
  transaction?: {
    id?: string;
    title?: string;
    amount?: number;
    type?: "INCOME" | "EXPENSE";
    categoryId?: string;
    description?: string | null;
    date?: string | Date;
  };
  categories: Array<{ id: string; name: string; type: "INCOME" | "EXPENSE" }>;
}) {
  const defaultType = transaction?.type ?? "EXPENSE";
  const defaultDate = transaction?.date
    ? new Date(transaction.date).toISOString().slice(0, 10)
    : new Date().toISOString().slice(0, 10);

  const action = mode === "edit" && transaction?.id ? updateTransaction.bind(null, transaction.id) : createTransaction;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{mode === "edit" ? "Edit" : "New"}</p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Transaction</h2>
        </div>
        <Link
          href="/transactions"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
      </div>

      <form action={action} className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Type</label>
          <select
            name="type"
            defaultValue={defaultType}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none ring-0 transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="INCOME">Income</option>
            <option value="EXPENSE">Expense</option>
          </select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Title</label>
          <input
            name="title"
            defaultValue={transaction?.title ?? ""}
            placeholder="Contoh: Gaji bulanan"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Amount</label>
          <input
            type="number"
            min="1"
            name="amount"
            defaultValue={transaction?.amount ?? 0}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Date</label>
          <input
            type="date"
            name="date"
            defaultValue={defaultDate}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Category</label>
          <select
            name="categoryId"
            defaultValue={transaction?.categoryId ?? categories[0]?.id ?? ""}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Description</label>
          <textarea
            name="description"
            rows={4}
            defaultValue={transaction?.description ?? ""}
            placeholder="Optional notes"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <div className="flex items-center justify-end gap-3 md:col-span-2">
          <Link
            href="/transactions"
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-500"
          >
            <Save className="h-4 w-4" />
            Save Transaction
          </button>
        </div>
      </form>
    </div>
  );
}
