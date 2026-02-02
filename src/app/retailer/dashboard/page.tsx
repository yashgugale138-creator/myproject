"use client";

import Link from "next/link";

export default function RetailerDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <Link href="/" className="font-bold text-local-dark">
            🏪 HyperLocal
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/retailer/orders" className="text-gray-600 hover:text-local-dark">Orders</Link>
            <Link href="/retailer/products" className="text-gray-600 hover:text-local-dark">Products</Link>
            <Link href="/retailer/analytics" className="text-gray-600 hover:text-local-dark">Analytics</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">Sharma Kirana · Live within 5 km</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Orders today</p>
            <p className="mt-1 text-3xl font-bold text-local-primary">12</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Revenue today</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">₹ 4,280</p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="font-semibold text-gray-900">Quick actions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/retailer/products/add" className="rounded-xl border border-local-primary bg-local-muted/50 px-4 py-2.5 text-sm font-medium text-local-dark hover:bg-local-muted">
              + Add product
            </Link>
            <Link href="/retailer/orders" className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
              View orders
            </Link>
            <Link href="/retailer/analytics" className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
              Sales analytics
            </Link>
            <Link href="/support" className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
              Offline assistance
            </Link>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-4">
          <h2 className="font-semibold text-gray-900">Recent orders</h2>
          <p className="mt-1 text-sm text-gray-500">WhatsApp notifications are on for new orders.</p>
          <ul className="mt-4 space-y-2">
            {[
              { id: "#1001", items: 3, amount: "₹ 420", status: "Pending" },
              { id: "#1000", items: 5, amount: "₹ 890", status: "Delivered" },
            ].map((o) => (
              <li key={o.id} className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
                <span className="font-medium text-gray-800">{o.id}</span>
                <span className="text-sm text-gray-600">{o.items} items · {o.amount}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  o.status === "Pending" ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"
                }`}>{o.status}</span>
              </li>
            ))}
          </ul>
          <Link href="/retailer/orders" className="mt-4 block text-center text-sm font-medium text-local-primary hover:underline">
            View all orders
          </Link>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          <Link href="/" className="text-local-primary hover:underline">← Back to home</Link>
        </p>
      </main>
    </div>
  );
}
