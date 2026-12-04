# Bulk Electronics — implementation plan

## How the site works today
- **Config:** `js/app.js` fetches `config.json`, applies design tokens and exposes helpers on `window.SK`. Every page calls `SK.init()` (config + cart badge + floating contact) and previously rendered its own nav/footer/product markup.
- **Products:** `admin.html` loads `products.json` through the GitHub Contents API using `api.githubRepo` + `api.githubToken`, edits it in memory and PUTs the whole file back. Store pages load the same file. No products file ships today, and the old store page falls back to a GitHub API read only.
- **Cart:** `sk_cart` in localStorage, items `{id,name,price,image,qty}`. Totals are `price × qty`. The drawer is absent; `cart.html` and `checkout.html` re-render the cart with their own inline code.
- **Orders/payments:** `js/payments.js` renders payment methods, validates shipping, builds an order, saves it to `orders.json` through GitHub, then routes COD to `congrats.html`, chat to WhatsApp/Telegram/email, PayPal/Razorpay through their SDKs and Stripe through `api/create-checkout-session.js`.
- **Shared UI today:** `SK.renderNav`, `SK.renderFloatingContact`, `SK.injectBaseCSS`, icons, contact URL builder, order message, recently viewed, toast, FOUC guard (`html.sk-loading` → `SK.reveal()`).

## Main problems found
- The approved STRIDE reference has hard-coded sportswear products/text and its cart is a demo. None of that may ship.
- Current pages hard-code English strings, headings, empty states and the seven-template picker. Current `config.json` is an old dark/indigo theme with no Bulk Electronics content.
- Product loading only uses the GitHub API, so a deployed `products.json` is never read directly.
- Cart has no MOQ/tier awareness; cart/checkout have no STRIDE shell.
- No `shop.html`, `contact.html`, brand assets, shared product renderer or hero slideshow.
- Old template files (2–7) and their cleanup UI remain.

## Target architecture
1. **`css/store.css`** — one shared stylesheet: port of `base.css` + `stride.css`, driven by CSS variables (`--ink`, `--paper`, `--surface`, `--line`, `--muted`, `--accent`, `--on-accent`, fonts, radius). Page-specific styles (shop filters, product gallery, checkout form, legal) live here too; no per-page `<style>` blocks except the FOUC guard.
2. **`js/app.js`** — DEFAULTS + deep merge, `SK.text`, design token application, shell renderers (utility/header/footer/drawer/toast), product card, hero slider, catalogue discovery, price/MOQ/tier maths, cart sanitising, from-price helpers, reveal observer.
3. **`js/payments.js`** — keep the existing payment/order logic; extend order items with unit price and recalculate totals from current tiers; keep `SK.buildOrderMessage` richer.
4. **Pages** — thin HTML shells only (head + skip link + mount points + page script). All copy comes from `SK.config.content`; all grids from `products.json`.
5. **`admin.html`** — keep auth, GitHub save and orders; add MOQ/step/tier editor with validation and tier-derived from-price.
6. **`setup.html`** — one design (no template picker), import/export, all identity/design/hero/home/bulk/content/contact/payment/API fields bound to config paths.
7. **Brand/assets** — create `assets/brand/…` (SVG logos, favicon, manifest, OG image), photo folders `assets/hero`, `assets/editorial`, `assets/categories`; only verified electronics photos get committed, everything else ships as clean dark panels plus `docs/PHOTOS-NEEDED.md`.
8. **Data** — `products.json` ships as `[]`; no demo items. `docs/design-reference/` keeps the STRIDE layout with sportswear content removed.

## Phases
0. Plan (this file), commit.
1. Brand tokens/assets, `css/store.css`, config defaults, commit.
2. Shared JS layer: config merge, products, tiers, photos, renderers, cart sanitise, commit.
3. Product schema + admin MOQ/tier editor, commit.
4. Rebuild all pages on the shared layer + new shop/contact pages, commit.
5. Rewrite setup wizard for every visible field, commit.
6. Delete old templates/reference, docs, QA with temporary data, commit.

## Status

All six phases are implemented. Commits: `docs: plan`, `feat: brand tokens and STRIDE styles`, `feat: shared layer, real products, bulk pricing, photo discovery`, `feat: moq and price tiers`, `feat: Bulk Electronics storefront pages`, `feat: setup wizard controls all content`, `chore: cleanup, docs, QA`.

Remaining owner work: add real products in `/admin.html`, upload contact channels, add photos listed in `docs/PHOTOS-NEEDED.md`, and run one end-to-end test order per payment method.
