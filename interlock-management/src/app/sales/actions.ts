"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type ItemInput = { materialId: number; quantity: number; unitPrice: number };

function parseItems(formData: FormData): ItemInput[] {
  const raw = String(formData.get("items") ?? "[]");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  const items: ItemInput[] = [];
  for (const entry of parsed) {
    if (typeof entry !== "object" || entry === null) continue;
    const rec = entry as Record<string, unknown>;
    const materialId = Number(rec.materialId);
    const quantity = Number(rec.quantity);
    const unitPriceRaw = Number((rec.unitPrice as number | undefined) ?? 0);
    const unitPrice = Number.isFinite(unitPriceRaw) ? unitPriceRaw : 0;
    if (Number.isFinite(materialId) && materialId > 0 && Number.isFinite(quantity) && quantity > 0) {
      items.push({ materialId, quantity, unitPrice });
    }
  }
  return items;
}

export async function createSale(formData: FormData) {
  const customerId = Number(formData.get("customerId"));
  const notes = String(formData.get("notes") ?? "").trim() || null;
  const items = parseItems(formData);

  if (!Number.isFinite(customerId) || customerId <= 0) {
    throw new Error("Customer is required");
  }
  if (items.length === 0) {
    throw new Error("Add at least one item");
  }

  await prisma.$transaction(async (tx) => {
    const sale = await tx.sale.create({
      data: { customerId, notes },
    });

    for (const it of items) {
      await tx.saleItem.create({
        data: {
          saleId: sale.id,
          materialId: it.materialId,
          quantity: it.quantity,
          unitPrice: it.unitPrice,
        },
      });
      await tx.material.update({
        where: { id: it.materialId },
        data: { stock: { decrement: it.quantity } },
      });
    }
  });

  revalidatePath("/sales");
  revalidatePath("/materials");
  redirect("/sales");
}
