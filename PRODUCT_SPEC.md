# Hyper-Local Digital Marketplace — Product Specification

## One-Line Vision

**"A hyper-local digital platform that connects offline retailers to nearby customers within a 5 km radius, enabling fast, trusted, and community-driven commerce."**

---

## 1. Website Structure (Pages & Flow)

### Public / Marketing
| Page | Purpose | Key Elements |
|------|---------|--------------|
| **Home** | Land both retailers & customers; establish trust | Hero, value props, "Stores near you", Emergency mode CTA, language switcher |
| **For Retailers** | Convert offline shop owners | How it works (3 steps), benefits, pricing, testimonials, CTA: Start free |
| **For Customers** | Convert local buyers | Discovery demo, emergency mode, community trust, CTA: Find stores |
| **Pricing** | Transparency | Free plan, commission %, premium add-ons |
| **About / Community** | Trust & mission | Local-first story, neighborhood feed preview, support |
| **Contact / Support** | Offline-to-online assistance | Phone, WhatsApp, form, regional language option |

### Retailer Flow (Logged In)
| Page | Purpose |
|------|---------|
| **Dashboard** | Orders today, revenue, quick actions (add product, view orders) |
| **Store Setup** | Name, address, category, location pin, delivery radius (default 5 km) |
| **Products** | List / Add / Edit — name, price, stock, image upload |
| **Orders** | List with status filters; accept / reject / mark delivered; WhatsApp notification trigger |
| **Analytics** | Daily orders, revenue, top products (basic charts) |
| **Settings** | UPI ID, payment methods, notification prefs, language |
| **Offline Assistance** | Request staff onboarding / support call |

### Customer Flow (Logged In / Guest)
| Page | Purpose |
|------|---------|
| **Discover** | "Stores near you right now" — map/list of stores within 5 km; optional Emergency mode filter |
| **Search** | Product search scoped to nearby stores; compare prices between stores |
| **Store Page** | Single store — products, trust score, deals, delivery/pickup options |
| **Cart** | Single store per order; UPI / COD; delivery address or pickup |
| **Checkout** | Minimal steps: address → payment → confirm |
| **Order Tracking** | Status timeline; delivery partner info if applicable |
| **Neighborhood Feed** | New shops, offers, announcements (community feed) |

### Auth & Onboarding
| Page | Purpose |
|------|---------|
| **Login / Sign up** | Phone OTP; role: Retailer vs Customer |
| **Retailer Onboarding** | 3–4 step wizard: Store details → Location → First product → Go live |
| **Customer Onboarding** | Set location (auto-detect or pin); optional preferences |

---

## 2. User Journeys

### Retailer Journey
1. **Awareness** — Sees "Bring your shop online in 5 km" on Home / For Retailers.
2. **Sign up** — Phone number → OTP → Select "I'm a shop owner".
3. **Onboarding** — Store name & category → Pin location (or use current location) → Set radius (default 5 km) → Add first product (name, price, image).
4. **Go live** — Store appears in "Stores near you" for customers in radius.
5. **Daily use** — Receives orders → WhatsApp alert → Accept → Fulfill (self-deliver or assign delivery partner) → Mark delivered. Views dashboard for daily orders & revenue.
6. **Growth** — Uses basic analytics; optionally buys premium (ads, priority listing). Can request offline assistance for staff training.

### Customer Journey
1. **Awareness** — "Find local stores near you" / "Support your neighborhood shops".
2. **Entry** — Visits site → Allows location OR enters area → Sees "Stores near you right now".
3. **Discovery** — Browses by category or uses Emergency mode (medicine, groceries) for fastest nearby option. Can search product and compare prices across local stores.
4. **Decision** — Checks community trust score, deals; chooses store.
5. **Order** — Adds to cart → Delivery or pickup → UPI / COD → Confirms.
6. **Fulfillment** — Tracks order; receives updates; gets delivery or picks up.
7. **Repeat** — Returns to neighborhood feed for new shops and offers; rates store (trust score).

---

## 3. Core Feature List

### Retailer
- [ ] Simple store creation (no coding); category selection
- [ ] Auto-location tagging; set delivery radius (default 5 km)
- [ ] Product upload: name, price, stock, images
- [ ] Accept payments: UPI, cash (COD), wallets
- [ ] Order management dashboard (accept / reject / fulfill)
- [ ] Basic sales analytics (daily orders, revenue)
- [ ] WhatsApp order notifications
- [ ] Offline-to-online assistance request (staff onboarding support)

### Customer
- [ ] Auto-detect nearby stores within 5 km ("Stores near you right now")
- [ ] Search products from nearby shops only
- [ ] Compare prices between local stores
- [ ] Place orders: UPI / COD; delivery or pickup
- [ ] Track order status
- [ ] Emergency mode (medicine, groceries — fastest nearby store)
- [ ] Community trust score (ratings + repeat customers)
- [ ] Local deals & flash offers
- [ ] Neighborhood feed (new shops, offers, announcements)

### Platform
- [ ] Local delivery partner integration (cycle/bike) for last-mile
- [ ] Multi-language (English + Indian regional languages)
- [ ] Mobile-first responsive; minimal steps to order
- [ ] Fast loading for low-end smartphones; PWA-ready

