import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function PurchasesPage() {
  const purchases = await prisma.purchase.findMany({
    orderBy: { date: "desc" },
    include: { supplier: true, items: true },
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Purchases</h1>
        <Link href="/purchases/new" className="inline-flex items-center px-3 py-2 rounded bg-black text-white text-sm hover:opacity-90">
          New Purchase
        </Link>
      </div>

      <div className="overflow-x-auto bg-white border rounded">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-3 py-2">Date</th>
              <th className="text-left px-3 py-2">Supplier</th>
              <th className="text-right px-3 py-2">Items</th>
              <th className="text-right px-3 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {purchases.map((p) => {
              const total = p.items.reduce((sum, it) => sum + it.quantity * it.unitPrice, 0);
              const itemsCount = p.items.reduce((sum, it) => sum + it.quantity, 0);
              return (
                <tr key={p.id} className="border-t">
                  <td className="px-3 py-2">{new Date(p.date).toLocaleDateString()}</td>
                  <td className="px-3 py-2">{p.supplier.name}</td>
                  <td className="px-3 py-2 text-right">{itemsCount}</td>
                  <td className="px-3 py-2 text-right">{total.toFixed(2)}</td>
                </tr>
              );
            })}
            {purchases.length === 0 && (
              <tr>
                <td className="px-3 py-8 text-center text-gray-500" colSpan={4}>
                  No purchases yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
