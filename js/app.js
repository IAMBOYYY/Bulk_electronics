/* ============================================================
   StorefrontKit / Bulk Electronics — app.js
   Shared config, products, pricing, cart, shell and helpers.
   ============================================================ */

window.SK = window.SK || {};

/* ── Defaults (deep-merged underneath config.json) ────────── */
SK.DEFAULTS = {
  store: {
    name: 'Bulk Electronics',
    tagline: 'Wholesale electronics from Indian makers.',
    logo: 'assets/brand/logo/logo-primary.svg',
    logoReversed: 'assets/brand/logo/logo-reversed.svg',
    favicon: 'assets/brand/favicons/favicon.svg',
    currency: 'INR',
    currencySymbol: '₹',
    locale: 'en-IN',
    priceDecimals: 0
  },
  design: {
    theme: 'light',
    primaryColor: '#17181A',
    accentColor: '#E4572E',
    onAccentColor: '#17181A',
    bgColor: '#FFFFFF',
    surfaceColor: '#F1EEE7',
    lineColor: '#E3DFD6',
    textColor: '#17181A',
    mutedColor: '#5F636A',
    successColor: '#17181A',
    dangerColor: '#B3261E',
    displayFont: 'Bebas Neue',
    bodyFont: 'Inter',
    buttonStyle: 'pill',
    animations: true,
    cardColor: '#FFFFFF',
    headingFont: 'Bebas Neue',
    borderRadius: '0',
    heroStyle: 'image',
    cardHoverEffect: 'zoom',
    productColumns: 4
  },
  utilityBar: { enabled: true, message: 'Wholesale electronics from Indian makers.', links: [] },
  ticker: {
    enabled: true,
    items: [
      'Direct from Indian makers',
      'Bulk pricing that drops as quantity grows',
      'Order on the site or on WhatsApp'
    ]
  },
  images: { autoDiscover: true, formats: ['jpg', 'webp', 'png', 'jpeg'] },
  announcement: { enabled: false, text: '', bgColor: '#E4572E', textColor: '#17181A' },
  hero: {
    enabled: true,
    autoplay: true,
    intervalMs: 5500,
    pauseOnHover: true,
    showArrows: true,
    showDots: true,
    zoom: true,
    meta: ['Bulk pricing', 'Direct from Indian makers'],
    slides: [
      {
        image: '',
        eyebrow: 'Wholesale electronics · India',
        headline: 'Power up\\nyour shelves.',
        copy: 'Power banks, earbuds, speakers, chargers and LED lighting — sourced from Indian makers and priced to move in bulk.',
        cta1Text: 'Shop the range',
        cta1Url: 'shop.html',
        cta2Text: 'Request a price list',
        cta2Url: '#price-list'
      },
      {
        image: '',
        eyebrow: 'Tiered pricing',
        headline: 'Buy more.\\nPay less.',
        copy: 'Every product carries a clear minimum order and quantity tiers, so the unit price drops as your order grows.',
        cta1Text: 'Browse all stock',
        cta1Url: 'shop.html',
        cta2Text: 'Talk to us',
        cta2Url: 'contact.html'
      }
    ],
    headline: 'Power up your shelves.',
    subheadline: 'Power banks, earbuds, speakers, chargers and LED lighting — sourced from Indian makers and priced to move in bulk.',
    ctaText: 'Shop the range',
    ctaUrl: 'shop.html',
    backgroundImage: ''
  },
  home: {
    featuredCount: 8,
    sections: { featured: true, editorial: true, categories: true, delivery: true, priceList: true, reviews: true }
  },
  bulk: { defaultStep: 10, showFromPrice: true, showTierTable: true, showMoqTag: true },
  contact: {
    channels: { whatsapp: '', telegram: '', instagram: '', facebook: '', email: '', phone: '', twitter: '' },
    primaryChannel: 'whatsapp',
    checkoutChannels: ['whatsapp', 'telegram', 'email'],
    orderMessage: "Hi! I'd like to place a wholesale order.",
    floatingButton: true,
    floatingChannel: 'whatsapp'
  },
  checkout: {
    paymentMethod: 'cod',
    deliveryNote: 'Our team will contact you to confirm your delivery address and timing.',
    showOrderId: true,
    thankYouMessage: 'Thank you for your order! We will be in touch shortly.',
    requirePhone: true,
    requireEmail: false,
    defaultCountry: ''
  },
  payments: {
    methods: { cod: true, social: true, stripe: false, paypal: false, razorpay: false },
    order: ['cod', 'social', 'stripe', 'paypal', 'razorpay'],
    stripe: { publishableKey: '', note: '' },
    paypal: { clientId: '', currency: 'INR' },
    razorpay: { keyId: '' }
  },
  congrats: { heading: 'Order received!', message: "We'll confirm stock and delivery with you shortly.", imageUrl: '', videoUrl: '', audioUrl: '' },
  features: { search: true, categories: true, cart: true, relatedProducts: true, productSpecs: true, stockBadge: true, floatingContact: true, recentlyViewed: true },
  api: { imgbbKey: 'YOUR_IMGBB_KEY_HERE', githubToken: 'YOUR_GITHUB_TOKEN_HERE', githubRepo: '', githubBranch: 'main' },
  admin: { password: 'admin123' },
  footer: { tagline: 'Wholesale electronics from Indian makers.', showPoweredBy: false },
  about: {
    story: 'Bulk Electronics supplies power banks, earbuds, speakers, chargers, LED lighting and wearables from Indian makers to shops and resellers.',
    mission: 'Clear bulk pricing, honest stock updates and a real person to talk to.'
  },
  business: {
    legalName: '', address: '', supportEmail: '', supportPhone: '',
    returnsWindowDays: '30', shippingNote: 'Dispatch timing is confirmed with you after your order.'
  },
  legal: { privacyNotes: '', termsNotes: '', returnsNotes: '' },
  content: {
    nav: { home: 'Home', shop: 'Shop', about: 'About', contact: 'Contact' },
    home: {
      featured: { eyebrow: 'Wholesale range', title: 'Bulk-ready electronics.', intro: 'Power banks, audio, lighting, charging and wearables — sourced for shops that sell in volume.', linkText: 'Shop all' },
      editorial: { eyebrow: 'Built for bulk buyers', title: 'Stock that\\nmoves.', lede: 'Tiered pricing, clear minimums and a direct line to the team. Order on the site or send the list over on WhatsApp.', buttonText: 'Talk to us', buttonUrl: 'contact.html', stats: [] },
      categories: { eyebrow: 'Shop by category', title: 'Find your range.', linkText: 'All products' },
      delivery: { eyebrow: 'Dispatch', title: 'Packed, checked, on its way.', copy: 'Every order is checked before it leaves. Delivery timing is confirmed directly with you after checkout.' },
      priceList: { eyebrow: 'Trade pricing', title: 'Get the price list.', copy: "Send your email and we'll open a message in your preferred contact channel with it filled in.", placeholder: 'you@business.com', buttonText: 'Request price list' },
      reviews: []
    },
    shop: {
      eyebrow: 'Catalogue', title: 'All products',
      intro: 'Filter the full range by category, price and stock. Every price is a wholesale from-price.',
      filters: 'Filters', result: 'products', empty: 'No products have been added yet. Check back soon.',
      noMatch: 'No products match these filters.', loadMore: 'Load more', clear: 'Clear filters',
      category: 'Category', maxPrice: 'Max price', inStock: 'In stock only', sort: 'Sort',
      sortFeatured: 'Featured', sortPriceAsc: 'Price: low to high', sortPriceDesc: 'Price: high to low',
      sortName: 'Name A–Z', all: 'All products'
    },
    product: {
      description: 'Description', specs: 'Specifications', shipping: 'Shipping', reviews: 'Reviews',
      addToCart: 'Add to cart', buyNow: 'Buy it now', whatsapp: 'Ask on WhatsApp', moq: 'MOQ',
      from: 'From', unit: '/pc', tierTitle: 'Bulk pricing', qty: 'Quantity', total: 'Total',
      related: 'Related products', recently: 'Recently viewed', noImage: 'Photo coming soon'
    },
    cart: {
      title: 'Your cart', empty: 'Your cart is empty.', emptyCta: 'Browse products',
      summary: 'Order summary', subtotal: 'Subtotal', checkout: 'Checkout',
      note: 'Tier prices are recalculated from the quantity in your cart.', remove: 'Remove'
    },
    checkout: {
      title: 'Checkout', intro: "Add your details and choose how you'd like to pay or send the order.",
      details: 'Your details', summary: 'Order summary', place: 'Place order',
      back: 'Edit cart', steps: ['Cart', 'Details', 'Done']
    },
    about: {
      eyebrow: 'Our story', title: 'Built for bulk.',
      story: 'Bulk Electronics supplies power banks, earbuds, speakers, chargers, LED lighting and wearables from Indian makers to shops and resellers.',
      mission: 'Clear bulk pricing, honest stock updates and a real person to talk to.'
    },
    contact: {
      eyebrow: 'Contact', title: "Let's talk stock.",
      intro: "Send a message over any channel below. Include the products and quantities you need and we'll reply with availability and pricing.",
      formTitle: 'Send a message', formNote: 'This opens your preferred contact channel with the message ready to send.'
    },
    footer: {
      tagline: 'Wholesale electronics from Indian makers.',
      note: 'Power banks, earbuds, speakers, LED lighting, cables, chargers and wearables for bulk buyers.'
    },
    congrats: { continue: 'Continue shopping' }
  }
};

