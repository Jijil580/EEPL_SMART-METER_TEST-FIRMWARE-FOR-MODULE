"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function parseNumber(value: FormDataEntryValue | null, fallback = 0): number {
  if (value == null) return fallback;
  const parsed = typeof value === "string" ? parseFloat(value) : Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export async function createMaterial(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim() || null;
  const unit = String(formData.get("unit") ?? "").trim();
  const stock = parseNumber(formData.get("stock"), 0);
  const reorderLevel = parseNumber(formData.get("reorderLevel"), 0);

  if (!name || !unit) {
    throw new Error("Name and unit are required");
  }

  await prisma.material.create({
    data: { name, sku, unit, stock, reorderLevel },
  });

  revalidatePath("/materials");
  redirect("/materials");
}

export async function updateMaterial(id: number, formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim() || null;
  const unit = String(formData.get("unit") ?? "").trim();
  const stock = parseNumber(formData.get("stock"), 0);
  const reorderLevel = parseNumber(formData.get("reorderLevel"), 0);

  if (!name || !unit) {
    throw new Error("Name and unit are required");
  }

  await prisma.material.update({
    where: { id },
    data: { name, sku, unit, stock, reorderLevel },
  });

  revalidatePath("/materials");
  redirect("/materials");
}

export async function deleteMaterial(id: number) {
  await prisma.material.delete({ where: { id } });
  revalidatePath("/materials");
  redirect("/materials");
}
