"use client";

import Link from "next/link";
import { useState } from "react";

// Mock nearby stores for demo
const MOCK_STORES = [
  { id: "1", name: "Sharma Kirana", category: "Kirana", distance: "0.8 km", trustScore: 4.6, deals: "10% off on pulses" },
  { id: "2", name: "City Medical", category: "Medical", distance: "1.2 km", trustScore: 4.8, deals: null },
  { id: "3", name: "Fresh Bakery", category: "Bakery", distance: "1.5 km", trustScore: 4.4, deals: "Buy 2 get 1 on bread" },
  { id: "4", name: "Raju Stationery", category: "Stationery", distance: "2.1 km", trustScore: 4.2, deals: null },
  { id: "5", name: "Shanti Grocery", category: "Kirana", distance: "2.4 km", trustScore: 4.7, deals: "Free delivery above ₹200" },
];

export default function DiscoverPage() {
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-2xl px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="font-bold text-local-dark">
              🏪 HyperLocal
            </Link>
            <span className="text-sm text-gray-500">Stores near you</span>
          </div>
          <div className="mt-3 flex gap-2">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products from nearby shops..."
              className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-local-primary focus:outline-none focus:ring-1 focus:ring-local-primary"
            />
          </div>
          <button
            type="button"
            onClick={() => setEmergencyMode(!emergencyMode)}
            className={`mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium ${
              emergencyMode
                ? "bg-amber-100 text-amber-800"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            🚨 Emergency mode — medicine & groceries (fastest nearby)
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-6">
        <h1 className="text-lg font-bold text-gray-900">Stores near you right now</h1>
        <p className="mt-1 text-sm text-gray-600">
          Within 5 km. Tap a store to see products and compare prices.
        </p>

        <ul className="mt-6 space-y-4">
          {MOCK_STORES.map((store) => (
            <li key={store.id}>
              <Link
                href={`/store/${store.id}`}
                className="block rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-local-primary hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-semibold text-gray-900">{store.name}</h2>
                    <p className="text-sm text-gray-500">{store.category} · {store.distance}</p>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-local-muted px-2 py-1 text-sm font-medium text-local-dark">
                    ⭐ {store.trustScore}
                  </div>
                </div>
                {store.deals && (
                  <p className="mt-2 text-sm font-medium text-trust-green">{store.deals}</p>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-10 rounded-2xl border border-gray-200 bg-white p-4">
          <h2 className="font-semibold text-gray-900">Neighborhood feed</h2>
          <p className="mt-1 text-sm text-gray-600">New shops, offers, announcements.</p>
          <ul className="mt-4 space-y-3">
            <li className="flex gap-3 rounded-xl bg-gray-50 p-3">
              <span className="text-xl">📢</span>
              <div>
                <p className="text-sm font-medium text-gray-800">New: Gupta Hardware joined</p>
                <p className="text-xs text-gray-500">2.8 km away · 1 hour ago</p>
              </div>
            </li>
            <li className="flex gap-3 rounded-xl bg-gray-50 p-3">
              <span className="text-xl">🏷️</span>
              <div>
                <p className="text-sm font-medium text-gray-800">Flash: City Medical — 15% off on vitamins</p>
                <p className="text-xs text-gray-500">Today only</p>
              </div>
            </li>
          </ul>
        </section>

        <div className="mt-10 flex justify-center">
          <Link href="/" className="text-sm text-local-primary hover:underline">
            ← Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}
