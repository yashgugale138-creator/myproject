"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

// Mock store and products
const MOCK_STORE = {
  name: "Sharma Kirana",
  category: "Kirana",
  distance: "0.8 km",
  trustScore: 4.6,
  repeatCustomers: 120,
  deals: "10% off on pulses",
};
const MOCK_PRODUCTS = [
  { id: "p1", name: "Tata Tea 1kg", price: 420, stock: true },
  { id: "p2", name: "Fortune Sunlite 1L", price: 189, stock: true },
  { id: "p3", name: "Toor Dal 1kg", price: 145, stock: true },
  { id: "p4", name: "Colgate 200g", price: 98, stock: false },
];

export default function StorePage() {
  const params = useParams();
  const id = params?.id as string;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-2xl px-4 py-3">
          <Link href="/discover" className="text-sm text-local-primary hover:underline">
            ← Stores near you
          </Link>
          <h1 className="mt-1 text-lg font-bold text-gray-900">{MOCK_STORE.name}</h1>
          <p className="text-sm text-gray-500">{MOCK_STORE.category} · {MOCK_STORE.distance}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="rounded-lg bg-local-muted px-2 py-1 text-sm font-medium text-local-dark">
              ⭐ {MOCK_STORE.trustScore} · {MOCK_STORE.repeatCustomers} repeat customers
            </span>
          </div>
          {MOCK_STORE.deals && (
            <p className="mt-2 text-sm font-medium text-trust-green">{MOCK_STORE.deals}</p>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-6">
        <h2 className="font-semibold text-gray-900">Products</h2>
        <p className="mt-1 text-sm text-gray-600">Compare prices with other nearby stores from Discover.</p>
        <ul className="mt-4 space-y-3">
          {MOCK_PRODUCTS.map((p) => (
            <li
              key={p.id}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4"
            >
              <div>
                <p className="font-medium text-gray-900">{p.name}</p>
                <p className="text-sm text-gray-500">
                  {p.stock ? "In stock" : "Out of stock"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-gray-900">₹ {p.price}</span>
                <button
                  type="button"
                  disabled={!p.stock}
                  className="rounded-lg bg-local-primary px-3 py-1.5 text-sm font-medium text-white disabled:opacity-50"
                >
                  Add
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex gap-3">
          <button type="button" className="flex-1 btn-primary">
            Delivery
          </button>
          <button type="button" className="flex-1 btn-secondary">
            Pickup
          </button>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          <Link href="/discover" className="text-local-primary hover:underline">
            Compare with other stores
          </Link>
        </p>
      </main>
    </div>
  );
}
