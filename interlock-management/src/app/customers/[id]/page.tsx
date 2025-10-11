import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteCustomer, updateCustomer } from "../actions";

export default async function EditCustomerPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) return notFound();

  const customer = await prisma.customer.findUnique({ where: { id } });
  if (!customer) return notFound();

  const doUpdate = updateCustomer.bind(null, id);
  const doDelete = deleteCustomer.bind(null, id);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Edit Customer</h1>
        <Link href="/customers" className="text-sm text-gray-600 hover:underline">
          Back to Customers
        </Link>
      </div>

      <form action={doUpdate} className="bg-white border rounded p-4 grid gap-4 max-w-xl">
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Name</span>
          <input name="name" defaultValue={customer.name} required className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Email</span>
          <input name="email" defaultValue={customer.email ?? ""} className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Phone</span>
          <input name="phone" defaultValue={customer.phone ?? ""} className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Address</span>
          <input name="address" defaultValue={customer.address ?? ""} className="border rounded px-3 py-2" />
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