/* Consumer-storefront defaults layered over the legacy block above. */
Object.assign(SK.DEFAULTS.store, {
  tagline: 'Big tech. Small prices.'
});
Object.assign(SK.DEFAULTS.design, {
  primaryColor: '#111111', accentColor: '#FF4D1C', onAccentColor: '#111111',
  bgColor: '#FFFFFF', surfaceColor: '#F5F5F5', lineColor: '#E6E6E6',
  textColor: '#111111', mutedColor: '#6B6B6B', successColor: '#0A7B47', dangerColor: '#D30005'
});
Object.assign(SK.DEFAULTS.utilityBar, {
  enabled: true,
  message: 'Free shipping over ₹2,999 · 30-day returns · 1-year warranty',
  links: [
    { label: 'Track order', url: 'track.html' },
    { label: 'Help', url: 'faq.html' },
    { label: 'Wishlist', url: 'wishlist.html' }
  ]
});
SK.DEFAULTS.ticker = {
  enabled: true,
  items: ['Free shipping over ₹2,999', '30-day easy returns', '1-year warranty on every device', 'New drops every Friday', 'Pay on delivery or UPI']
};
SK.DEFAULTS.home = {
  featuredCount: 8,
  sections: { featured: true, editorial: true, categories: true, deals: true, benefits: true, bestsellers: true, brands: true, reviews: true, priceList: true }
};
SK.DEFAULTS.bulk = { defaultStep: 1, showFromPrice: false, showTierTable: true, showMoqTag: false };
SK.DEFAULTS.commerce = { freeShippingThreshold: 2999, shippingFee: 99, codFee: 0 };
SK.DEFAULTS.coupons = {
  WELCOME10: { type: 'percent', value: 10, label: '10% off your first order' },
  BULK500: { type: 'fixed', value: 500, label: '₹500 off orders over ₹4,999', min: 4999 },
  FREESHIP: { type: 'shipping', value: 0, label: 'Free shipping on this order' }
};
SK.DEFAULTS.categoryImages = {};
SK.DEFAULTS.brands = ['ANKER', 'boAt', 'NOISE', 'realme', 'MI', 'SAMSUNG', 'SONY', 'JBL'];
Object.assign(SK.DEFAULTS.contact, {
  primaryChannel: 'email',
  checkoutChannels: ['email'],
  orderMessage: "Hi! I'd like to place an order from Bulk Electronics.",
  floatingChannel: 'email'
});
Object.assign(SK.DEFAULTS.checkout, {
  deliveryNote: 'Demo checkout — no live payment is captured. We will confirm stock, payment and delivery with you after you place the order.',
  thankYouMessage: 'Your order is in. We will confirm stock and delivery with you shortly.',
  requireEmail: true,
  defaultCountry: 'India'
});
SK.DEFAULTS.payments = {
  methods: { cod: true, social: true, stripe: false, paypal: false, razorpay: true },
  order: ['cod', 'razorpay', 'social', 'stripe', 'paypal'],
  stripe: { publishableKey: '', note: '' },
  paypal: { clientId: '', currency: 'INR' },
  razorpay: { keyId: '' }
};
SK.DEFAULTS.features = { search: true, categories: true, cart: true, wishlist: true, coupons: true, relatedProducts: true, productSpecs: true, stockBadge: true, floatingContact: true, recentlyViewed: true };
Object.assign(SK.DEFAULTS.footer, {
  tagline: 'Big tech. Small prices. Audio, power, smart home and desk gear for everyday life.'
});
SK.DEFAULTS.about = {
  story: 'Bulk Electronics is a direct-to-you tech store. We work with makers and skip the layers in between so better audio, power and smart-home gear costs less. Every product is checked before it ships and backed by a one-year warranty.',
  mission: 'Honest pricing, fast dispatch and a real person to talk to when something goes wrong.'
};
Object.assign(SK.DEFAULTS.business, {
  legalName: 'Bulk Electronics', address: 'Bengaluru, India',
  supportEmail: 'hello@bulkelectronics.in',
  returnsWindowDays: '30',
  shippingNote: 'Free shipping over ₹2,999. Orders placed before 4pm ship the same day.'
});

SK.config = {};
SK.products = [];
SK._productsLoaded = false;

/* ── Small helpers ────────────────────────────────────────── */
SK.isPlain = function (v) {
  return !!v && typeof v === 'object' && !Array.isArray(v);
};

SK.deepMerge = function (base, override) {
  const out = Array.isArray(base) ? base.slice() : { ...base };
  if (!SK.isPlain(override)) return out;
  Object.keys(override).forEach(key => {
    const val = override[key];
    if (val === undefined) return;
    if (SK.isPlain(val) && SK.isPlain(out[key])) out[key] = SK.deepMerge(out[key], val);
    else out[key] = val;
  });
  return out;
};

SK.esc = function (value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
};
SK.attr = SK.esc;

SK.text = function (path, fallback) {
  const value = String(path).split('.').reduce((obj, key) => (obj == null ? undefined : obj[key]), SK.config);
  return value === undefined || value === null || value === '' ? fallback : value;
};

SK.lineBreaks = function (text, accentLast) {
  const lines = String(text == null ? '' : text).split(/\n|\\n/);
  return lines.map((line, i) => {
    const html = SK.esc(line);
    return accentLast && lines.length > 1 && i === lines.length - 1
      ? `<span class="accent">${html}</span>` : html;
  }).join('<br>');
};

SK.slug = function (text) {
  return String(text || '').toLowerCase().trim()
    .replace(/&/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
};

SK.param = function (name) {
  try { return new URLSearchParams(location.search).get(name) || ''; } catch { return ''; }
};

/* ── Config ───────────────────────────────────────────────── */
SK.loadConfig = async function () {
  let raw = {};
  try {
    const res = await fetch('./config.json?' + Date.now(), { cache: 'no-store' });
    if (res.ok) raw = await res.json();
  } catch (e) { /* offline / file:// — defaults still render */ }
  SK.rawConfig = raw;
  SK.config = SK.deepMerge(SK.DEFAULTS, raw);
  SK.applyDesign();
  return SK.config;
};

SK.applyDesign = function () {
  const d = SK.config.design || {};
  const root = document.documentElement;
  const ink = d.textColor || d.primaryColor || '#111111';
  const paper = d.bgColor || '#FFFFFF';
  const surface = d.surfaceColor || d.cardColor || '#F5F5F5';
  const line = d.lineColor || '#E6E6E6';
  const muted = d.mutedColor || '#6B6B6B';
  const accent = d.accentColor || '#FF4D1C';
  const onAccent = d.onAccentColor || ink;
  const display = d.displayFont || d.headingFont || 'Bebas Neue';
  const body = d.bodyFont || 'Inter';

  root.setAttribute('data-theme', d.theme === 'dark' ? 'dark' : 'light');
  const vars = {
    '--ink': ink, '--paper': paper, '--surface': surface, '--line': line,
    '--muted': muted, '--accent': accent, '--on-accent': onAccent,
    '--success': d.successColor || '#0A7B47', '--accent-soft': '#FFF0EB',
    '--charcoal': '#2A2B2E', '--display': `'${display}', 'Arial Narrow', Impact, sans-serif`,
    '--sans': `'${body}', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
    '--radius': '0px', '--radius-sm': '4px', '--radius-md': '8px', '--radius-pill': '999px',
    '--skx-text': ink, '--skx-mute': muted, '--skx-line': line, '--skx-card': surface,
    '--skx-accent': accent, '--skx-danger': d.dangerColor || '#B3261E', '--skx-radius': '8px'
  };
  Object.keys(vars).forEach(key => root.style.setProperty(key, vars[key]));

  SK._ensureFonts(display, body);

  const ann = SK.config.announcement || {};
  const bar = document.getElementById('announcementBar');
  if (bar) {
    bar.hidden = !ann.enabled;
    if (ann.enabled) {
      bar.style.background = ann.bgColor || accent;
      bar.style.color = ann.textColor || onAccent;
      bar.textContent = ann.text || '';
    }
  }

  document.querySelectorAll('[data-store-name]').forEach(el => { el.textContent = SK.config.store?.name || 'Bulk Electronics'; });
  SK._applyLogo();

  const fav = SK.config.store?.favicon;
  if (fav) {
    let link = document.querySelector("link[rel='icon']");
    if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
    link.href = fav;
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = surface;
};

SK._ensureFonts = function (display, body) {
  let link = document.getElementById('gfonts');
  if (!link) {
    link = document.createElement('link');
    link.id = 'gfonts';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  const families = [...new Set([display, body])].filter(Boolean);
  link.href = 'https://fonts.googleapis.com/css2?' + families.map(f =>
    `family=${encodeURIComponent(f).replace(/%20/g, '+')}:wght@300;400;500;600;700;800`
  ).join('&') + '&display=swap';
};

SK._applyLogo = function () {
  const el = document.getElementById('navLogoWrap');
  if (!el) return;
  const s = SK.config.store || {};
  el.innerHTML = s.logo
    ? `<img src="${SK.attr(s.logo)}" alt="${SK.attr(s.name || 'Store')}">`
    : `<span class="brand-text">${SK.esc(s.name || 'Store')}</span>`;
};

/* ── Products ─────────────────────────────────────────────── */
SK.loadProducts = async function () {
  let items = null;
  try {
    const res = await fetch('./products.json?' + Date.now(), { cache: 'no-store' });
    if (res.ok) items = await res.json();
    else if (res.status === 404) items = await SK._loadProductsFromGitHub();
  } catch (e) {
    items = null;
  }
  SK.products = Array.isArray(items) ? items.filter(p => p && p.id != null) : [];
  SK._productsLoaded = true;
  SK.sanitizeCart();
  return SK.products;
};

SK._loadProductsFromGitHub = async function () {
  const api = SK.config.api || {};
  if (!api.githubRepo || !api.githubRepo.includes('/')) return null;
  try {
    const [owner, repo] = api.githubRepo.split('/');
    const headers = { Accept: 'application/vnd.github.v3+json' };
    if (api.githubToken && !/^YOUR_/.test(api.githubToken)) headers.Authorization = 'token ' + api.githubToken;
    const branch = api.githubBranch || 'main';
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/products.json?ref=${encodeURIComponent(branch)}`, { headers });
    if (!res.ok) return null;
    const data = await res.json();
    return JSON.parse(atob(String(data.content || '').replace(/\n/g, '')));
  } catch (e) { return null; }
};

