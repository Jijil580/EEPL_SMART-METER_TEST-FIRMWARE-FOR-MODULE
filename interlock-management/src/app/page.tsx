import { prisma } from "@/lib/prisma";

export default async function Home() {
  const [materialsCount, mats, purchases30, sales30] = await Promise.all([
    prisma.material.count(),
    prisma.material.findMany({ select: { stock: true, reorderLevel: true } }),
    prisma.purchase.count({ where: { date: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } } }),
    prisma.sale.count({ where: { date: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } } }),
  ]);
  const lowStock = mats.filter((m) => m.stock < m.reorderLevel).length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border rounded p-4">
          <div className="text-sm text-gray-500">Materials</div>
          <div className="text-2xl font-bold">{materialsCount}</div>
        </div>
        <div className="bg-white border rounded p-4">
          <div className="text-sm text-gray-500">Low Stock</div>
          <div className="text-2xl font-bold">{lowStock}</div>
        </div>
        <div className="bg-white border rounded p-4">
          <div className="text-sm text-gray-500">Purchases (30d)</div>
          <div className="text-2xl font-bold">{purchases30}</div>
        </div>
        <div className="bg-white border rounded p-4">
          <div className="text-sm text-gray-500">Sales (30d)</div>
          <div className="text-2xl font-bold">{sales30}</div>
        </div>
      </div>
    </div>
  );
}
