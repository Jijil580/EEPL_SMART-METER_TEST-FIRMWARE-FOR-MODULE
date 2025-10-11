import Link from "next/link";
import { createCustomer } from "../actions";

export default function NewCustomerPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">New Customer</h1>
        <Link href="/customers" className="text-sm text-gray-600 hover:underline">
          Back to Customers
        </Link>
      </div>

      <form action={createCustomer} className="bg-white border rounded p-4 grid gap-4 max-w-xl">
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Name</span>
          <input name="name" required className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Email</span>
          <input name="email" className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Phone</span>
          <input name="phone" className="border rounded px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-gray-600">Address</span>
          <input name="address" className="border rounded px-3 py-2" />
        </label>
        <div className="flex items-center gap-2">
          <button type="submit" className="inline-flex items-center px-3 py-2 rounded bg-black text-white text-sm hover:opacity-90">
            Create
          </button>
          <Link href="/customers" className="text-sm text-gray-600 hover:underline">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
