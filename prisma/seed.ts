import { PrismaClient, TransactionType } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categoryCount = await prisma.category.count();

  if (categoryCount > 0) {
    return;
  }

  const defaultCategories = [
    { name: "Gaji", type: TransactionType.INCOME, icon: "💼" },
    { name: "Bonus", type: TransactionType.INCOME, icon: "🎁" },
    { name: "Freelance", type: TransactionType.INCOME, icon: "💻" },
    { name: "Penjualan", type: TransactionType.INCOME, icon: "🛍️" },
    { name: "Lainnya", type: TransactionType.INCOME, icon: "💰" },
    { name: "Makanan", type: TransactionType.EXPENSE, icon: "🍔" },
    { name: "Transportasi", type: TransactionType.EXPENSE, icon: "🚕" },
    { name: "Belanja", type: TransactionType.EXPENSE, icon: "🛒" },
    { name: "Tagihan", type: TransactionType.EXPENSE, icon: "📄" },
    { name: "Hiburan", type: TransactionType.EXPENSE, icon: "🎬" },
    { name: "Pendidikan", type: TransactionType.EXPENSE, icon: "📚" },
    { name: "Kesehatan", type: TransactionType.EXPENSE, icon: "💊" },
    { name: "Lainnya", type: TransactionType.EXPENSE, icon: "🧾" },
  ] as const;

  await prisma.category.createMany({ data: defaultCategories });

  const categories = await prisma.category.findMany();
  const incomeCategoryId = categories.find((c) => c.type === TransactionType.INCOME && c.name === "Gaji")?.id;
  const expenseCategoryId = categories.find((c) => c.type === TransactionType.EXPENSE && c.name === "Makanan")?.id;

  if (!incomeCategoryId || !expenseCategoryId) {
    throw new Error("Default categories not created correctly.");
  }

  await prisma.transaction.createMany({
    data: [
      {
        title: "Gaji Bulan Ini",
        type: TransactionType.INCOME,
        amount: 8000000,
        description: "Pendapatan bulanan",
        date: new Date("2026-08-27T00:00:00.000Z"),
        categoryId: incomeCategoryId,
      },
      {
        title: "Makan Siang",
        type: TransactionType.EXPENSE,
        amount: 25000,
        description: "Makan siang kantor",
        date: new Date("2026-08-25T00:00:00.000Z"),
        categoryId: expenseCategoryId,
      },
      {
        title: "Transportasi",
        type: TransactionType.EXPENSE,
        amount: 45000,
        description: "Ongkos transportasi",
        date: new Date("2026-08-24T00:00:00.000Z"),
        categoryId: categories.find((c) => c.name === "Transportasi")!.id,
      },
      {
        title: "Freelance Design",
        type: TransactionType.INCOME,
        amount: 1500000,
        description: "Pekerjaan sampingan",
        date: new Date("2026-08-20T00:00:00.000Z"),
        categoryId: categories.find((c) => c.name === "Freelance")!.id,
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
