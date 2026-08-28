import { getCategories } from "@/lib/data";
import { TransactionForm } from "@/components/transaction-form";

export default async function NewTransactionPage() {
  const categories = await getCategories();

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <TransactionForm categories={categories} />
    </main>
  );
}
