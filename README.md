# Bulk Electronics

Wholesale electronics storefront: power banks, earbuds, speakers, chargers, LED lighting, cables and wearables.

Static HTML, CSS and vanilla JavaScript. No build step, no framework, no local install. Deploy the repository to GitHub Pages or Vercel, then use `/setup.html` and `/admin.html` to run the store.

---

## Quick start

1. Open `/setup.html` on the deployed site.
2. Fill in the store identity, design tokens, homepage content, contact channels, checkout settings, payments and admin password.
3. Download the generated `config.json` and commit it to the repository root.
4. Open `/admin.html` and add products. Each product supports MOQ, quantity step, unit label, lead time and price tiers.
5. Add photos using the paths in [`docs/PHOTOS-NEEDED.md`](./docs/PHOTOS-NEEDED.md).

`products.json` ships as an empty array. The storefront is fully usable before products are added; empty states are intentional.

---

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Homepage: hero, featured products, categories, editorial, delivery, price-list request, reviews |
| `shop.html` | Full catalogue with search, category/price/stock filters and sorting |
| `product.html?id=SERIAL` | Gallery, MOQ, tier table, specs, related products and recently viewed |
| `cart.html` | Quantity, MOQ and tier-aware cart |
| `checkout.html` | Shipping details, payment methods, order summary |
| `congrats.html` | Order confirmation with optional image, video and audio |
| `about.html` | Store story and business details |
| `contact.html` | Contact channels and prefilled message |
| `privacy.html` | Privacy policy |
| `terms.html` | Terms of service |
| `admin.html` | Password-protected product and order management |
| `setup.html` | Setup wizard that generates `config.json` |

---

## Configuration

All storefront content comes from `config.json`. The setup wizard writes the same structure. The main sections are:

- `store`: name, tagline, logo, favicon, currency, locale and price decimals.
- `design`: CSS colour tokens, fonts, button style and radius.
- `utilityBar` and `ticker`: thin announcement bar and scrolling ticker.
- `hero.slides`: up to 8 slides with image, eyebrow, headline, copy and two calls to action.
- `home.sections`: enable or disable the homepage sections.
- `bulk`: default quantity step and from-price / tier-table visibility.
- `content`: navigation, homepage, shop, product, cart, checkout, about, contact and footer copy.
- `contact.channels`: WhatsApp, Telegram, Instagram, Facebook, email, phone and Twitter/X.
- `checkout`: delivery note, thank-you message, required fields and order-ID visibility.
- `payments`: Cash on Delivery, chat/social orders, Stripe, PayPal and Razorpay.
- `features`: search, categories, cart, related products, specs and recently viewed.
- `api`: GitHub repo, branch, token and ImgBB key.
- `admin`: password hash created by the setup wizard.

Never overwrite `api` or `admin` with empty values when editing by hand. The setup wizard preserves them when its API fields are left blank.

---

## Products and bulk pricing

Products are stored in `products.json` and managed from `/admin.html`.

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
  "description": "Wholesale power bank with fast charging.",
  "specs": {
    "Capacity": "10000mAh",
    "Warranty": "6 months"
  }
}
```

Tier `min` values must be ascending. The product page, cart, checkout and order message all recalculate from the tiers. `moq` and `step` are enforced in the quantity controls and cart.

Stock values: `in_stock`, `limited`, `out_of_stock`.

---

## Cart and orders

The cart uses the `sk_cart` localStorage key. Items store `{ id, name, price, image, qty }`; `price` is the current unit price for the selected quantity and is recalculated when the cart loads.

Orders are saved to `orders.json` through the GitHub Contents API. Manage order status in `/admin.html` under Orders. A public repository makes `orders.json` and `config.json` readable by anyone, including customer details. Use Vercel with a private repository before accepting real orders.

---

## Payments

- **Cash on Delivery** and **order via chat/social** work on any static host with no setup.
- **PayPal** and **Razorpay** use client-side SDKs and work on GitHub Pages once their keys are set.
- **Stripe** uses `api/create-checkout-session.js` and works on Vercel only. Put the publishable key in `config.json` and set `STRIPE_SECRET_KEY` as a Vercel environment variable. Never commit the secret key.

---

## Deployment

### GitHub Pages

1. Push the repository to GitHub.
2. Repository Settings → Pages → Source → **GitHub Actions**.
3. The included workflow deploys on every commit.
4. Visit `/setup.html`, generate `config.json`, commit it, then add products in `/admin.html`.

### Vercel

1. Import the repository at [vercel.com](https://vercel.com).
2. Deploy with the included `vercel.json`.
3. Visit `/setup.html`, generate `config.json`, then commit it.
4. Make the repository private and keep `STRIPE_SECRET_KEY` in Vercel environment variables.

See [`VERCEL-SETUP.md`](./VERCEL-SETUP.md) for the detailed Vercel walkthrough.

---

## Files

```text
index.html, shop.html, product.html, cart.html, checkout.html
congrats.html, about.html, contact.html, privacy.html, terms.html
admin.html, setup.html
config.json, products.json, orders.json (created on first order)
css/store.css
js/app.js, js/payments.js
api/create-checkout-session.js
assets/brand/                  logos, favicons, manifest, social image
assets/hero/                   hero-1..8 (optional)
assets/editorial/              main (optional)
assets/categories/             one image per category slug (optional)
assets/congrats/               congrats.jpg / .mp4 / .mp3
docs/PLAN.md                   implementation notes
docs/PHOTOS-NEEDED.md          exact photo paths and sizes
```

---

## API keys

- **GitHub token:** GitHub → Settings → Developer settings → Personal access tokens → Fine-grained. Grant **Contents: Read and write** on the store repository.
- **ImgBB key:** free account at [imgbb.com](https://imgbb.com), then [api.imgbb.com](https://api.imgbb.com).
- **Stripe secret key:** Vercel environment variable only, never in `config.json`.

---

## License

MIT. Original storefront-kit foundation by [IAMBOYYY](https://github.com/IAMBOYYY).