---

## 4. Unique Value Proposition vs Shopmatic

| Dimension | Shopmatic | This Platform (Hyper-Local) |
|-----------|-----------|----------------------------|
| **Focus** | Global / multi-channel (webstore, social, marketplaces) | **Hyper-local only** — 5 km radius, neighborhood-first |
| **Discovery** | Customer finds store via link / SEO / social | **"Stores near you right now"** — location-first discovery |
| **Trust** | Brand/store reputation | **Community trust score** — ratings + repeat customers in locality |
| **Urgency** | General ecommerce | **Emergency mode** — medicine, groceries from fastest nearby store |
| **Deals** | Store-level promotions | **Local deals & flash offers** by nearby shops + neighborhood feed |
| **Onboarding** | Self-serve + expert services | **Offline-to-online assistance** — staff onboarding support for low-digital retailers |
| **Delivery** | Third-party / self | **Local delivery partners** (cycle/bike) integrated for last-mile |
| **Community** | Minimal | **Neighborhood feed** — new shops, offers, announcements |
| **Pricing** | Subscription + transaction | **Free basic plan** + small commission per local transaction + optional premium |

**Tagline for this platform:**  
*"Your neighborhood, online. Sell and buy within 5 km."*

---

## 5. Suggested Tech Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Frontend** | Next.js 14+ (App Router), React, Tailwind CSS | SSR/SSG for SEO, fast load, mobile-first, PWA-ready |
| **State** | React Context / Zustand (lightweight) | Simple global state; minimal bundle for low-end devices |
| **Maps & Geo** | Mapbox or Google Maps API; GeoJSON + PostGIS or MongoDB geospatial | 5 km radius queries, "stores near you" |
| **Backend** | Next.js API Routes + Node; or separate NestJS/Fastify | Single repo possible for MVP; scale to separate services later |
| **Database** | PostgreSQL + PostGIS (or MongoDB with geospatial) | Stores, products, orders; geo queries for radius |
| **Auth** | NextAuth.js or custom (Phone OTP via MSG91 / Twilio) | Phone-first for India |
| **Payments** | Razorpay / Paytm PG — UPI, cards, wallets; COD as order type | Widely used in India |
| **Notifications** | WhatsApp Business API (order alerts); optional Push (Web Push) | High open rates in India |
| **File Storage** | Cloudinary or S3-compatible (e.g. MinIO) | Product images; optimized for mobile |
| **i18n** | next-intl or react-i18next | English + Hindi, and extendable to more regional languages |
| **Hosting** | Vercel (frontend + serverless API) or Railway / AWS | Fast edge; scale as needed |
| **Monitoring** | Sentry, Vercel Analytics | Errors and performance on low-end devices |

---

## 6. Homepage Content Outline

### Above the fold
- **Headline:** "Your neighborhood, online."
- **Subhead:** "Sell and buy within 5 km. Fast, trusted, community-driven."
- **Dual CTA:** [I'm a shop owner — Go online free] | [Find stores near me]
- **Language:** English / हिंदी (and more in footer)
- **Visual:** Illustration or photo of local kirana + phone showing "Stores near you"

### Section 2 — For Retailers
- **Title:** "Bring your shop online in minutes."
- **Bullets:** No coding • Set your 5 km radius • Accept UPI, cash, wallets • Get orders on WhatsApp
- **CTA:** Start free — no credit card

### Section 3 — For Customers
- **Title:** "Stores near you, right now."
- **Bullets:** See nearby kirana, medical, bakery • Compare prices • Emergency mode for medicine & groceries • Support your locality
- **CTA:** Find stores near me

### Section 4 — What makes us different
- **Hyper-local discovery** — Not the whole city; your 5 km.
- **Community trust score** — Ratings and repeat customers from the neighborhood.
- **Emergency mode** — Fastest nearby store when it matters.
- **Local deals & neighborhood feed** — New shops and offers around you.

### Section 5 — Social proof
- "Join X+ local retailers going online" (when available)
- Short testimonials (retailer + customer); optional video
- Trust: "Free to start. Pay only when you sell."

### Section 6 — Final CTA
- "Ready to go local?"
- [List my store] [Find local stores]
- Footer: Pricing, For Retailers, For Customers, Contact, Privacy, Terms, Languages

---

## 7. Business Model Summary

- **Free basic plan** — Store creation, products, orders, WhatsApp alerts, 5 km radius, basic analytics.
- **Transaction commission** — Small % per order (e.g. 2–3%) when seller gets paid.
- **Premium (optional)** — Priority listing in "Stores near you", promoted deals in neighborhood feed, advanced analytics, ads.

---

## 8. Scalability & Startup Readiness

- **Phase 1 (MVP):** Single city or locality; manual delivery or store self-delivery; core retailer + customer flows; UPI + COD.
- **Phase 2:** Local delivery partner integration; WhatsApp order notifications; community trust score; neighborhood feed.
- **Phase 3:** Multi-city; emergency mode; premium features; regional languages; offline assistance scheduling.
- **Scale:** Stateless API; DB read replicas; CDN for assets; geo-based sharding later if needed.

---

*Document version: 1.0 — Hyper-Local Digital Marketplace*