SK.getProductById = function (id) {
  return SK.products.find(p => String(p.id) === String(id)) || null;
};
SK._productById = SK.getProductById;

SK.getProductImages = function (p) {
  if (!p) return [];
  const list = Array.isArray(p.images) ? p.images : (p.image ? [p.image] : []);
  return list.filter(src => typeof src === 'string' && src.trim());
};

SK.productPlaceholder = function (label) {
  return `<div class="product-placeholder" role="img" aria-label="${SK.attr(label || SK.text('content.product.noImage', 'Photo coming soon'))}">${SK.ICONS.image}</div>`;
};

SK.categories = function () {
  const map = new Map();
  SK.products.forEach(p => {
    const name = String(p.category || '').trim();
    if (!name) return;
    const key = name.toLowerCase();
    const entry = map.get(key) || { name, slug: SK.slug(name), count: 0 };
    entry.count++;
    map.set(key, entry);
  });
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
};

/* ── Pricing & bulk rules ──────────────────────────────────── */
SK.price = function (amount) {
  const store = SK.config.store || {};
  const sym = store.currencySymbol || '₹';
  const value = Number(amount);
  const decimals = Number.isFinite(Number(store.priceDecimals)) ? Math.max(0, Number(store.priceDecimals)) : 0;
  if (!Number.isFinite(value)) return sym + '0';
  return sym + value.toLocaleString(store.locale || 'en-IN', {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals
  });
};

SK.tiers = function (p) {
  if (!p || !Array.isArray(p.tiers)) return [];
  return p.tiers
    .map(t => ({ min: Math.max(1, parseInt(t.min, 10) || 1), price: Number(t.price) }))
    .filter(t => Number.isFinite(t.price) && t.price >= 0)
    .sort((a, b) => a.min - b.min);
};

SK.minPrice = function (p) {
  if (!p) return 0;
  const tiers = SK.tiers(p);
  if (tiers.length) return tiers[0].price;
  const price = Number(p.price);
  return Number.isFinite(price) ? price : 0;
};

SK.unitPrice = function (p, qty) {
  if (!p) return 0;
  const tiers = SK.tiers(p);
  const price = Number(p.price);
  const base = Number.isFinite(price) ? price : 0;
  if (!tiers.length) return base;
  const q = Math.max(1, Number(qty) || 1);
  let unit = tiers[0].price;
  tiers.forEach(t => { if (q >= t.min) unit = t.price; });
  return unit;
};

SK.getMoq = function (p) {
  const tiers = SK.tiers(p);
  const raw = parseInt(p && p.moq, 10);
  if (Number.isFinite(raw) && raw > 0) return raw;
  return tiers.length ? tiers[0].min : 1;
};

SK.getStep = function (p) {
  const raw = parseInt(p && p.step, 10);
  if (Number.isFinite(raw) && raw > 0) return raw;
  const fallback = parseInt(SK.config.bulk && SK.config.bulk.defaultStep, 10);
  return Number.isFinite(fallback) && fallback > 0 ? fallback : 1;
};

SK.snapQty = function (p, qty) {
  const moq = SK.getMoq(p);
  const step = SK.getStep(p);
  let q = parseInt(qty, 10);
  if (!Number.isFinite(q) || q < moq) q = moq;
  else q = moq + Math.ceil((q - moq) / step) * step;
  return q;
};

SK.lineTotal = function (p, qty) {
  return SK.unitPrice(p, qty) * Math.max(0, Number(qty) || 0);
};

/* ── Cart ─────────────────────────────────────────────────── */
SK.CART_KEY = 'sk_cart';

SK.lineKey = function (item) {
  if (!item) return '';
  return String(item.key || (item.id + (item.color ? '::' + item.color : '')));
};

SK.getCart = function () {
  try {
    const raw = JSON.parse(localStorage.getItem(SK.CART_KEY) || '[]');
    return Array.isArray(raw)
      ? raw.filter(i => i && i.id != null).map(i => ({ ...i, key: SK.lineKey(i) }))
      : [];
  } catch { return []; }
};

SK.saveCart = function (cart) {
  try { localStorage.setItem(SK.CART_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable */ }
  SK._updateCartBadge();
  SK.renderCartDrawer();
  document.dispatchEvent(new CustomEvent('sk:cart'));
};

SK.addToCart = function (product, qty, color) {
  if (!product) return;
  const amount = SK.snapQty(product, qty == null ? SK.getMoq(product) : qty);
  const colors = Array.isArray(product.colors) ? product.colors.filter(c => c && c.name) : [];
  const chosen = color || (colors[0] && colors[0].name) || '';
  const key = String(product.id) + (chosen ? '::' + chosen : '');
  const cart = SK.getCart();
  const existing = cart.find(x => x.key === key);
  if (existing) existing.qty = SK.snapQty(product, Number(existing.qty || 0) + amount);
  else {
    cart.push({
      id: product.id,
      key,
      name: product.name,
      price: SK.minPrice(product),
      image: SK.getProductImages(product)[0] || '',
      unit: product.unit || 'pc',
      qty: amount,
      color: chosen
    });
  }
  SK.saveCart(cart);
  SK.toast(`${product.name}${chosen ? ' · ' + chosen : ''} ×${amount} added`, 'success');
};

SK.removeFromCart = function (key) {
  SK.saveCart(SK.getCart().filter(x => x.key !== String(key) && String(x.id) !== String(key)));
};

SK.changeQty = function (key, direction) {
  const cart = SK.getCart();
  const item = cart.find(x => x.key === String(key) || String(x.id) === String(key));
  if (!item) return;
  const product = SK.getProductById(item.id);
  const step = product ? SK.getStep(product) : 1;
  const moq = product ? SK.getMoq(product) : 1;
  const next = Number(item.qty || 0) + (direction > 0 ? step : -step);
  item.qty = Math.max(moq, next);
  SK.saveCart(cart);
};

SK.clearCart = function () {
  try { localStorage.removeItem(SK.CART_KEY); } catch (e) { /* ignore */ }
  SK._updateCartBadge();
  SK.renderCartDrawer();
  document.dispatchEvent(new CustomEvent('sk:cart'));
};

SK.cartLines = function () {
  return SK.getCart().map(item => {
    const product = SK.getProductById(item.id);
    const qty = Number(item.qty) || 0;
    const unit = product ? SK.unitPrice(product, qty) : Number(item.price) || 0;
    return {
      item, product, qty, unit,
      key: SK.lineKey(item),
      color: item.color || '',
      name: (product && product.name) || item.name || 'Item',
      image: (product && SK.getProductImages(product)[0]) || item.image || '',
      unitName: (product && product.unit) || item.unit || 'pc',
      total: unit * qty
    };
  }).filter(line => line.qty > 0);
};

SK.cartTotal = function () {
  return SK.cartLines().reduce((sum, line) => sum + line.total, 0);
};

SK.cartCount = function () {
  return SK.getCart().reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
};

SK.sanitizeCart = function () {
  if (!SK._productsLoaded) return;
  const before = SK.getCart();
  const ids = new Set(SK.products.map(p => String(p.id)));
  const after = [];
  before.forEach(item => {
    if (!ids.has(String(item.id))) return;
    const product = SK.getProductById(item.id);
    after.push({
      ...item,
      key: SK.lineKey(item),
      color: item.color || '',
      name: product.name,
      price: SK.minPrice(product),
      image: SK.getProductImages(product)[0] || item.image || '',
      unit: product.unit || item.unit || 'pc',
      qty: SK.snapQty(product, item.qty)
    });
  });
  if (JSON.stringify(before) !== JSON.stringify(after)) SK.saveCart(after);
  else SK._updateCartBadge();
};

SK._updateCartBadge = function () {
  const count = SK.cartCount();
  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = count;
    if (el.classList.contains('bag-count')) el.hidden = count === 0;
  });
};

