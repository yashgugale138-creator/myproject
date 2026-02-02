import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Top bar: logo + language + login */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-local-dark">
            <span className="text-xl">🏪</span>
            <span>HyperLocal</span>
          </Link>
          <nav className="flex items-center gap-4">
            <select
              className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-600"
              aria-label="Language"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
              <option value="ta">தமிழ்</option>
              <option value="te">తెలుగు</option>
            </select>
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-local-dark"
            >
              Login
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-local-muted/40 via-white to-teal-50/30 px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Your neighborhood, online.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-gray-600 sm:text-xl">
            Sell and buy within 5 km. Fast, trusted, community-driven.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/retailer/onboard" className="btn-primary">
              I&apos;m a shop owner — Go online free
            </Link>
            <Link href="/discover" className="btn-secondary">
              Find stores near me
            </Link>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            No credit card. Pay only when you sell.
          </p>
        </div>
      </section>

      {/* For Retailers */}
      <section className="border-t border-gray-100 bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="section-title">Bring your shop online in minutes.</h2>
          <p className="section-subtitle">
            No coding. Set your 5 km radius. Accept UPI, cash, wallets. Get orders on WhatsApp.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["No coding", "Set 5 km radius", "UPI, cash, wallets", "WhatsApp orders"].map(
              (item, i) => (
                <li key={i} className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                  <span className="text-2xl">✓</span>
                  <span className="font-medium text-gray-800">{item}</span>
                </li>
              )
            )}
          </ul>
          <div className="mt-10">
            <Link href="/retailer/onboard" className="btn-primary">
              Start free — no credit card
            </Link>
          </div>
        </div>
      </section>

      {/* For Customers */}
      <section className="border-t border-gray-100 bg-gray-50/50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="section-title">Stores near you, right now.</h2>
          <p className="section-subtitle">
            See nearby kirana, medical, bakery. Compare prices. Emergency mode for medicine & groceries. Support your locality.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Nearby kirana, medical, bakery",
              "Compare prices",
              "Emergency mode",
              "Support your locality",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
                <span className="text-2xl">📍</span>
                <span className="font-medium text-gray-800">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link href="/discover" className="btn-primary">
              Find stores near me
            </Link>
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="border-t border-gray-100 bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="section-title">What makes us different</h2>
          <p className="section-subtitle">
            Not the whole city — your 5 km. Community trust. Emergency mode. Local deals.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Hyper-local discovery",
                desc: "Stores near you right now, not the whole city.",
                icon: "🗺️",
              },
              {
                title: "Community trust score",
                desc: "Ratings and repeat customers from your neighborhood.",
                icon: "⭐",
              },
              {
                title: "Emergency mode",
                desc: "Fastest nearby store for medicine & groceries.",
                icon: "🚨",
              },
              {
                title: "Local deals & feed",
                desc: "New shops and offers around you.",
                icon: "📢",
              },
            ].map((card, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6 shadow-sm"
              >
                <span className="text-3xl">{card.icon}</span>
                <h3 className="mt-3 font-semibold text-gray-900">{card.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-t border-gray-100 bg-local-muted/20 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="section-title">Join local retailers going online</h2>
          <p className="section-subtitle mx-auto">
            Free to start. Pay only when you sell. No lock-in.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <Link href="/retailer/onboard" className="btn-primary">
              List my store
            </Link>
            <Link href="/discover" className="btn-secondary">
              Find local stores
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-900 text-gray-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
            <div>
              <span className="flex items-center gap-2 font-bold text-white">
                <span>🏪</span> HyperLocal
              </span>
              <p className="mt-2 max-w-xs text-sm">
                A hyper-local digital platform that connects offline retailers to nearby customers within 5 km.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <h4 className="font-semibold text-white">Product</h4>
                <ul className="mt-2 space-y-1 text-sm">
                  <li><Link href="/for-retailers" className="hover:text-white">For Retailers</Link></li>
                  <li><Link href="/discover" className="hover:text-white">Find Stores</Link></li>
                  <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white">Company</h4>
                <ul className="mt-2 space-y-1 text-sm">
                  <li><Link href="/about" className="hover:text-white">About</Link></li>
                  <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                  <li><Link href="/support" className="hover:text-white">Support</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white">Legal</h4>
                <ul className="mt-2 space-y-1 text-sm">
                  <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
                  <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <p className="mt-10 border-t border-gray-700 pt-8 text-center text-sm">
            © {new Date().getFullYear()} HyperLocal. Your neighborhood, online.
          </p>
        </div>
      </footer>
    </div>
  );
}
