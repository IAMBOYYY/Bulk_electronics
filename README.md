# Bulk Electronics

Wholesale electronics storefront for Indian makers and trade buyers. Static HTML, CSS and vanilla JavaScript with no build step, no framework and no local install.

The catalogue ships empty. The storefront is fully usable before products are added: empty states point buyers to the configured contact channel, and categories appear only when products exist.

---

## Quick start

1. Deploy the repository to GitHub Pages or Vercel.
2. Open `/setup.html` and edit the store identity, theme, hero, navigation, contact channels, checkout fields, policies and API settings.
3. Use the live preview in Setup, then publish `config.json` to GitHub or download and commit it.
4. Open `/admin.html` to add products, categories and manage order requests.
5. Add product photos with the paths described in [`docs/PHOTOS-NEEDED.md`](./docs/PHOTOS-NEEDED.md).

Owner decisions still needed before launch:

- A real WhatsApp number or order email.
- GSTIN and business address.
- Product catalogue, prices, MOQs and images.
- Whether online payment is offered; the current checkout sends a quote request only.

---

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Dynamic home: hero, featured products, promo panel, categories, deals, bestsellers, brands, reviews and quote strip |
| `shop.html` | Catalogue with search, category, max-price, stock/sale filters and sorting |
| `product.html?id=SERIAL` | Gallery, MOQ, quantity tiers, colour/spec options, quote and sticky add-to-cart |
| `cart.html` | Tier- and MOQ-aware cart with notes, print and PDF |
| `checkout.html` | Conditional shipping details and an order request sent over WhatsApp or email |
| `congrats.html` | Request confirmation with optional image, video or audio |
| `track.html` | Local order-status lookup for requests saved on this device |
| `wishlist.html` | Saved products from local storage |
| `about.html`, `faq.html` | Store story and help content |
| `shipping-returns.html`, `terms.html`, `privacy.html` | Policy pages driven by `config.json` |
| `contact.html` | Contact channels and a prefilled message form |
| `admin.html` | Password-protected products, categories, orders, site status and tools |
| `setup.html` | Config editor with live preview, draft autosave, JSON editor and GitHub publish |

---

## Configuration

All storefront content comes from `config.json`. The main sections are:

- `store` and `business`: name, tagline, logos, currency, GSTIN, address and support details.
- `theme` and `design`: default light/dark/auto mode, theme toggle and colour/font tokens.
- `utilityBar`, `announcement` and `ticker`: thin announcement and utility strips.
- `hero.slides`: slides with images, focal point, overlay, alignment, two CTAs and visibility.
- `home`: section order, section switches, promo panel and quote strip.
- `nav.items`: page, category or external links with optional children and header/footer visibility.
- `categories.items`: optional category metadata; categories still derive from product categories.
- `bulk`: default MOQ step and tier/price display switches.
- `commerce`: `shippingMode` (`quoted`, `flat`, `none`), shipping label, GST settings.
- `contact.channels`: WhatsApp, Telegram, Instagram, Facebook, email, phone and Twitter/X.
- `checkout`: required fields, field visibility, delivery note, thank-you message and order channel.
- `features`: search, cart, wishlist, related products, recently viewed, coupons and more.
- `content`: page copy, FAQ items, policy sections, empty states and confirmation copy.
- `api`: GitHub repository/branch/token and ImgBB key.
- `admin`: legacy plain password or `adminHash`.

Never overwrite `api` or `admin` with empty values when editing by hand. Setup keeps blank secret fields unchanged; publish through Setup or use the raw JSON editor deliberately.

`config.json` and `orders.json` are public if the repository is public. Keep the repository private before accepting real customer details.

---

## Setup and preview

`setup.html` edits the existing config, preserves unknown keys, autosaves a local draft (`sk_setup_draft`), and previews through `index.html?preview=1`. The preview reads a temporary `sk_setup_preview` localStorage value only when the page is opened with `?preview=1`.

Publishing uses `config.api.githubRepo`, `githubBranch` and `githubToken` through the GitHub Contents API. Download and raw JSON editing remain available without a token.

---

## Products

Products live in `products.json` and are managed from `/admin.html`.

