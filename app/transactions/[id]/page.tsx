import { notFound } from "next/navigation";

import { TransactionForm } from "@/components/transaction-form";
import { getCategories, getTransactionById } from "@/lib/data";

export default async function TransactionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const transaction = await getTransactionById(id);
  const categories = await getCategories();

  if (!transaction) {
    notFound();
  }

  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <TransactionForm
        mode="edit"
        categories={categories}
        transaction={{
          id: transaction.id,
          title: transaction.title,
          amount: Number(transaction.amount),
          type: transaction.type,
          categoryId: transaction.categoryId,
          description: transaction.description,
          date: transaction.date,
        }}
      />
    </main>
  );
}