/* ── Wishlist ─────────────────────────────────────────────── */
SK.WISH_KEY = 'sk_wishlist';

SK.getWishlist = function () {
  try {
    const raw = JSON.parse(localStorage.getItem(SK.WISH_KEY) || '[]');
    return Array.isArray(raw) ? raw.map(String) : [];
  } catch { return []; }
};

SK.isWishlisted = function (id) {
  return SK.getWishlist().includes(String(id));
};

SK.toggleWishlist = function (id) {
  const key = String(id);
  const list = SK.getWishlist();
  const exists = list.includes(key);
  const next = exists ? list.filter(x => x !== key) : [key, ...list];
  try { localStorage.setItem(SK.WISH_KEY, JSON.stringify(next)); } catch (e) { /* ignore */ }
  SK.updateWishlistBadge();
  document.dispatchEvent(new CustomEvent('sk:wishlist'));
  return !exists;
};

SK.updateWishlistBadge = function () {
  const count = SK.getWishlist().length;
  document.querySelectorAll('[data-wish-count]').forEach(el => {
    el.textContent = count;
    el.hidden = count === 0;
  });
  document.querySelectorAll('[data-wish]').forEach(btn => {
    const on = SK.isWishlisted(btn.dataset.wish);
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? 'Remove from wishlist' : 'Save to wishlist');
  });
};

/* ── Coupons & order totals ───────────────────────────────── */
SK.COUPON_KEY = 'sk_coupon';

SK.getCouponCode = function () {
  try { return String(localStorage.getItem(SK.COUPON_KEY) || '').toUpperCase(); } catch { return ''; }
};

SK.couponInfo = function () {
  const code = SK.getCouponCode();
  if (!code) return null;
  const list = SK.config.coupons || {};
  const c = list[code];
  if (!c) return null;
  return { code, type: c.type, value: Number(c.value) || 0, label: c.label || code, min: Number(c.min) || 0 };
};

SK.applyCoupon = function (code) {
  const normalized = String(code || '').trim().toUpperCase();
  const list = SK.config.coupons || {};
  if (!normalized || !list[normalized]) {
    return { ok: false, message: SK.text('content.cart.couponInvalid', 'That code isn’t valid.') };
  }
  const c = list[normalized];
  const min = Number(c.min) || 0;
  const subtotal = SK.cartTotal();
  if (min && subtotal < min) {
    return { ok: false, message: 'Add ' + SK.price(min - subtotal) + ' more to use this code.' };
  }
  try { localStorage.setItem(SK.COUPON_KEY, normalized); } catch (e) { /* ignore */ }
  document.dispatchEvent(new CustomEvent('sk:coupon'));
  return { ok: true, code: normalized, label: c.label || normalized, message: SK.text('content.cart.couponApplied', 'Promo applied.') };
};

SK.clearCoupon = function () {
  try { localStorage.removeItem(SK.COUPON_KEY); } catch (e) { /* ignore */ }
  document.dispatchEvent(new CustomEvent('sk:coupon'));
};

