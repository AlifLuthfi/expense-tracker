"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

export function SearchBar({ categories }: { categories: Array<{ id: string; name: string }> }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [type, setType] = useState(searchParams.get("type") ?? "ALL");
  const [category, setCategory] = useState(searchParams.get("category") ?? "ALL");

  const params = useMemo(() => {
    const values = new URLSearchParams();
    if (query) values.set("q", query);
    if (type !== "ALL") values.set("type", type);
    if (category !== "ALL") values.set("category", category);
    return values.toString();
  }, [category, query, type]);

  const applyFilters = () => {
    const next = params ? `?${params}` : "";
    router.push(`/transactions${next}`);
  };

  return (
    <div className="grid gap-3 lg:grid-cols-[2fr_1fr_1fr_auto]">
      <label className="relative block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search transaction"
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </label>

      <select
        value={type}
        onChange={(event) => setType(event.target.value)}
        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      >
        <option value="ALL">All types</option>
        <option value="INCOME">Income</option>
        <option value="EXPENSE">Expense</option>
      </select>

      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      >
        <option value="ALL">All categories</option>
        {categories.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={applyFilters}
        className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-500"
      >
        Apply
      </button>
    </div>
  );
}
