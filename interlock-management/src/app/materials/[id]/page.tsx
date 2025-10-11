import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { deleteMaterial, updateMaterial } from "../actions";

export default async function EditMaterialPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) return notFound();

  const material = await prisma.material.findUnique({ where: { id } });
  if (!material) return notFound();

  const doUpdate = updateMaterial.bind(null, id);
  const doDelete = deleteMaterial.bind(null, id);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Edit Material</h1>
        <Link href="/materials" className="text-sm text-gray-600 hover:underline">
          Back to Materials
        </Link>
      </div>

      <form action={doUpdate} className="bg-white border rounded p-4 grid gap-4 max-w-xl">
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Name</span>
          <input name="name" defaultValue={material.name} required className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">SKU</span>
          <input name="sku" defaultValue={material.sku ?? ""} className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Unit</span>
          <input name="unit" defaultValue={material.unit} required className="border rounded px-3 py-2" />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="grid gap-1">
            <span className="text-sm text-gray-600">Stock</span>
            <input type="number" step="0.01" name="stock" defaultValue={material.stock} className="border rounded px-3 py-2" />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-gray-600">Reorder Level</span>
            <input type="number" step="0.01" name="reorderLevel" defaultValue={material.reorderLevel} className="border rounded px-3 py-2" />
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button type="submit" className="inline-flex items-center px-3 py-2 rounded bg-black text-white text-sm hover:opacity-90">
            Save
          </button>
        </div>
      </form>
      <form action={doDelete}>
        <button type="submit" className="inline-flex items-center px-3 py-2 rounded border border-red-600 text-red-600 text-sm hover:bg-red-50">
          Delete
        </button>
      </form>
    </div>
  );
}
