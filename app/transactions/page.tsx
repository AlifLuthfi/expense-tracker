import Link from "next/link";
import { Plus } from "lucide-react";

import { SearchBar } from "@/components/search-bar";
import { TransactionTable } from "@/components/transaction-table";
import { getCategories, getTransactions } from "@/lib/data";

export default async function TransactionsPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string; type?: string; category?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const transactions = await getTransactions();
  const categories = await getCategories();

  const filteredTransactions = transactions.filter((transaction) => {
    const q = params.q?.toLowerCase() ?? "";
    const type = params.type ?? "ALL";
    const category = params.category ?? "ALL";

    const matchQuery =
      !q ||
      transaction.title.toLowerCase().includes(q) ||
      transaction.description?.toLowerCase().includes(q) ||
      false;
    const matchType = type === "ALL" || transaction.type === type;
    const matchCategory = category === "ALL" || transaction.categoryId === category;

    return matchQuery && matchType && matchCategory;
  });

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Records</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">Transactions</h1>
        </div>
        <Link
          href="/transactions/new"
          className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          Add Transaction
        </Link>
      </div>

      <SearchBar categories={categories} />

      <div className="mt-6">
        <TransactionTable transactions={filteredTransactions} />
      </div>
    </main>
  );
}
