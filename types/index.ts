export type TransactionType = "INCOME" | "EXPENSE";

export type Category = {
  id: string;
  name: string;
  type: TransactionType;
  icon?: string | null;
  createdAt: Date;
};

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  description?: string | null;
  date: Date;
  type: TransactionType;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
  category: Category;
};

export type DashboardSummary = {
  totalIncome: number;
  totalExpense: number;
  totalBalance: number;
  totalTransactions: number;
  recentTransactions: Transaction[];
  incomeExpenseSeries: Array<{ name: string; income: number; expense: number }>;
  categoryBreakdown: number[];
  categories: Category[];
  expenseCategories: Category[];
  incomeCategories: Category[];
};
