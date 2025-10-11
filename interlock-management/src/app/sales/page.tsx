import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function SalesPage() {
  const sales = await prisma.sale.findMany({
    orderBy: { date: "desc" },
    include: { customer: true, items: true },
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Sales</h1>
        <Link href="/sales/new" className="inline-flex items-center px-3 py-2 rounded bg-black text-white text-sm hover:opacity-90">
          New Sale
        </Link>
      </div>

      <div className="overflow-x-auto bg-white border rounded">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-3 py-2">Date</th>
              <th className="text-left px-3 py-2">Customer</th>
              <th className="text-right px-3 py-2">Items</th>
              <th className="text-right px-3 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((s) => {
              const total = s.items.reduce((sum, it) => sum + it.quantity * it.unitPrice, 0);
              const itemsCount = s.items.reduce((sum, it) => sum + it.quantity, 0);
              return (
                <tr key={s.id} className="border-t">
                  <td className="px-3 py-2">{new Date(s.date).toLocaleDateString()}</td>
                  <td className="px-3 py-2">{s.customer.name}</td>
                  <td className="px-3 py-2 text-right">{itemsCount}</td>
                  <td className="px-3 py-2 text-right">{total.toFixed(2)}</td>
                </tr>
              );
            })}
            {sales.length === 0 && (
              <tr>
                <td className="px-3 py-8 text-center text-gray-500" colSpan={4}>
                  No sales yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
