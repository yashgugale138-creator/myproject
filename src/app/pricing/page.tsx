import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="font-bold text-local-dark">🏪 HyperLocal</Link>
          <Link href="/" className="text-sm text-gray-600 hover:text-local-dark">Home</Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="section-title">Pricing</h1>
        <p className="section-subtitle mt-2">
          Free to start. Pay only when you sell. No lock-in.
        </p>
        <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">Free basic plan</h2>
          <p className="mt-2 text-gray-600">Store creation, products, orders, WhatsApp alerts, 5 km radius, basic analytics.</p>
          <p className="mt-4 text-2xl font-bold text-local-primary">₹0 <span className="text-base font-normal text-gray-500">/ month</span></p>
          <p className="mt-4 text-sm text-gray-500">+ Small commission per local transaction (e.g. 2–3% when you get paid).</p>
          <Link href="/retailer/onboard" className="mt-6 inline-block btn-primary">Get started free</Link>
        </div>
        <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-6">
          <h2 className="font-semibold text-gray-900">Optional premium</h2>
          <p className="mt-1 text-sm text-gray-600">Priority listing, promoted deals, advanced analytics, ads.</p>
          <p className="mt-2 text-sm text-gray-500">Coming soon.</p>
        </div>
      </main>
    </div>
  );
}
