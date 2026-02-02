"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [role, setRole] = useState<"retailer" | "customer" | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <Link href="/" className="mb-8 font-bold text-local-dark">
        🏪 HyperLocal
      </Link>
      <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">Login / Sign up</h1>
        <p className="mt-1 text-sm text-gray-600">Enter your phone number. We&apos;ll send an OTP.</p>

        {!role ? (
          <div className="mt-6 space-y-3">
            <p className="text-sm font-medium text-gray-700">I am a</p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setRole("retailer")}
                className="flex-1 rounded-xl border-2 border-local-primary bg-local-muted/50 py-3 text-sm font-semibold text-local-dark"
              >
                Shop owner
              </button>
              <button
                type="button"
                onClick={() => setRole("customer")}
                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Customer
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700">Phone number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-local-primary focus:outline-none focus:ring-1 focus:ring-local-primary"
              />
            </div>
            {!otpSent ? (
              <button
                type="button"
                onClick={() => setOtpSent(true)}
                className="mt-4 w-full btn-primary"
              >
                Send OTP
              </button>
            ) : (
              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-center text-gray-900 placeholder:text-gray-400 focus:border-local-primary focus:outline-none focus:ring-1 focus:ring-local-primary"
                />
                <button type="button" className="mt-3 w-full btn-primary">
                  Verify & continue
                </button>
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="mt-2 w-full text-sm text-gray-500 hover:text-local-primary"
                >
                  Change number
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setRole(null)}
              className="mt-4 w-full text-sm text-gray-500 hover:text-local-primary"
            >
              ← Change role
            </button>
          </>
        )}

        <p className="mt-6 text-center text-xs text-gray-500">
          By continuing, you agree to our{" "}
          <Link href="/terms" className="text-local-primary hover:underline">Terms</Link> and{" "}
          <Link href="/privacy" className="text-local-primary hover:underline">Privacy</Link>.
        </p>
      </div>
      <Link href="/" className="mt-6 text-sm text-gray-500 hover:text-local-primary">
        ← Back to home
      </Link>
    </div>
  );
}
