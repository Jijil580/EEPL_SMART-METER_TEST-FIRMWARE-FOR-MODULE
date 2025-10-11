import { createMaterial } from "../actions";
import Link from "next/link";

export default function NewMaterialPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">New Material</h1>
        <Link href="/materials" className="text-sm text-gray-600 hover:underline">
          Back to Materials
        </Link>
      </div>

      <form action={createMaterial} className="bg-white border rounded p-4 grid gap-4 max-w-xl">
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Name</span>
          <input name="name" required className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">SKU</span>
          <input name="sku" className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Unit</span>
          <input name="unit" placeholder="kg, pcs, m" required className="border rounded px-3 py-2" />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="grid gap-1">
            <span className="text-sm text-gray-600">Initial Stock</span>
            <input type="number" step="0.01" name="stock" defaultValue={0} className="border rounded px-3 py-2" />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-gray-600">Reorder Level</span>
            <input type="number" step="0.01" name="reorderLevel" defaultValue={0} className="border rounded px-3 py-2" />
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button type="submit" className="inline-flex items-center px-3 py-2 rounded bg-black text-white text-sm hover:opacity-90">
            Create
          </button>
          <Link href="/materials" className="text-sm text-gray-600 hover:underline">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
