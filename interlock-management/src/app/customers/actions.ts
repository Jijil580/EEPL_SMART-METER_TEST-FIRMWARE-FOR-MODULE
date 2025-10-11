"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createCustomer(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim() || null;
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const address = String(formData.get("address") ?? "").trim() || null;
  if (!name) throw new Error("Name is required");
  await prisma.customer.create({ data: { name, email, phone, address } });
  revalidatePath("/customers");
  redirect("/customers");
}

export async function updateCustomer(id: number, formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim() || null;
  const phone = String(formData.get("phone") ?? "").trim() || null;
  const address = String(formData.get("address") ?? "").trim() || null;
  if (!name) throw new Error("Name is required");
  await prisma.customer.update({ where: { id }, data: { name, email, phone, address } });
  revalidatePath("/customers");
  redirect("/customers");
}

export async function deleteCustomer(id: number) {
  await prisma.customer.delete({ where: { id } });
  revalidatePath("/customers");
  redirect("/customers");
}
