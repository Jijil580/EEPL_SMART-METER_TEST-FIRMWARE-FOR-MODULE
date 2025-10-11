import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function MaterialsPage() {
  const materials = await prisma.material.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Materials</h1>
        <Link
          href="/materials/new"
          className="inline-flex items-center px-3 py-2 rounded bg-black text-white text-sm hover:opacity-90"
        >
          New Material
        </Link>
      </div>

      <div className="overflow-x-auto bg-white border rounded">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-3 py-2">Name</th>
              <th className="text-left px-3 py-2">SKU</th>
              <th className="text-left px-3 py-2">Unit</th>
              <th className="text-right px-3 py-2">Stock</th>
              <th className="text-right px-3 py-2">Reorder</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {materials.map((m) => (
              <tr key={m.id} className="border-t">
                <td className="px-3 py-2">{m.name}</td>
                <td className="px-3 py-2 text-gray-500">{m.sku ?? "—"}</td>
                <td className="px-3 py-2">{m.unit}</td>
                <td className="px-3 py-2 text-right">{m.stock}</td>
                <td className="px-3 py-2 text-right">{m.reorderLevel}</td>
                <td className="px-3 py-2 text-right">
                  <Link className="text-blue-600 hover:underline" href={`/materials/${m.id}`}>
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {materials.length === 0 && (
              <tr>
                <td className="px-3 py-8 text-center text-gray-500" colSpan={6}>
                  No materials yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
