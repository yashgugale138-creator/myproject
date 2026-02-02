"use client";

import Link from "next/link";
import { useState } from "react";

const STEPS = [
  { id: 1, title: "Store details", desc: "Name & category" },
  { id: 2, title: "Location", desc: "Pin your shop (5 km radius)" },
  { id: 3, title: "First product", desc: "Add one product to go live" },
];

export default function RetailerOnboardPage() {
  const [step, setStep] = useState(1);
  const [storeName, setStoreName] = useState("");
  const [category, setCategory] = useState("");
  const [radius, setRadius] = useState(5);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productStock, setProductStock] = useState("");

  const next = () => {
    if (step < 3) setStep(step + 1);
  };
  const prev = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-4">
          <Link href="/" className="font-bold text-local-dark">
            🏪 HyperLocal
          </Link>
          <span className="text-sm text-gray-500">Retailer onboarding</span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8">
        {/* Progress */}
        <div className="mb-8 flex justify-between">
          {STEPS.map((s) => (
            <div
              key={s.id}
              className={`flex flex-col items-center ${
                s.id <= step ? "text-local-primary" : "text-gray-300"
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                  s.id <= step ? "border-local-primary bg-local-muted" : "border-gray-200"
                }`}
              >
                {s.id}
              </div>
              <span className="mt-1 text-xs font-medium">{s.title}</span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          {step === 1 && (
            <>
              <h2 className="text-xl font-bold text-gray-900">Store details</h2>
              <p className="mt-1 text-sm text-gray-600">Name and category of your shop.</p>
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Store name</label>
                  <input
                    type="text"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    placeholder="e.g. Sharma Kirana"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-local-primary focus:outline-none focus:ring-1 focus:ring-local-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 focus:border-local-primary focus:outline-none focus:ring-1 focus:ring-local-primary"
                  >
                    <option value="">Select category</option>
                    <option value="kirana">Kirana / Grocery</option>
                    <option value="medical">Medical / Pharmacy</option>
                    <option value="stationery">Stationery</option>
                    <option value="bakery">Bakery</option>
                    <option value="hardware">Hardware</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-xl font-bold text-gray-900">Location</h2>
              <p className="mt-1 text-sm text-gray-600">
                Your shop will be shown to customers within your delivery radius.
              </p>
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Use my current location
                  </label>
                  <button
                    type="button"
                    className="mt-2 inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    📍 Detect location
                  </button>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Delivery radius (km)
                  </label>
                  <div className="mt-1 flex items-center gap-3">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={radius}
                      onChange={(e) => setRadius(Number(e.target.value))}
                      className="flex-1"
                    />
                    <span className="w-10 text-right font-semibold text-local-primary">
                      {radius} km
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">Default: 5 km. Customers within this range will see your store.</p>
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="text-xl font-bold text-gray-900">First product</h2>
              <p className="mt-1 text-sm text-gray-600">Add at least one product to go live. You can add more later.</p>
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Product name</label>
                  <input
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="e.g. Tata Tea 1kg"
                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-local-primary focus:outline-none focus:ring-1 focus:ring-local-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
                    <input
                      type="text"
                      value={productPrice}
                      onChange={(e) => setProductPrice(e.target.value)}
                      placeholder="0"
                      className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-local-primary focus:outline-none focus:ring-1 focus:ring-local-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Stock</label>
                    <input
                      type="text"
                      value={productStock}
                      onChange={(e) => setProductStock(e.target.value)}
                      placeholder="0"
                      className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-local-primary focus:outline-none focus:ring-1 focus:ring-local-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Product image (optional)</label>
                  <div className="mt-2 flex h-24 w-full items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-sm text-gray-500">
                    Tap to upload image
                  </div>
                </div>
              </div>
            </>
          )}

          <div className="mt-8 flex justify-between">
            <button
              type="button"
              onClick={prev}
              className="rounded-xl border border-gray-200 px-5 py-2.5 font-medium text-gray-700 hover:bg-gray-50"
            >
              Back
            </button>
            {step < 3 ? (
              <button type="button" onClick={next} className="btn-primary">
                Next
              </button>
            ) : (
              <Link href="/retailer/dashboard" className="btn-primary">
                Go live
              </Link>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Need help? <Link href="/support" className="text-local-primary hover:underline">Request offline assistance</Link>
        </p>
      </main>
    </div>
  );
}