```json
{
  "id": "p_001",
  "name": "10000mAh Power Bank",
  "images": ["https://example.com/power-bank.jpg"],
  "category": "Power banks",
  "price": 649,
  "moq": 10,
  "step": 10,
  "unit": "pc",
  "leadTime": "3-5 days",
  "tiers": [
    { "min": 10, "price": 649 },
    { "min": 50, "price": 599 },
    { "min": 100, "price": 549 }
  ],
  "stock": "in_stock",
  "featured": true,
  "visible": true,
  "description": "Wholesale power bank with fast charging.",
  "specs": {
    "Capacity": "10000mAh",
    "Warranty": "6 months"
  }
}
```

- Tier `min` values are sorted by the storefront.
- `moq` and `step` are enforced in product quantity controls, carts and order totals.
- Stock values: `in_stock`, `low_stock`, `made_to_order`, `out_of_stock`.
- `visible: false` hides a product from the storefront without deleting it.
- Specs can be an object (`{label: value}`) or an array of `{label, value}` items.
- A 19-product sample catalogue is kept in [`docs/sample-products.json`](./docs/sample-products.json) for QA only and is intentionally not loaded by the storefront.

### Admin saving

- With a GitHub token and repository configured, products, orders and categories publish to the repository.
- Without GitHub, product and order changes stay in this browser and can be exported as JSON/CSV. Use that export to update the repository manually.
- Admin authentication remains the existing password/hash flow with a `sessionStorage` session.

---

## Cart, orders and shipping

- Cart storage key: `sk_cart`; wishlist: `sk_wishlist`; order notes: `sk_order_notes`.
- Orders are saved locally under `sk_pending_orders` and mirrored to `orders.json` through the GitHub Contents API when configured.
- Checkout does not take payment. It saves the request locally and opens the preferred contact channel with the order message filled in.
- Shipping defaults to `quoted`: delivery cost and timing are confirmed with the quote. Optional flat-fee and included modes are available in Setup.
- Free shipping thresholds, waitlists, drop lists and price-list signups are not part of this storefront.
- Cart PDF uses pinned jsPDF and jspdf-autotable CDN builds, loaded only on demand. The rupee symbol needs the runtime Inter font fetch; without it the PDF falls back to `Rs.`. Printing the cart is the offline fallback.

---

## Pages and assets

```text
index.html, shop.html, product.html, cart.html, checkout.html
congrats.html, track.html, wishlist.html
about.html, contact.html, faq.html
shipping-returns.html, terms.html, privacy.html
admin.html, setup.html
config.json, products.json, orders.json (created on first order)
css/store.css
js/app.js, js/payments.js
api/create-checkout-session.js
assets/brand/                  logos, favicons, manifest, social image
docs/PLAN.md                   implementation plan
docs/PHOTOS-NEEDED.md          photo paths and sizes
docs/sample-products.json      QA catalogue, not loaded by the store
```

---

## API keys

- **GitHub token:** GitHub → Settings → Developer settings → Personal access tokens → Fine-grained. Grant **Contents: Read and write** on the store repository.
- **ImgBB key:** free account at [imgbb.com](https://imgbb.com), then [api.imgbb.com](https://api.imgbb.com).
- **Stripe secret key:** only relevant if online payment is enabled later; use a hosting environment variable, never `config.json`.

---

## Verification status

JavaScript syntax was checked with `node --check` for external scripts and every inline page script. Full browser screenshots at 360/390/768/1280px in light and dark mode were not run in this environment; perform that final visual QA after adding the real catalogue and contact details.

See [`docs/CHANGES.md`](./docs/CHANGES.md) for the rewrite summary and known limitations.

---

## Deployment

### GitHub Pages

1. Push the repository to GitHub.
2. Repository Settings → Pages → Source → **GitHub Actions**.
3. The included workflow deploys on every commit.
4. Open `/setup.html`, publish or commit `config.json`, then add products in `/admin.html`.

### Vercel

1. Import the repository at [vercel.com](https://vercel.com).
2. Deploy with the included `vercel.json`.
3. Open `/setup.html`, publish or commit `config.json`.

See [`VERCEL-SETUP.md`](./VERCEL-SETUP.md) for details.

---

## License

MIT. Original storefront-kit foundation by [IAMBOYYY](https://github.com/IAMBOYYY).
