# AI customization guide

Paste your current `config.json` into an AI, describe the change, and commit the updated JSON. The setup wizard at `/setup.html` is usually faster for content edits; use this guide for bulk rewrites or copy changes across many fields.

---

## Master prompt

```text
This is the config.json for my Bulk Electronics storefront.

[PASTE YOUR ENTIRE config.json HERE]

Update it with the following changes and return ONLY valid JSON, with no explanation or markdown.

STORE
- Name: [STORE NAME]
- Tagline: [ONE LINE]
- Currency: [INR / USD / EUR]
- Currency symbol: [₹ / $ / €]
- Locale: [en-IN / en-US]

DESIGN
- Ink / primary color: [HEX]
- Accent color: [HEX]
- Page background: [HEX]
- Surface color: [HEX]
- Line color: [HEX]
- Muted text color: [HEX]
- Display font: [GOOGLE FONT]
- Body font: [GOOGLE FONT]
- Button style: [pill / rounded / sharp]

HOMEPAGE
- Utility bar message: [TEXT]
- Ticker items: [ITEM 1], [ITEM 2], [ITEM 3]
- Hero slide 1 headline: [TEXT]
- Hero slide 1 copy: [TEXT]
- Hero slide 1 primary CTA: [TEXT] → [URL]
- Featured section title: [TEXT]
- Category section title: [TEXT]
- Editorial section title and lede: [TEXT]
- Delivery section title and copy: [TEXT]
- Price-list section title and copy: [TEXT]
- Reviews: [LEAVE EMPTY UNLESS REAL CUSTOMER REVIEWS EXIST]

BULK SETTINGS
- Default quantity step: [NUMBER]
- Show from-price: [true / false]
- Show tier table: [true / false]
- Show MOQ tag: [true / false]

CONTACT CHANNELS
- WhatsApp: [NUMBER OR BLANK]
- Telegram: [USERNAME OR BLANK]
- Instagram: [USERNAME OR BLANK]
- Facebook: [PAGE OR BLANK]
- Email: [ADDRESS OR BLANK]
- Phone: [NUMBER OR BLANK]
- Twitter/X: [USERNAME OR BLANK]
- Primary channel: [whatsapp / telegram / instagram / facebook / email / phone]
- Order message: [TEXT]

CHECKOUT
- Delivery note: [TEXT]
- Thank-you message: [TEXT]
- Require phone: [true / false]
- Require email: [true / false]
- Show order ID: [true / false]
- Default country: [COUNTRY NAME]

PAYMENTS
- Cash on Delivery: [true / false]
- Chat/social order: [true / false]
- Stripe: [true / false]
- PayPal: [true / false]
- Razorpay: [true / false]

BUSINESS AND LEGAL
- Legal name: [TEXT]
- Address: [TEXT]
- Support email: [ADDRESS]
- Support phone: [NUMBER]
- Returns window: [DAYS]
- Shipping note: [TEXT]
- Privacy notes: [TEXT]
- Terms notes: [TEXT]
- Returns notes: [TEXT]

Preserve the existing api and admin sections exactly. Do not invent products, prices, reviews or customer quotes.
```

---

## What the AI can change

| Field | Effect |
|---|---|
| `store` | Store name, logo, currency and price formatting everywhere |
| `design` | Colours, fonts, button style and radius |
| `utilityBar` / `ticker` | Announcement bar and scrolling ticker |
| `hero.slides` | Homepage hero copy, imagery and calls to action |
| `home.sections` | Which homepage sections render |
| `bulk` | Quantity step defaults and tier/from-price visibility |
| `content` | All navigation, page headings, empty states, labels and footer copy |
| `contact` | Contact channels, floating button and order message |
| `checkout` | Delivery note, thank-you message, required fields and order ID |
| `payments` | Enabled payment methods and processor keys |
| `features` | Search, filters, cart, related products, specs and recently viewed |
| `business` / `legal` | About, Privacy and Terms content |
| `congrats` | Order-confirmation heading, message and media URLs |

Orders live in `orders.json`, not `config.json`. Manage them in `/admin.html` under Orders.

---

## Editing config.json safely

1. Open `/setup.html` on the deployed site. It preloads the current config.
2. Make changes in the wizard, or paste adjusted JSON into the review textarea.
3. Download `config.json` and replace the file in the repository root.
4. Commit. The site updates on the next deploy.

`api` and `admin` must keep their existing values. The setup wizard preserves them when the API/admin password fields are left blank.

---

## Adding products

Use `/admin.html`, or edit `products.json` manually:

```json
[
  {
    "id": "p_001",
    "name": "10000mAh Power Bank",
    "images": ["https://example.com/power-bank.jpg"],
    "category": "Power banks",
    "price": 649,
    "oldPrice": 799,
    "moq": 10,
    "step": 10,
    "unit": "pc",
    "leadTime": "3-5 days",
    "tiers": [
      { "min": 10, "price": 649 },
      { "min": 50, "price": 599 },
      { "min": 100, "price": 549 }
    ],
    "badge": "NEW",
    "description": "Wholesale power bank with fast charging.",
    "specs": {
      "Capacity": "10000mAh",
      "Warranty": "6 months"
    },
    "stock": "in_stock",
    "featured": true
  }
]
```

Tier `min` values must be ascending. Stock values are `in_stock`, `limited` and `out_of_stock`. Product images are uploaded through ImgBB in the admin panel or supplied as URLs.

---

## Images

Hero, editorial and category images are optional and auto-discovered. Exact filenames and recommended sizes are in [`docs/PHOTOS-NEEDED.md`](./docs/PHOTOS-NEEDED.md).

---

## API keys

- **GitHub token:** GitHub → Settings → Developer settings → Personal access tokens → Fine-grained. Grant **Contents: Read and write** on the store repository.
- **ImgBB key:** free account at [imgbb.com](https://imgbb.com), then [api.imgbb.com](https://api.imgbb.com).
- **Stripe secret key:** Vercel environment variable `STRIPE_SECRET_KEY`, never `config.json`.