SK.cartTotals = function () {
  const subtotal = SK.cartTotal();
  const commerce = SK.config.commerce || {};
  const threshold = Number(commerce.freeShippingThreshold) || 0;
  const fee = Number(commerce.shippingFee) || 0;
  const info = SK.couponInfo();
  let discount = 0;
  let couponFreeShip = false;

  if (info && (!info.min || subtotal >= info.min)) {
    if (info.type === 'percent') discount = Math.round(subtotal * info.value / 100);
    else if (info.type === 'fixed') discount = Math.min(subtotal, info.value);
    else if (info.type === 'shipping') couponFreeShip = true;
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const reachedFreeShip = threshold <= 0 || afterDiscount >= threshold;
  const shipping = subtotal > 0 && !reachedFreeShip && !couponFreeShip ? fee : 0;

  return {
    subtotal,
    discount,
    shipping,
    total: afterDiscount + shipping,
    coupon: info,
    threshold,
    fee,
    freeShip: reachedFreeShip || couponFreeShip,
    remaining: threshold > 0 ? Math.max(0, threshold - afterDiscount) : 0,
    progress: threshold > 0 ? Math.min(100, Math.round((afterDiscount / threshold) * 100)) : 100
  };
};

SK.renderFreeShip = function (totals) {
  const t = totals || SK.cartTotals();
  if (!t.threshold) return '';
  const msg = t.freeShip
    ? SK.text('content.cart.freeShipDone', 'Free shipping unlocked.')
    : String(SK.text('content.cart.freeShipLeft', 'You’re {amount} away from free shipping.')).replace('{amount}', SK.price(t.remaining));
  return `
    <div class="ship-progress${t.freeShip ? ' is-done' : ''}">
      <p>${t.freeShip ? SK.ICONS.check : SK.ICONS.truck}${SK.esc(msg)}</p>
      <span class="ship-bar"><i style="width:${t.progress}%"></i></span>
    </div>`;
};

/* ── Saved orders (local fallback / tracking) ─────────────── */
SK.getSavedOrders = function () {
  try {
    const raw = JSON.parse(localStorage.getItem('sk_pending_orders') || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch { return []; }
};

SK.getOrderById = function (id) {
  if (!id) return null;
  const orders = SK.getSavedOrders();
  return orders.find(o => String(o.id) === String(id)) || null;
};

/* ── Contact & order message ──────────────────────────────── */
SK.ICONS = {
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1-.2.2-.4.2-.7.1-1-.5-2.5-1.5-3.4-2.9-.2-.3-.1-.5.1-.7.2-.2.4-.5.6-.7.2-.2.2-.4.1-.6-.1-.2-.7-1.7-1-2.3-.2-.5-.5-.4-.7-.4-.2 0-.5 0-.7.2-.8.8-1.2 1.7-1.2 2.8 0 2.5 2.3 5.4 2.6 5.7.3.4 2.2 3 5.4 4.1 2.9 1 2.9.7 3.4.6.5-.1 1.7-.7 1.9-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.5 5.2L2 22l4.9-1.3C8.4 21.5 10.1 22 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.7 18.6 20c-.2 1-.8 1.2-1.7.8l-4.6-3.4-2.2 2.1c-.2.2-.4.4-.9.4l.3-4.6 8.4-7.6c.4-.3-.1-.5-.5-.2L7 12.7l-4.5-1.4c-1-.3-1-1 .2-1.4L20.6 3.4c.8-.3 1.6.2 1.3 1.3z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.7"/><circle cx="17.2" cy="6.8" r="1"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14V7.5c0-1 .5-2 2-2h1.7V2.1C17.3 2 16 2 14.6 2 11.5 2 9.5 4 9.5 7.2v2.3H6.5v4h3v8.4h4.5V13.5z"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.7 3.7 5 6.4 6.4l2.1-2.1c.3-.3.7-.4 1-.2 1.2.5 2.5.8 3.9.8.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.3c.6 0 1 .4 1 1 0 1.4.3 2.7.8 3.9.1.3.1.7-.2 1l-2.1 2.1z"/></svg>',
  twitter: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.3 3h3l-6.6 7.5L21 21h-6.1l-4.8-6.3L4.6 21H1.5l7.1-8-7-10h6.2l4.4 5.8L17.3 3z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 8h12l1 13H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.4l3 6.2 6.8.9-4.9 4.7 1.2 6.7L12 17.6 5.9 20.9l1.2-6.7-4.9-4.7 6.8-.9z"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h11v11H3z"/><path d="M14 9h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l8 3.5v5.5c0 5-3.4 8-8 9.5-4.6-1.5-8-4.5-8-9.5V6.5z"/><path d="m9 12 2 2 4-4"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 0 1 15.3-6.4L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.3 6.4L3 16"/><path d="M3 21v-5h5"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12 5 5 9-10"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 16-4 16 0"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 21c0-9 5-16 14-16-1 9-7 14-14 16z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18"/><circle cx="8.5" cy="8.5" r="1.6"/><path d="m21 15-5-5L5 21"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16M7 12h10M10 19h4"/></svg>'
};

SK.icon = function (name, size) {
  const s = size || 18;
  return `<span class="sk-icon" style="display:inline-flex;width:${s}px;height:${s}px;flex-shrink:0">${SK.ICONS[name] || ''}</span>`;
};

SK.CHANNEL_META = {
  whatsapp: { label: 'WhatsApp', icon: SK.ICONS.whatsapp },
  telegram: { label: 'Telegram', icon: SK.ICONS.telegram },
  instagram: { label: 'Instagram', icon: SK.ICONS.instagram },
  facebook: { label: 'Facebook', icon: SK.ICONS.facebook },
  email: { label: 'Email', icon: SK.ICONS.email },
  phone: { label: 'Call', icon: SK.ICONS.phone },
  twitter: { label: 'Twitter/X', icon: SK.ICONS.twitter }
};

SK.contactUrl = function (channel, message) {
  const channels = (SK.config.contact && SK.config.contact.channels) || {};
  const value = String(channels[channel] || '').trim();
  if (!value) return null;
  const enc = encodeURIComponent(message || '');
  switch (channel) {
    case 'whatsapp': return `https://wa.me/${value.replace(/\D/g, '')}?text=${enc}`;
    case 'telegram': return value.startsWith('@') ? `https://t.me/${value.slice(1)}` : `https://t.me/${value.replace(/\D/g, '')}`;
    case 'instagram': return `https://instagram.com/${value.replace('@', '')}`;
    case 'facebook': return value.startsWith('http') ? value : `https://facebook.com/${value}`;
    case 'email': return `mailto:${value}?subject=Order&body=${enc}`;
    case 'phone': return `tel:${value}`;
    case 'twitter': return `https://twitter.com/${value.replace('@', '')}`;
    default: return value.startsWith('http') ? value : null;
  }
};

SK.channels = function () {
  const channels = (SK.config.contact && SK.config.contact.channels) || {};
  return Object.keys(SK.CHANNEL_META).filter(key => String(channels[key] || '').trim());
};

SK.primaryContactUrl = function (message) {
  const c = SK.config.contact || {};
  const preferred = c.primaryChannel || 'whatsapp';
  return SK.contactUrl(preferred, message || c.orderMessage || 'Hi!') ||
    (SK.channels()[0] ? SK.contactUrl(SK.channels()[0], message || c.orderMessage || 'Hi!') : null);
};

SK.buildOrderMessage = function (method) {
  const base = (SK.config.contact && SK.config.contact.orderMessage) || 'Hi! I want to place an order.';
  const labels = {
    cod: 'Cash on Delivery', social: 'Social / Direct', stripe: 'Card (Stripe)',
    paypal: 'PayPal', razorpay: 'Razorpay'
  };
  const lines = SK.cartLines().map(line =>
    `• ${line.name}${line.color ? ' (' + line.color + ')' : ''} ×${line.qty} — ${SK.price(line.unit)} each = ${SK.price(line.total)}`
  ).join('\n');
  const t = SK.cartTotals();
  const summary = [`Subtotal: ${SK.price(t.subtotal)}`];
  if (t.discount) summary.push(`Discount (${t.coupon ? t.coupon.code : 'promo'}): −${SK.price(t.discount)}`);
  summary.push(`Shipping: ${t.shipping ? SK.price(t.shipping) : 'Free'}`);
  summary.push(`Total: ${SK.price(t.total)}`);
  const payment = method ? `\n*Payment: ${labels[method] || method}*` : '';
  return `${base}\n\n*Order #${SK._getOrderId()}*\n${lines}\n\n${summary.join('\n')}${payment}`;
};

SK._getOrderId = function () {
  if (!sessionStorage.getItem('sk_oid')) {
    sessionStorage.setItem('sk_oid', 'ORD' + Date.now().toString(36).toUpperCase());
  }
  return sessionStorage.getItem('sk_oid');
};

SK.resetOrderId = function () {
  try { sessionStorage.removeItem('sk_oid'); } catch (e) { /* ignore */ }
};

/* ── Recently viewed ──────────────────────────────────────── */
SK.addRecentlyViewed = function (id) {
  try {
    let rv = JSON.parse(localStorage.getItem('sk_rv') || '[]');
    rv = [id, ...rv.filter(x => String(x) !== String(id))].slice(0, 8);
    localStorage.setItem('sk_rv', JSON.stringify(rv));
  } catch (e) { /* ignore */ }
};

SK.getRecentlyViewed = function () {
  try { return JSON.parse(localStorage.getItem('sk_rv') || '[]'); } catch { return []; }
};

/* ── Toast ────────────────────────────────────────────────── */
let _toastTimer;
SK.toast = function (message, type) {
  let toast = document.getElementById('_sk_toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = '_sk_toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.background = type === 'error' ? 'var(--skx-danger)' : 'var(--ink)';
  toast.style.color = 'var(--paper)';
  toast.classList.add('is-visible');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
};

/* ── Photo discovery ──────────────────────────────────────── */
SK._imgCache = new Map();

SK._probeImage = function (src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
};

SK.firstExisting = async function (basePath) {
  if (!basePath) return null;
  if (/^https?:\/\//i.test(basePath) || /^\/\//.test(basePath)) return basePath;
  if (SK._imgCache.has(basePath)) return SK._imgCache.get(basePath);
  const formats = (SK.config.images && Array.isArray(SK.config.images.formats))
    ? SK.config.images.formats : ['jpg', 'webp', 'png', 'jpeg'];
  const hasExt = /\.(jpe?g|png|webp|avif|gif|svg)$/i.test(basePath);
  const candidates = hasExt ? [basePath] : formats.map(ext => `${basePath}.${ext}`);
  let found = null;
  for (const candidate of candidates) {
    if (await SK._probeImage(candidate)) { found = candidate; break; }
  }
  SK._imgCache.set(basePath, found);
  return found;
};

SK.heroImages = async function () {
  if (SK.config.images && SK.config.images.autoDiscover === false) return [];
  const out = [];
  for (let i = 1; i <= 8; i++) {
    const found = await SK.firstExisting(`assets/hero/hero-${i}`);
    if (!found) break;
    out.push(found);
  }
  return out;
};

SK.categoryImage = async function (name) {
  const map = SK.config.categoryImages || {};
  const key = SK.slug(name);
  if (map[key]) return map[key];
  if (map[name]) return map[name];
  return SK.firstExisting(`assets/categories/${key}`);
};

SK.editorialImage = async function () {
  const map = SK.config.categoryImages || {};
  return SK.firstExisting('assets/editorial/main') || map.computing || map.audio || null;
};

/* ── Renderers ────────────────────────────────────────────── */
SK.productUrl = function (product) {
  return `product.html?id=${encodeURIComponent(product && product.id != null ? product.id : '')}`;
};

SK.renderProductCard = function (p, opts) {
  if (!p) return '';
  const o = opts || {};
  const images = SK.getProductImages(p);
  const href = SK.productUrl(p);
  const stock = p.stock || 'in_stock';
  const soldOut = stock === 'out_of_stock';
  const low = stock === 'limited';
  const moq = SK.getMoq(p);
  const step = SK.getStep(p);
  const unit = p.unit || 'pc';
  const price = SK.minPrice(p);
  const oldPrice = Number(p.oldPrice);
  const showFrom = !(SK.config.bulk && SK.config.bulk.showFromPrice === false);
  const showMoq = !(SK.config.bulk && SK.config.bulk.showMoqTag === false);
  const addLabel = SK.text('content.product.addToCart', 'Add to cart');
  const rating = Number(p.rating) || 0;
  const reviews = Number(p.reviewCount) || 0;
  const colors = Array.isArray(p.colors) ? p.colors.filter(c => c && c.hex) : [];
  const saved = SK.isWishlisted(p.id);
  const onSale = Number.isFinite(oldPrice) && oldPrice > price;

  const media = images.length
    ? `<img src="${SK.attr(images[0])}" alt="${SK.attr(p.name || 'Product')}" loading="lazy" decoding="async" onerror="this.style.display='none'">`
    : SK.productPlaceholder();

  const swatches = colors.length
    ? `<span class="product-swatches" aria-label="Available colours">${colors.slice(0, 4).map(c =>
        `<span class="swatch" style="--swatch:${SK.attr(c.hex)}" title="${SK.attr(c.name)}"></span>`).join('')}</span>`
    : '';

  const ratingLine = rating
    ? `<p class="product-rating">${SK.renderStars(rating, 12)}<span>${rating.toFixed(1)}${reviews ? ` (${reviews})` : ''}</span></p>`
    : '';

  return `
    <article class="product" data-reveal${o.delay ? ` style="--reveal-delay:${o.delay}ms"` : ''}>
      <div class="product-media">
        <a href="${SK.attr(href)}" aria-label="${SK.attr(p.name || 'Product')}">${media}</a>
        ${p.badge ? `<span class="badge">${SK.esc(p.badge)}</span>` : ''}
        ${onSale ? `<span class="save-tag">−${Math.round((1 - price / oldPrice) * 100)}%</span>` : ''}
        <button class="product-wish${saved ? ' is-active' : ''}" type="button" data-wish="${SK.attr(p.id)}" aria-pressed="${saved ? 'true' : 'false'}" aria-label="${saved ? 'Remove from wishlist' : 'Save to wishlist'}">${SK.ICONS.heart}</button>
        ${soldOut ? `<span class="oos">Out of stock</span>` : ''}
        ${low ? `<span class="stock-tag">Low stock</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-top">
          <h3><a href="${SK.attr(href)}">${SK.esc(p.name || 'Product')}</a></h3>
          <span class="price${onSale ? ' sale' : ''}">
            ${showFrom ? '<span class="visually-hidden">From </span>' : ''}${SK.price(price)}${onSale ? ` <s>${SK.price(oldPrice)}</s>` : ''}
          </span>
        </div>
        <div class="product-sub">
          ${p.category ? `<span class="product-meta">${SK.esc(p.category)}</span>` : '<span></span>'}
          ${swatches}
        </div>
        ${ratingLine}
        ${showMoq && moq > 1 ? `<p class="product-moq">MOQ ${moq} ${SK.esc(unit)}${step > 1 ? ` · step ${step}` : ''}</p>` : ''}
        <button class="quick-add" type="button" data-quick-add="${SK.attr(p.id)}"${soldOut ? ' disabled' : ''} aria-label="${SK.attr(addLabel + ': ' + (p.name || ''))}">
          ${soldOut ? 'Sold out' : SK.esc(addLabel)}<span aria-hidden="true">+</span>
        </button>
      </div>
    </article>`;
};

SK.renderSkeletonCards = function (count) {
  return Array.from({ length: count || 4 }, () => `
    <div class="skeleton-card">
      <div class="sk-img skeleton"></div>
      <div class="sk-body">
        <div class="skeleton skeleton-line" style="width:80%"></div>
        <div class="skeleton skeleton-line" style="width:45%"></div>
        <div class="skeleton skeleton-line" style="width:60%"></div>
      </div>
    </div>`).join('');
};

SK.emptyState = function (title, copy, ctaText, ctaUrl) {
  return `
    <div class="empty-state">
      ${SK.ICONS.image}
      <h2>${SK.esc(title || 'Nothing here yet')}</h2>
      ${copy ? `<p>${SK.esc(copy)}</p>` : ''}
      ${ctaText && ctaUrl ? `<a class="pill pill-dark" href="${SK.attr(ctaUrl)}">${SK.esc(ctaText)}</a>` : ''}
    </div>`;
};

/* ── Shell: utility, header, footer, drawer ───────────────── */
SK.navItems = function () {
  const labels = (SK.config.content && SK.config.content.nav) || {};
  return [
    { key: 'home', label: labels.home || 'Home', href: 'index.html' },
    { key: 'shop', label: labels.shop || 'Shop', href: 'shop.html' },
    { key: 'audio', label: labels.audio || 'Audio', href: 'shop.html?category=audio' },
    { key: 'power', label: labels.power || 'Power', href: 'shop.html?category=power' },
    { key: 'smart-home', label: labels.smartHome || 'Smart Home', href: 'shop.html?category=smart-home' },
    { key: 'deals', label: labels.deals || 'Deals', href: 'shop.html?deals=1' },
    { key: 'about', label: labels.about || 'About', href: 'about.html' }
  ];
};

SK.renderUtilityBar = function () {
  const el = document.getElementById('utilityBar');
  if (!el) return;
  const u = SK.config.utilityBar || {};
  if (!u.enabled) { el.innerHTML = ''; el.hidden = true; return; }
  el.hidden = false;
  el.className = 'utility-bar';

  let links = Array.isArray(u.links)
    ? u.links.filter(l => l && l.label && l.url).map(l =>
        `<a href="${SK.attr(l.url)}">${SK.esc(l.label)}</a>`)
    : [];
  if (!links.length) {
    links = SK.channels().slice(0, 3).map(ch => {
      const meta = SK.CHANNEL_META[ch];
      return `<a class="u-channel" href="${SK.attr(SK.contactUrl(ch, ''))}" target="_blank" rel="noopener">${meta.icon}${SK.esc(meta.label)}</a>`;
    });
  }
  if (!links.length) links = [`<a href="contact.html">${SK.esc(SK.text('content.nav.contact', 'Contact'))}</a>`];

  el.innerHTML = `
    <div class="shell utility-inner">
      <p>${SK.esc(u.message || SK.text('store.tagline', ''))}</p>
      <div class="utility-links">${links.join('')}</div>
    </div>`;
};

SK.renderHeader = function (activePage) {
  const el = document.getElementById('siteHeader');
  if (!el) return;
  const store = SK.config.store || {};
  const nav = SK.navItems().map(item =>
    `<a href="${item.href}"${item.key === activePage ? ' aria-current="page"' : ''}>${SK.esc(item.label)}</a>`
  ).join('');
  const logo = store.logo
    ? `<img src="${SK.attr(store.logo)}" alt="${SK.attr(store.name || 'Store')}">`
    : `<span class="brand-text">${SK.esc(store.name || 'Store')}</span>`;
  const search = SK.config.features && SK.config.features.search !== false
    ? `<form class="search-pill" action="shop.html" method="get" role="search">
         ${SK.ICONS.search}
         <label class="visually-hidden" for="navSearch">Search products</label>
         <input id="navSearch" name="q" type="search" placeholder="Search products" autocomplete="off">
       </form>` : '';
  const wishlist = SK.config.features && SK.config.features.wishlist !== false
    ? `<a class="icon-btn wish-btn" href="wishlist.html" aria-label="Wishlist">${SK.ICONS.heart}<span class="wish-count" data-wish-count>0</span></a>`
    : '';

  el.className = 'site-header';
  el.innerHTML = `
    <div class="shell header-inner">
      <button class="nav-toggle" type="button" data-nav-toggle aria-label="Open menu" aria-expanded="false" aria-controls="siteNav">
        <span></span><span></span><span></span>
      </button>
      <a class="brand" id="navLogoWrap" href="index.html">${logo}</a>
      <nav class="main-nav" id="siteNav" data-nav aria-label="Primary">
        <button class="nav-close" type="button" data-nav-close>Close</button>
        ${nav}
      </nav>
      <div class="header-actions">
        ${search}
        ${wishlist}
        <button class="bag-btn" type="button" data-cart-open aria-label="Open cart">
          ${SK.ICONS.bag}<span class="bag-count" data-cart-count>0</span>
        </button>
      </div>
    </div>`;
  SK._updateCartBadge();
  SK.updateWishlistBadge();
};

SK.renderFooter = function () {
  const el = document.getElementById('siteFooter');
  if (!el) return;
  const store = SK.config.store || {};
  const tagline = (SK.config.footer && SK.config.footer.tagline) || SK.text('content.footer.tagline', '');
  const logo = store.logo;
  const brandMark = logo
    ? `<img src="${SK.attr(logo)}" alt="${SK.attr(store.name || 'Store')}">`
    : `<span class="footer-wordmark">${SK.esc(store.name || 'Store')}</span>`;

  const cats = SK.categories().slice(0, 5).map(c =>
    `<a href="shop.html?category=${encodeURIComponent(c.slug)}">${SK.esc(c.name)}</a>`
  ).join('') || `<a href="shop.html">${SK.esc(SK.text('content.shop.all', 'All products'))}</a>`;

  const channelLinks = SK.channels().map(ch => {
    const meta = SK.CHANNEL_META[ch];
    return `<a href="${SK.attr(SK.contactUrl(ch, ''))}" target="_blank" rel="noopener">${meta.icon}${SK.esc(meta.label)}</a>`;
  }).join('') || `<a href="contact.html">${SK.esc(SK.text('content.nav.contact', 'Contact'))}</a>`;

  const powered = SK.config.footer && SK.config.footer.showPoweredBy
    ? `<span>Powered by StorefrontKit</span>` : '';

  el.className = 'site-footer';
  el.innerHTML = `
    <div class="shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a href="index.html" aria-label="${SK.attr(store.name || 'Store')} home">${brandMark}</a>
          <p>${SK.esc(tagline || SK.text('content.footer.note', ''))}</p>
        </div>
        <div class="footer-col">
          <h4>Shop</h4>
          ${cats}
          <a href="shop.html?deals=1">Deals</a>
        </div>
        <div class="footer-col">
          <h4>Help</h4>
          <a href="track.html">Track order</a>
          <a href="faq.html">FAQ</a>
          <a href="shipping-returns.html">Shipping &amp; returns</a>
          <a href="wishlist.html">Wishlist</a>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <a href="about.html">${SK.esc(SK.text('content.nav.about', 'About'))}</a>
          <a href="contact.html">${SK.esc(SK.text('content.nav.contact', 'Contact'))}</a>
          <a href="privacy.html">Privacy</a>
          <a href="terms.html">Terms</a>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          ${channelLinks}
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} ${SK.esc(store.name || 'Store')}</span>
        <span class="footer-pay">COD · UPI · Cards</span>
        <div class="footer-legal">
          <a href="privacy.html">Privacy</a>
          <a href="terms.html">Terms</a>
        </div>
        ${powered}
      </div>
    </div>`;
};

SK.renderCartDrawer = function () {
  let drawer = document.querySelector('[data-cart]');
  if (!drawer) {
    drawer = document.createElement('aside');
    drawer.className = 'cart-drawer';
    drawer.setAttribute('data-cart', '');
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Shopping cart');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(drawer);

    const overlay = document.createElement('div');
    overlay.className = 'cart-overlay';
    overlay.setAttribute('data-cart-overlay', '');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(overlay, drawer);
  }

  const lines = SK.cartLines();
  const totals = SK.cartTotals();
  const items = lines.map(line => {
    const image = line.image
      ? `<img src="${SK.attr(line.image)}" alt="${SK.attr(line.name)}" loading="lazy" onerror="this.style.display='none'">`
      : SK.productPlaceholder(line.name);
    return `
      <div class="cart-line">
        <a class="cart-line-img" href="product.html?id=${encodeURIComponent(line.item.id)}">${image}</a>
        <div class="cart-line-info">
          <a class="cart-line-name" href="product.html?id=${encodeURIComponent(line.item.id)}">${SK.esc(line.name)}</a>
          <span class="cart-line-meta">${SK.price(line.unit)} / ${SK.esc(line.unitName)}${line.color ? ` · ${SK.esc(line.color)}` : ''}${line.product && SK.getMoq(line.product) > 1 ? ` · MOQ ${SK.getMoq(line.product)}` : ''}</span>
          <div class="cart-line-bottom">
            <div class="qty">
              <button type="button" data-dec="${SK.attr(line.key)}" aria-label="Decrease quantity">−</button>
              <span>${line.qty}</span>
              <button type="button" data-inc="${SK.attr(line.key)}" aria-label="Increase quantity">+</button>
            </div>
            <span class="cart-line-price">${SK.price(line.total)}</span>
          </div>
          <button class="cart-remove" type="button" data-remove="${SK.attr(line.key)}">${SK.esc(SK.text('content.cart.remove', 'Remove'))}</button>
        </div>
      </div>`;
  }).join('');

  drawer.innerHTML = `
    <div class="cart-header">
      <span class="cart-title">${SK.esc(SK.text('content.cart.title', 'Your cart'))} (<span data-cart-count>0</span>)</span>
      <button class="cart-close" type="button" data-cart-close aria-label="Close cart">${SK.ICONS.close}</button>
    </div>
    <div class="cart-body">
      <div class="cart-items">${items}</div>
      <div class="cart-empty${lines.length ? '' : ' is-visible'}">
        <span class="cart-empty-mark">${SK.ICONS.bag}</span>
        <p>${SK.esc(SK.text('content.cart.empty', 'Your cart is empty.'))}</p>
        <a class="pill pill-dark" href="shop.html">${SK.esc(SK.text('content.cart.emptyCta', 'Browse products'))}</a>
      </div>
    </div>
    <div class="cart-footer">
      ${SK.renderFreeShip(totals)}
      <div class="cart-totals">
        <div class="cart-subtotal"><span>${SK.esc(SK.text('content.cart.subtotal', 'Subtotal'))}</span><strong>${SK.price(totals.subtotal)}</strong></div>
        ${totals.discount ? `<div class="cart-subtotal is-discount"><span>${SK.esc(SK.text('content.cart.discount', 'Discount'))}${totals.coupon ? ` · ${SK.esc(totals.coupon.code)}` : ''}</span><strong>−${SK.price(totals.discount)}</strong></div>` : ''}
        <div class="cart-subtotal"><span>${SK.esc(SK.text('content.cart.shipping', 'Shipping'))}</span><strong>${totals.shipping ? SK.price(totals.shipping) : SK.esc(SK.text('content.cart.free', 'Free'))}</strong></div>
        <div class="cart-subtotal cart-grand"><span>${SK.esc(SK.text('content.cart.total', 'Total'))}</span><strong>${SK.price(totals.total)}</strong></div>
      </div>
      <p class="cart-note">${SK.esc(SK.text('content.cart.note', 'Taxes included. Shipping calculated at checkout.'))}</p>
      <a class="cart-checkout" href="checkout.html" data-cart-checkout${lines.length ? '' : ' aria-disabled="true" tabindex="-1"'}>${SK.esc(SK.text('content.cart.checkout', 'Checkout'))}</a>
      <a class="cart-view" href="cart.html">${SK.esc(SK.text('content.cart.title', 'Your bag'))}</a>
    </div>`;
  SK._updateCartBadge();
};

SK.renderFloatingContact = function () {
  document.querySelectorAll('.sk-floating').forEach(el => el.remove());
  if (!(SK.config.features && SK.config.features.floatingContact)) return;
  const c = SK.config.contact || {};
  if (c.floatingButton === false) return;
  const channel = c.floatingChannel || c.primaryChannel || 'whatsapp';
  const url = SK.contactUrl(channel, c.orderMessage || 'Hi!');
  if (!url) return;
  const meta = SK.CHANNEL_META[channel] || { label: 'Contact', icon: SK.ICONS.email };
  const link = document.createElement('a');
  link.className = 'sk-floating';
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  link.title = 'Contact us via ' + meta.label;
  link.setAttribute('aria-label', 'Contact us via ' + meta.label);
  link.innerHTML = `<span>${meta.icon}</span>`;
  document.body.appendChild(link);
};

SK.renderTicker = function (target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  const ticker = SK.config.ticker || {};
  if (!ticker.enabled || !Array.isArray(ticker.items) || !ticker.items.length) {
    el.hidden = true;
    el.innerHTML = '';
    return;
  }
  el.hidden = false;
  el.className = 'ticker';
  el.setAttribute('aria-hidden', 'true');
  const items = ticker.items.filter(Boolean);
  const row = items.concat(items).map(item => `<span>${SK.esc(item)}&nbsp;&nbsp;—&nbsp;&nbsp;</span>`).join('');
  el.innerHTML = `<div class="ticker-track">${row}</div>`;
};

/* ── Hero slider ───────────────────────────────────────────── */
SK.renderHeroSlider = async function (target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;

  const hero = SK.config.hero || {};
  if (hero.enabled === false) { el.hidden = true; el.innerHTML = ''; return; }

  const discovered = await SK.heroImages();
  let slides = Array.isArray(hero.slides) ? hero.slides.filter(Boolean) : [];
  if (!slides.length) {
    slides = [{
      image: hero.backgroundImage || '',
      eyebrow: '',
      headline: hero.headline || '',
      copy: hero.subheadline || '',
      cta1Text: hero.ctaText || 'Shop now',
      cta1Url: hero.ctaUrl || 'shop.html',
      cta2Text: '',
      cta2Url: ''
    }];
  }
  const total = Math.max(slides.length, discovered.length, 1);
  const data = Array.from({ length: total }, (_, i) => {
    const slide = slides[i] || slides[0];
    return { ...slide, image: slide.image || discovered[i] || '' };
  });

  const pad = n => String(n).padStart(2, '0');
  const slideHTML = data.map((s, i) => {
    const media = s.image
      ? `<img class="hero-img" src="${SK.attr(s.image)}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="this.style.display='none'">`
      : '';
    return `
      <article class="hero-slide${s.image ? '' : ' no-photo'}${i === 0 ? ' is-active' : ''}" data-hero-slide aria-roledescription="slide" aria-label="${i + 1} of ${total}"${i === 0 ? '' : ' aria-hidden="true"'}>
        ${media}
        <div class="hero-shade"></div>
        <div class="hero-inner">
          <div class="hero-content">
            ${s.eyebrow ? `<p class="hero-eyebrow">${SK.esc(s.eyebrow)}</p>` : ''}
            ${s.headline ? `<h1>${SK.lineBreaks(s.headline, true)}</h1>` : ''}
            ${s.copy ? `<p class="hero-copy">${SK.esc(s.copy)}</p>` : ''}
            <div class="hero-actions">
              ${s.cta1Text ? `<a class="pill pill-light" href="${SK.attr(s.cta1Url || 'shop.html')}">${SK.esc(s.cta1Text)}</a>` : ''}
              ${s.cta2Text ? `<a class="pill pill-outline" href="${SK.attr(s.cta2Url || '#')}">${SK.esc(s.cta2Text)}</a>` : ''}
            </div>
          </div>
        </div>
      </article>`;
  }).join('');

  const meta = Array.isArray(hero.meta) ? hero.meta.filter(Boolean) : [];
  const metaHTML = meta.map(item => `<span>${SK.esc(item)}</span>`).join('');
  const arrows = hero.showArrows !== false && total > 1
    ? `<div class="hero-arrows">
         <button class="hero-arrow" type="button" data-hero-prev aria-label="Previous slide">${SK.ICONS.arrowLeft}</button>
         <button class="hero-arrow" type="button" data-hero-next aria-label="Next slide">${SK.ICONS.arrow}</button>
       </div>` : '';
  const dots = hero.showDots !== false && total > 1
    ? `<div class="hero-dots">${data.map((_, i) =>
        `<button class="hero-dot${i === 0 ? ' is-active' : ''}" type="button" data-hero-dot="${i}" aria-label="Go to slide ${i + 1}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')}</div>` : '';

  el.hidden = false;
  el.className = 'hero';
  el.innerHTML = `
    <div class="hero-slides">${slideHTML}</div>
    ${arrows}
    ${dots}
    <div class="hero-meta">
      <span><strong data-hero-index>${pad(1)}</strong> / ${pad(total)}</span>
      ${metaHTML}
    </div>`;

  const slideEls = [...el.querySelectorAll('[data-hero-slide]')];
  const dotsEls = [...el.querySelectorAll('[data-hero-dot]')];
  const indexEl = el.querySelector('[data-hero-index]');
  let index = 0;
  let timer = null;
  let paused = false;

  const go = next => {
    index = (next + total) % total;
    slideEls.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
      if (i === index) slide.removeAttribute('aria-hidden');
      else slide.setAttribute('aria-hidden', 'true');
    });
    dotsEls.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (indexEl) indexEl.textContent = pad(index + 1);
  };

  el.querySelectorAll('[data-hero-prev]').forEach(btn => btn.addEventListener('click', () => { go(index - 1); restart(); }));
  el.querySelectorAll('[data-hero-next]').forEach(btn => btn.addEventListener('click', () => { go(index + 1); restart(); }));
  dotsEls.forEach(dot => dot.addEventListener('click', () => { go(Number(dot.dataset.heroDot) || 0); restart(); }));

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (reduce || hero.autoplay === false || total < 2 || paused) return;
    const ms = Math.max(2500, Number(hero.intervalMs) || 5500);
    timer = setInterval(() => go(index + 1), ms);
  };
  const restart = () => start();

  if (hero.pauseOnHover !== false) {
    el.addEventListener('mouseenter', () => { paused = true; stop(); });
    el.addEventListener('mouseleave', () => { paused = false; start(); });
    el.addEventListener('focusin', () => { paused = true; stop(); });
    el.addEventListener('focusout', () => { paused = false; start(); });
  }

  let touchX = null;
  el.addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 42) { go(index + (dx < 0 ? 1 : -1)); restart(); }
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop(); else start();
  });

  start();
};

