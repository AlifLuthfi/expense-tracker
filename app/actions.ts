"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { prisma } from "@/lib/prisma";

const transactionSchema = z.object({
  title: z.string().min(1, "Judul wajib diisi."),
  amount: z.coerce.number().positive("Nominal harus lebih dari 0."),
  type: z.enum(["INCOME", "EXPENSE"]),
  categoryId: z.string().min(1, "Kategori wajib dipilih."),
  description: z.string().optional().or(z.literal("")),
  date: z.string().min(1, "Tanggal wajib diisi."),
});

const categorySchema = z.object({
  name: z.string().min(1, "Nama kategori wajib diisi."),
  type: z.enum(["INCOME", "EXPENSE"]),
  icon: z.string().optional().or(z.literal("")),
});

export async function createTransaction(formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());
  const parsed = transactionSchema.safeParse(rawData);

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Data transaksi tidak valid.");
  }

  const { title, amount, type, categoryId, description, date } = parsed.data;

  await prisma.transaction.create({
    data: {
      title,
      amount,
      type,
      categoryId,
      description: description || null,
      date: new Date(date),
    },
  });

  revalidatePath("/");
  revalidatePath("/transactions");
  redirect("/transactions");
}

export async function updateTransaction(id: string, formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());
  const parsed = transactionSchema.safeParse(rawData);

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Data transaksi tidak valid.");
  }

  const { title, amount, type, categoryId, description, date } = parsed.data;

  await prisma.transaction.update({
    where: { id },
    data: {
      title,
      amount,
      type,
      categoryId,
      description: description || null,
      date: new Date(date),
    },
  });

  revalidatePath("/");
  revalidatePath("/transactions");
  revalidatePath(`/transactions/${id}`);
  redirect("/transactions");
}

export async function deleteTransaction(id: string) {
  await prisma.transaction.delete({
    where: { id },
  });

  revalidatePath("/");
  revalidatePath("/transactions");
}

export async function createCategory(formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());
  const parsed = categorySchema.safeParse(rawData);

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Data kategori tidak valid.");
  }

  const { name, type, icon } = parsed.data;

  await prisma.category.create({
    data: {
      name,
      type,
      icon: icon || null,
    },
  });

  revalidatePath("/");
  revalidatePath("/categories");
  redirect("/categories");
}

export async function deleteCategory(id: string) {
  const category = await prisma.category.findUnique({
    where: { id },
    include: { transactions: true },
  });

  if (category && category.transactions.length > 0) {
    throw new Error("Kategori masih digunakan oleh transaksi. Hapus transaksi terlebih dahulu.");
  }

  await prisma.category.delete({ where: { id } });

  revalidatePath("/");
  revalidatePath("/categories");
}
