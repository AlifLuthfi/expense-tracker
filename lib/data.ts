import { prisma } from "@/lib/prisma";
import type { TransactionType } from "@prisma/client";

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: { createdAt: "asc" },
  });
}

export async function getTransactions() {
  return prisma.transaction.findMany({
    include: { category: true },
    orderBy: { date: "desc" },
  });
}

export async function getTransactionById(id: string) {
  return prisma.transaction.findUnique({
    where: { id },
    include: { category: true },
  });
}

export async function getDashboardSummary() {
  const transactions = await getTransactions();
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "INCOME")
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  const totalExpense = transactions
    .filter((transaction) => transaction.type === "EXPENSE")
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  const recentTransactions = [...transactions].slice(0, 5);

  const incomeExpenseSeries = Array.from({ length: 6 }).map((_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (5 - index));
    const dayLabel = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short" }).format(date);

    const income = transactions
      .filter((transaction) => transaction.type === "INCOME" && new Date(transaction.date).toDateString() === date.toDateString())
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const expense = transactions
      .filter((transaction) => transaction.type === "EXPENSE" && new Date(transaction.date).toDateString() === date.toDateString())
      .reduce((sum, item) => sum + Number(item.amount), 0);

    return {
      name: dayLabel,
      income,
      expense,
    };
  });

  const categoryBreakdown = Object.values(
    transactions
      .filter((item) => item.type === "EXPENSE")
      .reduce<Record<string, number>>((acc, item) => {
        const key = item.category.name;
        acc[key] = (acc[key] ?? 0) + Number(item.amount);
        return acc;
      }, {})
  );

  const categories = await getCategories();

  return {
    totalIncome,
    totalExpense,
    totalBalance: totalIncome - totalExpense,
    totalTransactions: transactions.length,
    recentTransactions,
    incomeExpenseSeries,
    categoryBreakdown,
    categories,
    expenseCategories: categories.filter((item) => item.type === "EXPENSE"),
    incomeCategories: categories.filter((item) => item.type === "INCOME"),
  };
}

export function getTransactionTypeColor(type: TransactionType) {
  return type === "INCOME" ? "text-emerald-600 bg-emerald-100" : "text-rose-600 bg-rose-100";
}