/* ── Reviews / stars ──────────────────────────────────────── */
SK.renderStars = function (rating, size) {
  const s = size || 13;
  const full = Math.round((Number(rating) || 0) * 2) / 2;
  let out = '';
  for (let i = 1; i <= 5; i++) {
    const on = i <= full;
    out += `<span style="display:inline-flex;width:${s}px;height:${s}px;color:${on ? 'var(--accent)' : 'var(--line)'}">${SK.ICONS.star}</span>`;
  }
  return out;
};

/* ── Reveal / shell bindings ──────────────────────────────── */
SK.observeReveal = function () {
  const items = document.querySelectorAll('[data-reveal]:not(.is-visible)');
  if (!items.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
  items.forEach(el => io.observe(el));
};

SK.openCart = function () {
  document.body.classList.add('cart-open');
  const drawer = document.querySelector('[data-cart]');
  if (drawer) {
    drawer.setAttribute('aria-hidden', 'false');
    const close = drawer.querySelector('[data-cart-close]');
    if (close) close.focus();
  }
};

SK.closeCart = function () {
  document.body.classList.remove('cart-open');
  const drawer = document.querySelector('[data-cart]');
  if (drawer) drawer.setAttribute('aria-hidden', 'true');
};

SK._setNav = function (open) {
  document.body.classList.toggle('nav-open', open);
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (nav) {
    const mobile = window.matchMedia('(max-width: 900px)').matches;
    if (!mobile) {
      nav.removeAttribute('aria-hidden');
      if ('inert' in nav) nav.inert = false;
    } else {
      nav.setAttribute('aria-hidden', open ? 'false' : 'true');
      if ('inert' in nav) nav.inert = !open;
      if (open) {
        const close = nav.querySelector('[data-nav-close]');
        if (close) close.focus();
      } else if (toggle) toggle.focus();
    }
  }
};

SK._syncNavState = function () {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  if (!nav) return;
  const mobile = window.matchMedia('(max-width: 900px)').matches;
  const open = document.body.classList.contains('nav-open');
  if (!mobile) {
    nav.removeAttribute('aria-hidden');
    if ('inert' in nav) nav.inert = false;
  } else {
    nav.setAttribute('aria-hidden', open ? 'false' : 'true');
    if ('inert' in nav) nav.inert = !open;
  }
  if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
};

SK._trapFocus = function (event, container) {
  if (!container || event.key !== 'Tab') return;
  const focusable = [...container.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')]
    .filter(el => el.offsetParent !== null || el === document.activeElement);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
};

SK._bindShell = function () {
  if (SK._shellBound) return;
  SK._shellBound = true;

  document.addEventListener('click', event => {
    const target = event.target;

    if (target.closest('[data-nav-toggle]')) {
      event.preventDefault();
      SK._setNav(!document.body.classList.contains('nav-open'));
      return;
    }
    if (target.closest('[data-nav-close]')) {
      event.preventDefault();
      SK._setNav(false);
      return;
    }
    if (target.closest('[data-nav] a')) {
      SK._setNav(false);
    }
    if (target.closest('[data-cart-open]')) {
      event.preventDefault();
      SK.openCart();
      return;
    }
    if (target.closest('[data-cart-close]') || target.closest('[data-cart-overlay]')) {
      event.preventDefault();
      SK.closeCart();
      return;
    }
    const wish = target.closest('[data-wish]');
    if (wish) {
      event.preventDefault();
      const added = SK.toggleWishlist(wish.dataset.wish);
      SK.toast(added ? 'Saved to wishlist' : 'Removed from wishlist', 'success');
      return;
    }
    const quick = target.closest('[data-quick-add]');
    if (quick) {
      event.preventDefault();
      const product = SK.getProductById(quick.dataset.quickAdd);
      if (product) { SK.addToCart(product, SK.getMoq(product)); SK.openCart(); }
      return;
    }
    const inc = target.closest('[data-inc]');
    if (inc) { event.preventDefault(); SK.changeQty(inc.dataset.inc, 1); return; }
    const dec = target.closest('[data-dec]');
    if (dec) { event.preventDefault(); SK.changeQty(dec.dataset.dec, -1); return; }
    const remove = target.closest('[data-remove]');
    if (remove) { event.preventDefault(); SK.removeFromCart(remove.dataset.remove); return; }

    const checkout = target.closest('[data-cart-checkout]');
    if (checkout && !SK.cartLines().length) {
      event.preventDefault();
      SK.toast('Your cart is empty', 'error');
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (document.body.classList.contains('cart-open')) SK.closeCart();
      if (document.body.classList.contains('nav-open')) SK._setNav(false);
    }
    if (document.body.classList.contains('cart-open')) SK._trapFocus(event, document.querySelector('[data-cart]'));
    else if (document.body.classList.contains('nav-open')) SK._trapFocus(event, document.querySelector('[data-nav]'));
  });

  window.addEventListener('resize', () => {
    if (!window.matchMedia('(max-width: 900px)').matches) {
      document.body.classList.remove('nav-open');
      SK._syncNavState();
    }
  });
};

SK.renderShell = function (activePage) {
  SK.renderUtilityBar();
  SK.renderHeader(activePage || 'home');
  SK.renderFooter();
  SK.renderCartDrawer();
  SK.renderFloatingContact();
  SK._bindShell();
  SK._syncNavState();
  SK.updateWishlistBadge();
  SK.observeReveal();
};

/* ── Legacy helpers kept for compatibility ────────────────── */
SK.stockLabel = function (stock) {
  if (stock === 'out_of_stock') return { label: 'Out of Stock', cls: 'stock-out' };
  if (stock === 'limited') return { label: 'Limited Stock', cls: 'stock-limited' };
  return { label: 'In Stock', cls: 'stock-in' };
};

SK.bindHeroVideo = function (videoEl) {
  if (!videoEl) return;
  const fail = () => { videoEl.style.display = 'none'; };
  videoEl.addEventListener('error', fail);
  videoEl.addEventListener('stalled', fail);
  videoEl.play().catch(fail);
};

SK.injectBaseCSS = function () {
  if (document.querySelector('link[href*="css/store.css"]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'css/store.css';
  document.head.appendChild(link);
};

SK.renderNav = function (activePage) {
  SK.renderHeader(activePage || 'home');
};

SK.init = async function () {
  SK.injectBaseCSS();
  await SK.loadConfig();
  SK._updateCartBadge();
  return SK.config;
};

/* ── FOUC guard ───────────────────────────────────────────── */
SK.reveal = function () {
  document.documentElement.classList.remove('sk-loading');
};
setTimeout(SK.reveal, 2500);
