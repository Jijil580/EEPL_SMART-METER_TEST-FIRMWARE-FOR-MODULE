import { prisma } from "@/lib/prisma";
import Link from "next/link";
import ItemsEditor from "./ItemsEditor";
import { createPurchase } from "../actions";

export default async function NewPurchasePage() {
  const [suppliers, materials] = await Promise.all([
    prisma.supplier.findMany({ orderBy: { name: "asc" } }),
    prisma.material.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">New Purchase</h1>
        <Link href="/purchases" className="text-sm text-gray-600 hover:underline">
          Back to Purchases
        </Link>
      </div>

      <form action={createPurchase} className="bg-white border rounded p-4 grid gap-4">
        <label className="grid gap-1 max-w-xl">
          <span className="text-sm text-gray-600">Supplier</span>
          <select name="supplierId" required className="border rounded px-3 py-2">
            <option value="">Select supplier...</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 max-w-3xl">
          <span className="text-sm text-gray-600">Items</span>
          <ItemsEditor materials={materials.map(m => ({ id: m.id, name: m.name, unit: m.unit }))} />
        </label>
        <label className="grid gap-1 max-w-xl">
          <span className="text-sm text-gray-600">Notes</span>
          <input name="notes" className="border rounded px-3 py-2" />
        </label>

        <div className="flex items-center gap-2">
          <button type="submit" className="inline-flex items-center px-3 py-2 rounded bg-black text-white text-sm hover:opacity-90">
            Create Purchase
          </button>
          <Link href="/purchases" className="text-sm text-gray-600 hover:underline">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
