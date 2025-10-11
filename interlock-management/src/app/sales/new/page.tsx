import { prisma } from "@/lib/prisma";
import Link from "next/link";
import ItemsEditor from "./ItemsEditor";
import { createSale } from "../actions";

export default async function NewSalePage() {
  const [customers, materials] = await Promise.all([
    prisma.customer.findMany({ orderBy: { name: "asc" } }),
    prisma.material.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">New Sale</h1>
        <Link href="/sales" className="text-sm text-gray-600 hover:underline">
          Back to Sales
        </Link>
      </div>

      <form action={createSale} className="bg-white border rounded p-4 grid gap-4">
        <label className="grid gap-1 max-w-xl">
          <span className="text-sm text-gray-600">Customer</span>
          <select name="customerId" required className="border rounded px-3 py-2">
            <option value="">Select customer...</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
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
            Create Sale
          </button>
          <Link href="/sales" className="text-sm text-gray-600 hover:underline">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
