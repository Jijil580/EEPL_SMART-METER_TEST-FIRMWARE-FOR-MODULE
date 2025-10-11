import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteSupplier, updateSupplier } from "../actions";

export default async function EditSupplierPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) return notFound();

  const supplier = await prisma.supplier.findUnique({ where: { id } });
  if (!supplier) return notFound();

  const doUpdate = updateSupplier.bind(null, id);
  const doDelete = deleteSupplier.bind(null, id);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Edit Supplier</h1>
        <Link href="/suppliers" className="text-sm text-gray-600 hover:underline">
          Back to Suppliers
        </Link>
      </div>

      <form action={doUpdate} className="bg-white border rounded p-4 grid gap-4 max-w-xl">
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Name</span>
          <input name="name" defaultValue={supplier.name} required className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Email</span>
          <input name="email" defaultValue={supplier.email ?? ""} className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Phone</span>
          <input name="phone" defaultValue={supplier.phone ?? ""} className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Address</span>
          <input name="address" defaultValue={supplier.address ?? ""} className="border rounded px-3 py-2" />
        </label>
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
