# Bulk Electronics rewrite

## Scope

Converted the consumer-tech storefront into a config-driven wholesale electronics shop while keeping the static hosting model: HTML, `css/store.css`, `js/app.js`, `js/payments.js`, `config.json` and `products.json`.

## Storefront

- Replaced consumer-tech copy and content with wholesale ordering: quantity tiers, MOQ, order steps, quote requests and shipping confirmed with the quote.
- Removed free-shipping thresholds, waitlists, drop lists, price-list signup and demo catalogue data from the live store.
- `products.json` now ships empty. Empty states route buyers to the configured contact channel.
- Moved the previous sample catalogue to `docs/sample-products.json` for QA only.
- Rebuilt the home page around configurable hero slides, promo panel, categories, deals, bestsellers, brands, reviews and quote strip.
- Rebuilt shop filters: search, category, max price, stock/sale toggles and sorting, including mobile filter controls.
- Rebuilt product detail with gallery, tiers, MOQ-aware quantity, colours, specs, tabs, quote CTA and sticky add-to-cart.
- Rebuilt cart with tier-aware totals, quantity inputs, notes, print/PDF, recommendations and empty state.
- Rebuilt checkout as a quote request that validates conditional fields and opens the preferred WhatsApp/email channel with the order message.
- Rebuilt confirmation, local order tracking and wishlist pages.
- Rebuilt about, FAQ, shipping/returns, terms, privacy and contact pages from `config.json`.
- Adopted the Bone design tokens, dark mode with no-flash inline theme script, always-dark zones and 360px-responsive layouts.
- Added fallbacks for missing hero/promo/category imagery so the site works before photos are supplied.

## Setup

- Rebuilt `setup.html` with a schema-driven editor, repeaters for hero/nav/categories/FAQ, raw JSON editing, validation, draft autosave and restore/discard.
- Added live preview through `index.html?preview=1` and `localStorage['sk_setup_preview']`; drafts are `sk_setup_draft`.
- Added GitHub publish for `config.json` while preserving unknown keys.
- Blank secret fields no longer erase the saved admin password/hash.
- Publishing now reads the configured branch before writing.

## Admin

- Rebuilt `admin.html` around Products, Categories, Orders, Site and Tools while preserving the existing auth flow, GitHub Contents API behavior, ImgBB uploads and order storage keys.
- Added product visibility, stock states, MOQ/step, tiers, colours, specs, image upload/compression and CSV/JSON import/export.
- Added category editing and sync from product categories.
- Added order statuses, search, detail modal, CSV/JSON export, print, WhatsApp reply and mark-paid.
- Product/category/order changes work locally when GitHub is not configured; export is required to publish manually.
- Fixed bulk-action rollback ordering.

## Data and compatibility

- `config.json` now contains the full wholesale schema: store/business, theme/design, utility bar, ticker, hero, home, nav, categories, brands, bulk, commerce, contact, checkout, payments stubs, congrats, features, API, admin, footer, about, legal and content.
- Cart and wishlist keys remain `sk_cart` and `sk_wishlist`; saved orders remain `sk_pending_orders`.
- Product fields remain backward compatible with `image`, `oldPrice`, `priceTiers`, `limited` stock and object/array specs.
- Shipping modes: `quoted` (default), `flat` and `none`.

## Verification

- Ran `node --check` against `js/app.js`, `js/payments.js` and every inline HTML script.
- Audited cross-page helper usage and missing element IDs.
- Browser screenshot QA at 360/390/768/1280px in light and dark mode was not possible in this environment.

## Known limitations and owner inputs

- No real catalogue, photos, WhatsApp number, GSTIN or business address is committed. Add these through Setup/Admin.
- Online payment is not active; checkout creates and sends a quote request.
- Cart PDF depends on CDN libraries and a runtime Unicode font for the rupee symbol; print is the offline fallback.
- Public repositories expose `config.json` and `orders.json`; use a private repository before accepting real customer data.
