import Link from "next/link";

export default function ForRetailersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="font-bold text-local-dark">🏪 HyperLocal</Link>
          <Link href="/" className="text-sm text-gray-600 hover:text-local-dark">Home</Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="section-title">For Retailers</h1>
        <p className="section-subtitle mt-2">
          Bring your offline shop online in minutes. No coding. Set your 5 km radius. Accept UPI, cash, wallets. Get orders on WhatsApp.
        </p>
        <ul className="mt-8 space-y-4">
          {["Simple store creation", "Auto-location & 5 km radius", "Product upload with images", "Order management & WhatsApp alerts", "Basic sales analytics", "Offline-to-online assistance"].map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="text-local-primary">✓</span>
              <span className="font-medium text-gray-800">{item}</span>
            </li>
          ))}
        </ul>
        <Link href="/retailer/onboard" className="mt-10 inline-block btn-primary">
          Start free — no credit card
        </Link>
      </main>
    </div>
  );
}
