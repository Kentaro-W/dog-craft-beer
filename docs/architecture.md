# Storefront architecture

Phase 1: Next.js App Router, TypeScript, Tailwind CSS, mock catalog and responsive brand UI. Brand name, illustrations, styles and prices are placeholders. Public preview is not a shop; no orders or payment.

Phase 2: confirm legal and payment eligibility, then implement PostgreSQL (Neon) + Drizzle, server-side inventory and pricing, cart, age verification, shipping and Stripe or another approved provider. Validate payment webhooks and use idempotent order processing; never trust client prices. No secrets in public files.

Phase 3: access-controlled admin, fulfillment, customer accounts and optional LINE login. Store customer data only when needed.

Before sales: obtain applicable licenses, verify product and label requirements, legal notices, privacy policy, terms, returns, shipping, and seller details. Confirm trademark and actual manufacturing details. Keep the preview disabled until these are complete.

Current catalog: src/data/products.ts. Brand configuration: src/lib/brand.ts. Replace the temporary CSS/SVG package illustrations with approved assets before launch.
