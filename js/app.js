window.SK = window.SK || {};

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
    priceDecimals: 0,
    gstin: ''
  },
  theme: { default: 'auto', showToggle: true },
  design: { accentColor: '#E4572E', onAccentColor: '#17181A', displayFont: 'Archivo Black', bodyFont: 'Inter' },
  utilityBar: {
    enabled: true,
    message: 'Wholesale pricing · Bulk quantities · Orders on WhatsApp or email',
    links: []
  },
  ticker: { enabled: false, items: [] },
  announcement: { enabled: false, text: '', bgColor: '#E4572E', textColor: '#17181A' },
  hero: { enabled: true, autoplay: false, intervalMs: 6500, pauseOnHover: true, showArrows: true, showDots: true, zoom: false, meta: [], slides: [] },
  home: {
    featuredCount: 8,
    order: ['featured', 'promo', 'categories', 'deals', 'bestsellers', 'brands', 'reviews', 'quoteStrip'],
    sections: { featured: true, promo: true, categories: true, deals: true, bestsellers: true, brands: true, reviews: false, quoteStrip: true },
    promo: {},
    quoteStrip: {}
  },
  nav: { items: [] },
  categories: { items: [] },
  brands: [],
  bulk: { defaultStep: 1, showFromPrice: true, showTierTable: true, showMoqTag: true, quoteButton: true, minOrderValue: 0 },
  commerce: { shippingMode: 'quoted', shippingLabel: 'Shipping: confirmed with your quote', flatShippingFee: 0, gstEnabled: false, gstPercent: 18, gstIncluded: true },
  contact: {
    channels: {},
    primaryChannel: 'email',
    checkoutChannels: ['email'],
    orderMessage: 'Hi! I would like a quote for a wholesale order from Bulk Electronics.',
    floatingButton: true,
    floatingChannel: 'email'
  },
  checkout: {
    orderChannel: 'email',
    buttonLabel: 'Send order request',
    deliveryNote: 'Shipping: confirmed with your quote.',
    thankYouMessage: 'We have your order request and will confirm stock, pricing and delivery with you shortly.',
    showOrderId: true,
    requirePhone: true,
    requireEmail: false,
    requireCompany: true,
    requireGstin: false,
    defaultCountry: 'India',
    fields: { name: true, company: true, gstin: false, phone: true, email: false, address: true, city: true, state: true, pin: true }
  },
  payments: { methods: {}, order: [] },
  congrats: { heading: 'Request received', message: '', imageUrl: '', videoUrl: '', audioUrl: '' },
  features: { search: true, categories: true, cart: true, wishlist: true, coupons: false, relatedProducts: true, productSpecs: true, stockBadge: true, floatingContact: true, recentlyViewed: true },
  api: { imgbbKey: 'YOUR_IMGBB_KEY_HERE', githubToken: 'YOUR_GITHUB_TOKEN_HERE', githubRepo: '', githubBranch: 'main' },
  admin: { password: 'admin123' },
  footer: { tagline: '', note: '', showPoweredBy: false, columns: [] },
  about: {},
  business: {},
  legal: {},
  content: {
    nav: { home: 'Home', shop: 'Shop', about: 'About', contact: 'Contact' },
    home: {},
    empty: { title: 'Products are being added.', text: 'Message us for the current stock list and wholesale prices.', buttonLabel: 'Message us on WhatsApp', buttonUrl: 'contact.html', shopTitle: 'The catalogue is on its way.', shopText: 'No products have been added yet. Message us for the current stock list.' },
    shop: { eyebrow: 'Catalogue', title: 'All products', empty: 'No products have been added yet. Message us for the current stock list.', noMatch: 'No products match these filters.', filters: 'Filters', all: 'All products', loadMore: 'Show more', clear: 'Clear filters', category: 'Category', maxPrice: 'Max price', inStock: 'In stock only', onSale: 'On sale only', sort: 'Sort', result: 'products' },
    product: { description: 'Description', specs: 'Specifications', shipping: 'Shipping', related: 'Related products', recently: 'Recently viewed', addToCart: 'Add to cart', buyNow: 'Send order request', quote: 'Request a quote', moq: 'Minimum order', from: 'From', unit: '/unit', tierTitle: 'Bulk pricing', qty: 'Quantity', total: 'Total', noImage: 'Photo coming soon', inStock: 'In stock', lowStock: 'Low stock', outStock: 'Out of stock', madeToOrder: 'Made to order' },
    cart: { title: 'Your cart', empty: 'Your cart is empty.', emptyCta: 'Browse products', subtotal: 'Subtotal', shipping: 'Shipping', total: 'Total', discount: 'Discount', gst: 'GST (included)', checkout: 'Send order request', note: 'Shipping is confirmed with your quote.', remove: 'Remove', pdf: 'Download cart as PDF', print: 'Print cart', clear: 'Clear cart' },
    checkout: { title: 'Send your order request', intro: 'Add your details and send the order to us. We will confirm stock, tier pricing and delivery directly.', details: 'Your details', place: 'Send order request', back: 'Edit cart', steps: ['Cart', 'Details', 'Done'] },
    about: {},
    contact: {},
    faq: { items: [] },
    shipping: { sections: [] },
    terms: { sections: [] },
    privacy: { sections: [] },
    footer: {},
    congrats: { continue: 'Continue shopping' }
  }
};

SK.config = {};
SK.products = [];
SK._productsLoaded = false;

SK.isPlain = function (value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
};

SK.deepMerge = function (base, override) {
  const out = Array.isArray(base) ? base.slice() : { ...base };
  if (!SK.isPlain(override)) return out;
  Object.keys(override).forEach(key => {
    const value = override[key];
    if (value === undefined) return;
    if (SK.isPlain(value) && SK.isPlain(out[key])) out[key] = SK.deepMerge(out[key], value);
    else out[key] = value;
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
  try { return new URLSearchParams(location.search).get(name) || ''; } catch (e) { return ''; }
};

SK.loadConfig = async function () {
  let raw = {};
  try {
    if (SK.param('preview') === '1') {
      const draft = JSON.parse(localStorage.getItem('sk_setup_preview') || 'null');
      if (draft && typeof draft === 'object') raw = draft;
    }
    if (!raw || !Object.keys(raw).length) {
      const response = await fetch('./config.json?' + Date.now(), { cache: 'no-store' });
      if (response.ok) raw = await response.json();
    }
  } catch (e) {}
  SK.rawConfig = raw;
  SK.config = SK.deepMerge(SK.DEFAULTS, raw);
  SK.applyDesign();
  SK.applyThemeFromConfig();
  return SK.config;
};

SK.applyDesign = function () {
  const design = SK.config.design || {};
  const root = document.documentElement;
  const accent = design.accentColor || '#E4572E';
  const onAccent = design.onAccentColor || '#17181A';
  const display = design.displayFont || 'Archivo Black';
  const body = design.bodyFont || 'Inter';
  const vars = {
    '--accent': accent,
    '--on-accent': onAccent,
    '--display': `'${display}', 'Arial Black', Impact, sans-serif`,
    '--sans': `'${body}', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
    '--radius': '16px',
    '--radius-sm': '12px',
    '--radius-md': '16px',
    '--radius-pill': '999px',
    '--skx-text': 'var(--ink)',
    '--skx-mute': 'var(--muted)',
    '--skx-line': 'var(--line)',
    '--skx-card': 'var(--card)',
    '--skx-accent': accent,
    '--skx-danger': '#B3261E',
    '--skx-radius': '12px'
  };
  Object.keys(vars).forEach(key => root.style.setProperty(key, vars[key]));
  SK._ensureFonts(display, body);

  const announcement = SK.config.announcement || {};
  const bar = document.getElementById('announcementBar');
  if (bar) {
    bar.hidden = !announcement.enabled;
    if (announcement.enabled) {
      bar.style.background = announcement.bgColor || accent;
      bar.style.color = announcement.textColor || onAccent;
      bar.textContent = announcement.text || '';
    }
  }

  document.querySelectorAll('[data-store-name]').forEach(el => {
    el.textContent = SK.config.store?.name || 'Bulk Electronics';
  });
  SK._applyLogo();

  const favicon = SK.config.store?.favicon;
  if (favicon) {
    let link = document.querySelector("link[rel='icon']");
    if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
    link.href = favicon;
  }
  SK.updateThemeMeta();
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
  link.href = 'https://fonts.googleapis.com/css2?' + families.map(family => {
    const name = encodeURIComponent(family).replace(/%20/g, '+');
    if (family === 'Inter') return `family=${name}:wght@300;400;500;600;700;800`;
    return `family=${name}`;
  }).join('&') + '&display=swap';
};

SK._storedTheme = function () {
  try {
    const value = localStorage.getItem('theme');
    return value === 'dark' || value === 'light' || value === 'auto' ? value : '';
  } catch (e) { return ''; }
};

SK.systemTheme = function () {
  try { return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch (e) { return 'light'; }
};

SK.currentTheme = function () {
  const stored = SK._storedTheme();
  if (stored === 'dark' || stored === 'light') return stored;
  if (stored === 'auto') return SK.systemTheme();
  const configured = SK.config.theme?.default || 'auto';
  if (configured === 'dark' || configured === 'light') return configured;
  return SK.systemTheme();
};

SK.applyTheme = function (theme) {
  const resolved = theme === 'dark' || theme === 'light' ? theme : SK.currentTheme();
  document.documentElement.setAttribute('data-theme', resolved);
  document.querySelectorAll('[data-theme-toggle]').forEach(button => {
    button.setAttribute('aria-label', resolved === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    button.setAttribute('aria-pressed', resolved === 'dark' ? 'true' : 'false');
    button.innerHTML = resolved === 'dark' ? SK.ICONS.sun : SK.ICONS.moon;
  });
  SK._applyLogo();
  SK.updateThemeMeta();
};

SK.applyThemeFromConfig = function () {
  SK.applyTheme(SK.currentTheme());
  SK._bindThemeListener();
};

SK.updateThemeMeta = function () {
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = SK.currentTheme() === 'dark' ? '#17181A' : '#F1EEE7';
};

SK.setTheme = function (value) {
  try { localStorage.setItem('theme', value); } catch (e) {}
  SK.applyTheme(value === 'auto' ? SK.systemTheme() : value);
};

SK.toggleTheme = function () {
  SK.setTheme(SK.currentTheme() === 'dark' ? 'light' : 'dark');
};

SK._bindThemeListener = function () {
  if (SK._themeBound) return;
  SK._themeBound = true;
  try {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (!SK._storedTheme() || SK._storedTheme() === 'auto') SK.applyTheme(SK.currentTheme());
    };
    if (media.addEventListener) media.addEventListener('change', onChange);
    else if (media.addListener) media.addListener(onChange);
  } catch (e) {}
};

SK._applyLogo = function () {
  const store = SK.config.store || {};
  const dark = SK.currentTheme() === 'dark';
  const src = dark ? (store.logoReversed || store.logo) : (store.logo || store.logoReversed);
  document.querySelectorAll('[data-brand-logo]').forEach(el => {
    if (!src) {
      el.outerHTML = `<span class="brand-text" data-brand-logo>${SK.esc(store.name || 'Store')}</span>`;
      return;
    }
    if (el.tagName === 'IMG') el.src = src;
    else el.innerHTML = `<img src="${SK.attr(src)}" alt="${SK.attr(store.name || 'Store')}">`;
  });
};

SK.loadProducts = async function () {
  let items = null;
  try {
    const response = await fetch('./products.json?' + Date.now(), { cache: 'no-store' });
    if (response.ok) items = await response.json();
    else items = await SK._loadProductsFromGitHub();
  } catch (e) {}
  SK.products = Array.isArray(items)
    ? items.filter(product => product && product.id != null && product.active !== false && product.visible !== false)
    : [];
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
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/products.json?ref=${encodeURIComponent(branch)}`, { headers });
    if (!response.ok) return null;
    const data = await response.json();
    return JSON.parse(atob(String(data.content || '').replace(/\n/g, '')));
  } catch (e) { return null; }
};

SK.getProductById = function (id) {
  return SK.products.find(product => String(product.id) === String(id)) || null;
};
SK._productById = SK.getProductById;

SK.getProductImages = function (product) {
  if (!product) return [];
  const list = Array.isArray(product.images) ? product.images : (product.image ? [product.image] : []);
  return list.filter(src => typeof src === 'string' && src.trim());
};

SK.categoryIcon = function (category) {
  const name = String(category || '').toLowerCase();
  if (/audio|ear|speaker|head|sound/.test(name)) {
    return '<path d="M4 14a8 8 0 0 1 16 0"/><rect x="2.5" y="13" width="5" height="8" rx="2.2"/><rect x="16.5" y="13" width="5" height="8" rx="2.2"/>';
  }
  if (/power|battery|energy/.test(name)) {
    return '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10v4"/><path d="m10 9 4 3-4 3"/>';
  }
  if (/charg|cable|adapter|plug/.test(name)) {
    return '<path d="M9 3v5M15 3v5"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v4"/>';
  }
  if (/light|lamp|led/.test(name)) {
    return '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M8.5 14a6 6 0 1 1 7 0c-.8.7-1.1 1.3-1.1 2.5H9.6c0-1.2-.3-1.8-1.1-2.5z"/>';
  }
  if (/watch|wear|band/.test(name)) {
    return '<rect x="7" y="7" width="10" height="10" rx="3"/><path d="M9 7V3h6v4M9 17v4h6v-4"/>';
  }
  if (/computer|laptop|monitor|desk|keyboard|mouse/.test(name)) {
    return '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>';
  }
  if (/phone|mobile|tablet/.test(name)) {
    return '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>';
  }
  return '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>';
};

SK.productPlaceholder = function (category) {
  const label = category || SK.text('content.product.noImage', 'Photo coming soon');
  return `<div class="product-placeholder" role="img" aria-label="${SK.attr(label)}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true">${SK.categoryIcon(category)}</svg>
    <span>${SK.esc(label)}</span>
  </div>`;
};

SK.categories = function () {
  const map = new Map();
  SK.products.forEach(product => {
    const name = String(product.category || '').trim();
    if (!name) return;
    const key = name.toLowerCase();
    const entry = map.get(key) || { name, slug: SK.slug(name), count: 0, image: '' };
    entry.count++;
    map.set(key, entry);
  });
  const configured = Array.isArray(SK.config.categories?.items) ? SK.config.categories.items : [];
  configured.forEach((item, index) => {
    if (!item || !item.name) return;
    const key = String(item.name).toLowerCase();
    let entry = map.get(key);
    if (!entry) {
      entry = { name: item.name, slug: SK.slug(item.name), count: 0, image: '' };
      map.set(key, entry);
    }
    entry.image = item.image || entry.image;
    entry.order = Number.isFinite(Number(item.order)) ? Number(item.order) : index;
    entry.show = item.show !== false;
  });
  return [...map.values()]
    .filter(entry => entry.show !== false && entry.count > 0)
    .sort((a, b) => {
      const ao = Number.isFinite(a.order) ? a.order : 9999;
      const bo = Number.isFinite(b.order) ? b.order : 9999;
      return ao - bo || a.name.localeCompare(b.name);
    });
};

SK.price = function (amount) {
  const store = SK.config.store || {};
  const symbol = store.currencySymbol || '₹';
  const value = Number(amount);
  const decimals = Number.isFinite(Number(store.priceDecimals)) ? Math.max(0, Number(store.priceDecimals)) : 0;
  if (!Number.isFinite(value)) return symbol + '0';
  return symbol + value.toLocaleString(store.locale || 'en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
};

SK.rawMoney = function (amount) {
  const value = Number(amount) || 0;
  return 'Rs. ' + value.toLocaleString('en-IN', { maximumFractionDigits: 0 });
};

SK.tiers = function (product) {
  if (!product) return [];
  const source = Array.isArray(product.tiers) ? product.tiers : (Array.isArray(product.priceTiers) ? product.priceTiers : []);
  return source
    .map(tier => ({ min: Math.max(1, parseInt(tier.min, 10) || 1), price: Number(tier.price) }))
    .filter(tier => Number.isFinite(tier.price) && tier.price >= 0)
    .sort((a, b) => a.min - b.min);
};

SK.minPrice = function (product) {
  if (!product) return 0;
  const tiers = SK.tiers(product);
  if (tiers.length) return tiers[0].price;
  const price = Number(product.price);
  return Number.isFinite(price) ? price : 0;
};

SK.unitPrice = function (product, qty) {
  if (!product) return 0;
  const tiers = SK.tiers(product);
  const price = Number(product.price);
  const base = Number.isFinite(price) ? price : 0;
  if (!tiers.length) return base;
  const quantity = Math.max(1, Number(qty) || 1);
  let unit = tiers[0].price;
  tiers.forEach(tier => { if (quantity >= tier.min) unit = tier.price; });
  return unit;
};

SK.getMoq = function (product) {
  const tiers = SK.tiers(product);
  const raw = parseInt(product && product.moq, 10);
  if (Number.isFinite(raw) && raw > 0) return raw;
  return tiers.length ? tiers[0].min : 1;
};

SK.getStep = function (product) {
  const raw = parseInt(product && product.step, 10);
  if (Number.isFinite(raw) && raw > 0) return raw;
  const fallback = parseInt(SK.config.bulk && SK.config.bulk.defaultStep, 10);
  return Number.isFinite(fallback) && fallback > 0 ? fallback : 1;
};

SK.snapQty = function (product, qty) {
  const moq = SK.getMoq(product);
  const step = SK.getStep(product);
  let quantity = parseInt(qty, 10);
  if (!Number.isFinite(quantity) || quantity < moq) quantity = moq;
  else quantity = moq + Math.ceil((quantity - moq) / step) * step;
  return quantity;
};

SK.lineTotal = function (product, qty) {
  return SK.unitPrice(product, qty) * Math.max(0, Number(qty) || 0);
};

SK.quoteRef = function () {
  const now = new Date();
  const pad = value => String(value).padStart(2, '0');
  const date = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const random = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
  return `BE-${date}-${random}`;
};

SK.CART_KEY = 'sk_cart';
SK.lineKey = function (item) {
  if (!item) return '';
  return String(item.key || (item.id + (item.color ? '::' + item.color : '')));
};

SK.getCart = function () {
  try {
    const raw = JSON.parse(localStorage.getItem(SK.CART_KEY) || '[]');
    return Array.isArray(raw)
      ? raw.filter(item => item && item.id != null).map(item => ({ ...item, key: SK.lineKey(item) }))
      : [];
  } catch (e) { return []; }
};

SK.saveCart = function (cart) {
  try { localStorage.setItem(SK.CART_KEY, JSON.stringify(cart)); } catch (e) {}
  SK._updateCartBadge();
  SK.renderCartDrawer();
  document.dispatchEvent(new CustomEvent('sk:cart'));
};

SK.addToCart = function (product, qty, color) {
  if (!product) return;
  const amount = SK.snapQty(product, qty == null ? SK.getMoq(product) : qty);
  const colors = Array.isArray(product.colors) ? product.colors.filter(item => item && item.name) : [];
  const chosen = color || (colors[0] && colors[0].name) || '';
  const key = String(product.id) + (chosen ? '::' + chosen : '');
  const cart = SK.getCart();
  const existing = cart.find(item => item.key === key);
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
  SK.saveCart(SK.getCart().filter(item => item.key !== String(key) && String(item.id) !== String(key)));
};

SK.changeQty = function (key, direction) {
  const cart = SK.getCart();
  const item = cart.find(line => line.key === String(key) || String(line.id) === String(key));
  if (!item) return;
  const product = SK.getProductById(item.id);
  const step = product ? SK.getStep(product) : 1;
  const moq = product ? SK.getMoq(product) : 1;
  const next = Number(item.qty || 0) + (direction > 0 ? step : -step);
  item.qty = Math.max(moq, next);
  SK.saveCart(cart);
};

SK.setQty = function (key, qty) {
  const cart = SK.getCart();
  const item = cart.find(line => line.key === String(key) || String(line.id) === String(key));
  if (!item) return;
  const product = SK.getProductById(item.id);
  item.qty = product ? SK.snapQty(product, qty) : Math.max(1, parseInt(qty, 10) || 1);
  SK.saveCart(cart);
};

SK.clearCart = function () {
  try { localStorage.removeItem(SK.CART_KEY); } catch (e) {}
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
      item,
      product,
      qty,
      unit,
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
  const ids = new Set(SK.products.map(product => String(product.id)));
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

SK.WISH_KEY = 'sk_wishlist';
SK.getWishlist = function () {
  try {
    const raw = JSON.parse(localStorage.getItem(SK.WISH_KEY) || '[]');
    return Array.isArray(raw) ? raw.map(String) : [];
  } catch (e) { return []; }
};
SK.isWishlisted = function (id) { return SK.getWishlist().includes(String(id)); };
SK.toggleWishlist = function (id) {
  const key = String(id);
  const list = SK.getWishlist();
  const exists = list.includes(key);
  const next = exists ? list.filter(item => item !== key) : [key, ...list];
  try { localStorage.setItem(SK.WISH_KEY, JSON.stringify(next)); } catch (e) {}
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
  document.querySelectorAll('[data-wish]').forEach(button => {
    const on = SK.isWishlisted(button.dataset.wish);
    button.classList.toggle('is-active', on);
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
    button.setAttribute('aria-label', on ? 'Remove from wishlist' : 'Save to wishlist');
  });
};

SK.COUPON_KEY = 'sk_coupon';
SK.getCouponCode = function () {
  try { return String(localStorage.getItem(SK.COUPON_KEY) || '').toUpperCase(); } catch (e) { return ''; }
};
SK.couponInfo = function () {
  const code = SK.getCouponCode();
  if (!code) return null;
  const list = SK.config.coupons || {};
  const coupon = list[code];
  if (!coupon) return null;
  return { code, type: coupon.type, value: Number(coupon.value) || 0, label: coupon.label || code, min: Number(coupon.min) || 0 };
};
SK.applyCoupon = function (code) {
  const normalized = String(code || '').trim().toUpperCase();
  const list = SK.config.coupons || {};
  if (!normalized || !list[normalized]) return { ok: false, message: 'That code is not valid.' };
  const coupon = list[normalized];
  const min = Number(coupon.min) || 0;
  const subtotal = SK.cartTotal();
  if (min && subtotal < min) return { ok: false, message: 'Add ' + SK.price(min - subtotal) + ' more to use this code.' };
  try { localStorage.setItem(SK.COUPON_KEY, normalized); } catch (e) {}
  document.dispatchEvent(new CustomEvent('sk:coupon'));
  return { ok: true, code: normalized, label: coupon.label || normalized, message: 'Promo applied.' };
};
SK.clearCoupon = function () {
  try { localStorage.removeItem(SK.COUPON_KEY); } catch (e) {}
  document.dispatchEvent(new CustomEvent('sk:coupon'));
};

SK.cartTotals = function () {
  const subtotal = SK.cartTotal();
  const commerce = SK.config.commerce || {};
  const info = SK.config.features?.coupons ? SK.couponInfo() : null;
  let discount = 0;
  let couponFreeShip = false;
  if (info && (!info.min || subtotal >= info.min)) {
    if (info.type === 'percent') discount = Math.round(subtotal * info.value / 100);
    else if (info.type === 'fixed') discount = Math.min(subtotal, info.value);
    else if (info.type === 'shipping') couponFreeShip = true;
  }
  const afterDiscount = Math.max(0, subtotal - discount);
  let shipping = 0;
  if (subtotal > 0) {
    if (commerce.shippingMode === 'flat') shipping = Math.max(0, Number(commerce.flatShippingFee) || 0);
    else if (commerce.shippingMode === 'none') shipping = 0;
    else shipping = 0;
    if (couponFreeShip) shipping = 0;
  }
  let gst = 0;
  if (commerce.gstEnabled) {
    SK.cartLines().forEach(line => {
      const rate = Number(line.product?.gstPercent);
      const effective = Number.isFinite(rate) ? rate : Number(commerce.gstPercent) || 0;
      if (commerce.gstIncluded) gst += line.total * effective / (100 + effective);
      else gst += line.total * effective / 100;
    });
  }
  const taxExtra = commerce.gstEnabled && commerce.gstIncluded === false ? gst : 0;
  return {
    subtotal,
    discount,
    shipping,
    gst: Math.round(gst),
    total: afterDiscount + shipping + taxExtra,
    coupon: info,
    shippingMode: commerce.shippingMode || 'quoted',
    shippingLabel: commerce.shippingLabel || 'Shipping: confirmed with your quote',
    flatShippingFee: Number(commerce.flatShippingFee) || 0,
    gstEnabled: !!commerce.gstEnabled,
    gstIncluded: commerce.gstIncluded !== false
  };
};

SK.shippingText = function (totals) {
  const t = totals || SK.cartTotals();
  if (t.shippingMode === 'none') return 'Included';
  if (t.shippingMode === 'flat') return t.shipping ? SK.price(t.shipping) : 'Included';
  return t.shippingLabel;
};

SK.renderFreeShip = function (totals) {
  const t = totals || SK.cartTotals();
  return `<p class="cart-note shipping-note">${SK.esc(SK.shippingText(t))}</p>`;
};

SK.getSavedOrders = function () {
  try {
    const raw = JSON.parse(localStorage.getItem('sk_pending_orders') || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch (e) { return []; }
};
SK.getOrderById = function (id) {
  if (!id) return null;
  return SK.getSavedOrders().find(order => String(order.id) === String(id)) || null;
};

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
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16M7 12h10M10 19h4"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>'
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
    case 'email': return `mailto:${value}?subject=${encodeURIComponent('Bulk order enquiry')}&body=${enc}`;
    case 'phone': return `tel:${value}`;
    case 'twitter': return `https://twitter.com/${value.replace('@', '')}`;
    default: return value.startsWith('http') ? value : null;
  }
};

SK.channels = function () {
  const channels = (SK.config.contact && SK.config.contact.channels) || {};
  return Object.keys(SK.CHANNEL_META).filter(key => String(channels[key] || '').trim());
};

SK.orderUrl = function (message) {
  const contact = SK.config.contact || {};
  const checkout = SK.config.checkout || {};
  const channels = contact.channels || {};
  const preferred = [checkout.orderChannel, contact.primaryChannel, ...(contact.checkoutChannels || [])]
    .filter(Boolean)
    .find(channel => String(channels[channel] || '').trim());
  if (preferred) return SK.contactUrl(preferred, message);
  const fallback = SK.channels()[0];
  return fallback ? SK.contactUrl(fallback, message) : null;
};

SK.primaryContactUrl = function (message) {
  const contact = SK.config.contact || {};
  const preferred = contact.primaryChannel || 'email';
  return SK.contactUrl(preferred, message || contact.orderMessage || 'Hi!') ||
    (SK.channels()[0] ? SK.contactUrl(SK.channels()[0], message || contact.orderMessage || 'Hi!') : null);
};

SK.buildOrderMessage = function (method, ref) {
  const base = (SK.config.contact && SK.config.contact.orderMessage) || 'Hi! I would like a quote for a wholesale order.';
  const lines = SK.cartLines().map(line =>
    `• ${line.name}${line.color ? ' (' + line.color + ')' : ''} ×${line.qty} — ${SK.price(line.unit)} each = ${SK.price(line.total)}`
  ).join('\n');
  const totals = SK.cartTotals();
  const summary = [`Subtotal: ${SK.price(totals.subtotal)}`];
  if (totals.discount) summary.push(`Discount (${totals.coupon ? totals.coupon.code : 'promo'}): −${SK.price(totals.discount)}`);
  summary.push(`Shipping: ${SK.shippingText(totals)}`);
  if (totals.gstEnabled) summary.push(`${totals.gstIncluded ? 'GST (included)' : 'GST'}: ${SK.price(totals.gst)}`);
  summary.push(`Total: ${SK.price(totals.total)}`);
  return `${base}\n\n*Quote request ${ref || SK.quoteRef()}*\n${lines}\n\n${summary.join('\n')}${method ? `\nChannel: ${method}` : ''}`;
};

SK._getOrderId = function () {
  if (!sessionStorage.getItem('sk_oid')) {
    const day = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    sessionStorage.setItem('sk_oid', 'ORD' + day + Math.random().toString(36).slice(2, 6).toUpperCase());
  }
  return sessionStorage.getItem('sk_oid');
};

SK.resetOrderId = function () {
  try { sessionStorage.removeItem('sk_oid'); } catch (e) {}
};

SK.addRecentlyViewed = function (id) {
  try {
    let recent = JSON.parse(localStorage.getItem('sk_rv') || '[]');
    recent = [id, ...recent.filter(item => String(item) !== String(id))].slice(0, 8);
    localStorage.setItem('sk_rv', JSON.stringify(recent));
  } catch (e) {}
};

SK.getRecentlyViewed = function () {
  try { return JSON.parse(localStorage.getItem('sk_rv') || '[]'); } catch (e) { return []; }
};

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
  toast.style.background = type === 'error' ? '#B3261E' : '#17181A';
  toast.style.color = '#F1EEE7';
  toast.classList.add('is-visible');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
};

SK._imgCache = new Map();
SK._probeImage = function (src) {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;
  });
};
SK.firstExisting = async function (basePath) {
  if (!basePath) return null;
  if (/^https?:\/\//i.test(basePath) || /^\/\//.test(basePath)) return basePath;
  if (SK._imgCache.has(basePath)) return SK._imgCache.get(basePath);
  const hasExtension = /\.(jpe?g|png|webp|avif|gif|svg)$/i.test(basePath);
  const found = hasExtension && await SK._probeImage(basePath) ? basePath : null;
  SK._imgCache.set(basePath, found);
  return found;
};
SK.heroImages = async function () { return []; };
SK.categoryImage = async function (name) {
  const items = Array.isArray(SK.config.categories?.items) ? SK.config.categories.items : [];
  const match = items.find(item => SK.slug(item.name) === SK.slug(name));
  return match && match.image ? match.image : null;
};
SK.editorialImage = async function () { return SK.config.home?.promo?.image || null; };

SK.productUrl = function (product) {
  return `product.html?id=${encodeURIComponent(product && product.id != null ? product.id : '')}`;
};

SK.priceNote = function (product) {
  const tiers = SK.tiers(product);
  const moq = SK.getMoq(product);
  if (!tiers.length) return `${SK.price(SK.minPrice(product))} / ${SK.esc(product.unit || 'unit')}`;
  return `From ${SK.price(tiers[0].price)} / ${SK.esc(product.unit || 'unit')} at ${tiers[0].min}+`;
};

SK.renderProductCard = function (product, opts) {
  if (!product) return '';
  const options = opts || {};
  const images = SK.getProductImages(product);
  const href = SK.productUrl(product);
  const stock = product.stock || 'in_stock';
  const soldOut = stock === 'out_of_stock';
  const low = stock === 'low_stock' || stock === 'limited';
  const moq = SK.getMoq(product);
  const step = SK.getStep(product);
  const unit = product.unit || 'pc';
  const price = SK.minPrice(product);
  const oldPrice = Number(product.mrp || product.oldPrice);
  const showFrom = !(SK.config.bulk && SK.config.bulk.showFromPrice === false);
  const showMoq = !(SK.config.bulk && SK.config.bulk.showMoqTag === false);
  const addLabel = SK.text('content.product.addToCart', 'Add to cart');
  const saved = SK.isWishlisted(product.id);
  const onSale = Number.isFinite(oldPrice) && oldPrice > price;
  const media = images.length
    ? `<img src="${SK.attr(images[0])}" alt="${SK.attr(product.name || 'Product')}" loading="lazy" decoding="async">`
    : SK.productPlaceholder(product.category);
  const tiers = SK.tiers(product);
  const priceLine = showFrom && tiers.length > 1
    ? `${SK.price(price)}<span class="price-from">From</span>`
    : SK.price(price);
  return `
    <article class="product" data-reveal${options.delay ? ` style="--reveal-delay:${options.delay}ms"` : ''}>
      <div class="product-media">
        <a href="${SK.attr(href)}" aria-label="${SK.attr(product.name || 'Product')}">${media}</a>
        ${product.badge ? `<span class="badge">${SK.esc(product.badge)}</span>` : ''}
        ${onSale ? `<span class="save-tag">−${Math.round((1 - price / oldPrice) * 100)}%</span>` : ''}
        <button class="product-wish${saved ? ' is-active' : ''}" type="button" data-wish="${SK.attr(product.id)}" aria-pressed="${saved ? 'true' : 'false'}" aria-label="${saved ? 'Remove from wishlist' : 'Save to wishlist'}">${SK.ICONS.heart}</button>
        ${soldOut ? `<span class="oos">Out of stock</span>` : ''}
        ${low ? `<span class="stock-tag">Low stock</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-top">
          <h3><a href="${SK.attr(href)}">${SK.esc(product.name || 'Product')}</a></h3>
          <span class="price${onSale ? ' sale' : ''}">${priceLine}${onSale ? ` <s>${SK.price(oldPrice)}</s>` : ''}</span>
        </div>
        <div class="product-sub">
          ${product.category ? `<span class="product-meta">${SK.esc(product.category)}</span>` : '<span></span>'}
          ${product.brand ? `<span class="product-brand">${SK.esc(product.brand)}</span>` : ''}
        </div>
        ${showMoq && moq > 1 ? `<p class="product-moq">MOQ ${moq} ${SK.esc(unit)}${step > 1 ? ` · step ${step}` : ''}</p>` : ''}
        <button class="quick-add" type="button" data-quick-add="${SK.attr(product.id)}"${soldOut ? ' disabled' : ''} aria-label="${SK.attr(addLabel + ': ' + (product.name || ''))}">
          ${soldOut ? 'Out of stock' : SK.esc(addLabel)}<span aria-hidden="true">+</span>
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

SK.navHref = function (item) {
  if (!item) return '#';
  if (item.type === 'category') {
    const target = item.target || item.label || '';
    return 'shop.html?category=' + encodeURIComponent(SK.slug(target));
  }
  const target = String(item.target || item.url || '');
  if (!target) return item.type === 'page' ? 'index.html' : '#';
  if (/^(https?:|mailto:|tel:|#)/.test(target)) return target;
  return target.includes('.') ? target : target + '.html';
};

SK.navItems = function (activePage) {
  const current = activePage || 'home';
  const items = Array.isArray(SK.config.nav?.items) ? SK.config.nav.items : [];
  return items
    .filter(item => item && item.showInHeader !== false)
    .map(item => {
      const children = Array.isArray(item.children) ? item.children.filter(child => child && child.label) : [];
      const categoryChildren = item.type === 'category'
        ? SK.categories().map(category => ({ label: category.name, target: 'shop.html?category=' + encodeURIComponent(category.slug) }))
        : [];
      const allChildren = children.length ? children : categoryChildren;
      if (item.type === 'category' && !allChildren.length) return null;
      return {
        ...item,
        href: SK.navHref(item),
        children: allChildren,
        external: /^https?:/.test(SK.navHref(item)),
        active: SK.navHref(item).includes(current + '.html') || (current === 'home' && SK.navHref(item) === 'index.html')
      };
    })
    .filter(Boolean);
};

SK.renderUtilityBar = function () {
  const el = document.getElementById('utilityBar');
  if (!el) return;
  const utility = SK.config.utilityBar || {};
  if (!utility.enabled) { el.innerHTML = ''; el.hidden = true; return; }
  el.hidden = false;
  el.className = 'utility-bar dark-zone';
  const links = Array.isArray(utility.links)
    ? utility.links.filter(link => link && link.label && link.url).map(link =>
        `<a href="${SK.attr(link.url)}">${SK.esc(link.label)}</a>`)
    : [];
  if (!links.length) {
    links.push(`<a href="contact.html">${SK.esc(SK.text('content.nav.contact', 'Contact'))}</a>`);
  }
  el.innerHTML = `
    <div class="shell utility-inner">
      <p>${SK.esc(utility.message || SK.text('store.tagline', ''))}</p>
      <div class="utility-links">${links.join('')}</div>
    </div>`;
};

SK.renderHeader = function (activePage) {
  const el = document.getElementById('siteHeader');
  if (!el) return;
  const store = SK.config.store || {};
  const nav = SK.navItems(activePage).map(item => {
    const childHtml = item.children.length
      ? `<div class="nav-sub">${item.children.map(child => {
          const href = child.target && child.target.includes('.') ? child.target : SK.navHref(child);
          return `<a href="${SK.attr(href)}"${child.openInNewTab ? ' target="_blank" rel="noopener"' : ''}>${SK.esc(child.label)}</a>`;
        }).join('')}</div>`
      : '';
    if (item.children.length) {
      return `<div class="nav-item has-children">
        <button class="nav-parent" type="button" aria-expanded="false">${SK.esc(item.label)}<span aria-hidden="true"></span></button>
        ${childHtml}
      </div>`;
    }
    const target = item.external || item.openInNewTab ? ' target="_blank" rel="noopener"' : '';
    return `<a class="nav-item${item.active ? ' is-active' : ''}" href="${SK.attr(item.href)}"${target}${item.active ? ' aria-current="page"' : ''}>${SK.esc(item.label)}</a>`;
  }).join('');
  const search = SK.config.features && SK.config.features.search !== false
    ? `<form class="search-pill" action="shop.html" method="get" role="search">
         ${SK.ICONS.search}
         <label class="visually-hidden" for="navSearch">Search products</label>
         <input id="navSearch" name="q" type="search" placeholder="Search products" autocomplete="off">
       </form>` : '';
  const wishlist = SK.config.features && SK.config.features.wishlist !== false
    ? `<a class="icon-btn wish-btn" href="wishlist.html" aria-label="Wishlist">${SK.ICONS.heart}<span class="wish-count" data-wish-count>0</span></a>` : '';
  const themeToggle = SK.config.theme?.showToggle !== false
    ? `<button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Toggle theme">${SK.ICONS.moon}</button>` : '';
  el.className = 'site-header';
  el.innerHTML = `
    <div class="shell header-inner">
      <button class="nav-toggle" type="button" data-nav-toggle aria-label="Open menu" aria-expanded="false" aria-controls="siteNav">
        <span></span><span></span><span></span>
      </button>
      <a class="brand" href="index.html" data-brand-logo aria-label="${SK.attr(store.name || 'Store')} home">
        ${store.logo ? `<img src="${SK.attr(store.logo)}" alt="${SK.attr(store.name || 'Store')}">` : `<span class="brand-text">${SK.esc(store.name || 'Store')}</span>`}
      </a>
      <nav class="main-nav" id="siteNav" data-nav aria-label="Primary">
        <div class="nav-head">
          <span>${SK.esc(store.name || 'Menu')}</span>
          <button class="nav-close" type="button" data-nav-close aria-label="Close menu">${SK.ICONS.close}</button>
        </div>
        ${nav}
        <div class="nav-mobile-extra">
          <a href="wishlist.html">Wishlist</a>
          <a href="track.html">Track order</a>
          <a href="contact.html">${SK.esc(SK.text('content.nav.contact', 'Contact'))}</a>
        </div>
      </nav>
      <div class="header-actions">
        ${search}
        ${wishlist}
        ${themeToggle}
        <button class="bag-btn" type="button" data-cart-open aria-label="Open cart">
          ${SK.ICONS.bag}<span class="bag-count" data-cart-count>0</span>
        </button>
      </div>
    </div>`;
  SK.applyTheme(SK.currentTheme());
  SK._updateCartBadge();
  SK.updateWishlistBadge();
};

SK.renderFooter = function () {
  const el = document.getElementById('siteFooter');
  if (!el) return;
  const store = SK.config.store || {};
  const footer = SK.config.footer || {};
  const logo = store.logoReversed || store.logo;
  const brandMark = logo
    ? `<img src="${SK.attr(logo)}" alt="${SK.attr(store.name || 'Store')}">`
    : `<span class="footer-wordmark">${SK.esc(store.name || 'Store')}</span>`;
  const columns = Array.isArray(footer.columns) ? footer.columns : [];
  const columnsHtml = columns.map(column => {
    const links = Array.isArray(column.links) ? column.links.filter(link => link && link.label && link.url) : [];
    if (!links.length) return '';
    return `<div class="footer-col">
      <h4>${SK.esc(column.title || 'Links')}</h4>
      ${links.map(link => `<a href="${SK.attr(link.url)}">${SK.esc(link.label)}</a>`).join('')}
    </div>`;
  }).join('');
  const channelLinks = SK.channels().map(channel => {
    const meta = SK.CHANNEL_META[channel];
    return `<a href="${SK.attr(SK.contactUrl(channel, ''))}" target="_blank" rel="noopener">${meta.icon}${SK.esc(meta.label)}</a>`;
  }).join('');
  const contactColumn = channelLinks || `<a href="contact.html">${SK.esc(SK.text('content.nav.contact', 'Contact'))}</a>`;
  const tagline = footer.tagline || SK.text('content.footer.tagline', '');
  const note = footer.note || SK.text('content.footer.note', '');
  el.className = 'site-footer dark-zone';
  el.innerHTML = `
    <div class="shell">
      <div class="footer-top">
        <div class="footer-brand">
          <a href="index.html" aria-label="${SK.attr(store.name || 'Store')} home">${brandMark}</a>
          <p>${SK.esc(tagline)}</p>
          ${note ? `<p class="footer-note">${SK.esc(note)}</p>` : ''}
        </div>
        ${columnsHtml}
        <div class="footer-col footer-contact">
          <h4>Contact</h4>
          ${contactColumn}
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} ${SK.esc(store.name || 'Store')}${store.gstin ? ` · GSTIN ${SK.esc(store.gstin)}` : ''}</span>
        <div class="footer-legal">
          <a href="privacy.html">Privacy</a>
          <a href="terms.html">Terms</a>
          <a href="shipping-returns.html">Shipping &amp; returns</a>
        </div>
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
      ? `<img src="${SK.attr(line.image)}" alt="${SK.attr(line.name)}" loading="lazy">`
      : SK.productPlaceholder(line.product?.category);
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
      <div class="cart-totals">
        <div class="cart-subtotal"><span>${SK.esc(SK.text('content.cart.subtotal', 'Subtotal'))}</span><strong>${SK.price(totals.subtotal)}</strong></div>
        ${totals.discount ? `<div class="cart-subtotal is-discount"><span>${SK.esc(SK.text('content.cart.discount', 'Discount'))}</span><strong>−${SK.price(totals.discount)}</strong></div>` : ''}
        <div class="cart-subtotal"><span>${SK.esc(SK.text('content.cart.shipping', 'Shipping'))}</span><strong>${SK.esc(SK.shippingText(totals))}</strong></div>
        <div class="cart-subtotal cart-grand"><span>${SK.esc(SK.text('content.cart.total', 'Total'))}</span><strong>${SK.price(totals.total)}</strong></div>
      </div>
      <p class="cart-note">${SK.esc(SK.text('content.cart.note', 'Shipping is confirmed with your quote.'))}</p>
      <button class="cart-pdf" type="button" data-cart-pdf${lines.length ? '' : ' disabled'}>${SK.ICONS.download}${SK.esc(SK.text('content.cart.pdf', 'Download cart as PDF'))}</button>
      <a class="cart-checkout" href="checkout.html" data-cart-checkout${lines.length ? '' : ' aria-disabled="true" tabindex="-1"'}>${SK.esc(SK.text('content.cart.checkout', 'Send order request'))}</a>
      <a class="cart-view" href="cart.html">${SK.esc(SK.text('content.cart.title', 'View cart'))}</a>
    </div>`;
  SK._updateCartBadge();
};

SK.renderFloatingContact = function () {
  document.querySelectorAll('.sk-floating').forEach(el => el.remove());
  if (!(SK.config.features && SK.config.features.floatingContact)) return;
  const contact = SK.config.contact || {};
  if (contact.floatingButton === false) return;
  const channel = contact.floatingChannel || contact.primaryChannel || 'email';
  const url = SK.contactUrl(channel, contact.orderMessage || 'Hi!');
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
  el.className = 'ticker dark-zone';
  el.setAttribute('aria-hidden', 'true');
  const items = ticker.items.filter(Boolean);
  const row = items.concat(items).map(item => `<span>${SK.esc(item)}&nbsp;&nbsp;—&nbsp;&nbsp;</span>`).join('');
  el.innerHTML = `<div class="ticker-track">${row}</div>`;
};

SK.renderHeroSlider = function (target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  const hero = SK.config.hero || {};
  const slides = (Array.isArray(hero.slides) ? hero.slides : []).filter(slide => slide && slide.show !== false);
  if (hero.enabled === false || !slides.length) {
    el.hidden = true;
    el.innerHTML = '';
    return;
  }
  const total = slides.length;
  const pad = value => String(value).padStart(2, '0');
  const focusMap = { top: 'center 25%', center: 'center center', bottom: 'center 75%' };
  const slideHTML = slides.map((slide, index) => {
    const image = slide.image || '';
    const mobileImage = slide.mobileImage || image;
    const media = image
      ? `<picture>
           ${slide.mobileImage ? `<source media="(max-width:700px)" srcset="${SK.attr(slide.mobileImage)}">` : ''}
           <img class="hero-img" src="${SK.attr(image)}" alt="" style="object-position:${SK.attr(focusMap[slide.focalPoint] || focusMap.center)}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
         </picture>`
      : `<div class="hero-no-photo" aria-hidden="true">
           <span class="hero-mark">${SK.config.store?.logoReversed ? `<img src="${SK.attr(SK.config.store.logoReversed)}" alt="">` : ''}</span>
         </div>`;
    const overlay = Math.min(80, Math.max(0, Number(slide.overlay) || 0));
    return `
      <article class="hero-slide${image ? '' : ' no-photo'}${index === 0 ? ' is-active' : ''}" data-hero-slide aria-roledescription="slide" aria-label="${index + 1} of ${total}"${index === 0 ? '' : ' aria-hidden="true"'} style="--overlay:${overlay}%;--align:${SK.attr(slide.textAlign || 'left')}">
        ${media}
        ${image ? '<div class="hero-shade"></div>' : ''}
        <div class="hero-inner">
          <div class="hero-content">
            ${slide.eyebrow ? `<p class="hero-eyebrow">${SK.esc(slide.eyebrow)}</p>` : ''}
            ${slide.headline ? `<h1>${SK.lineBreaks(slide.headline, true)}</h1>` : ''}
            ${slide.copy ? `<p class="hero-copy">${SK.esc(slide.copy)}</p>` : ''}
            <div class="hero-actions">
              ${slide.cta1Text ? `<a class="pill pill-light" href="${SK.attr(slide.cta1Url || 'shop.html')}">${SK.esc(slide.cta1Text)}</a>` : ''}
              ${slide.cta2Text ? `<a class="pill pill-outline" href="${SK.attr(slide.cta2Url || 'contact.html')}">${SK.esc(slide.cta2Text)}</a>` : ''}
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
    ? `<div class="hero-dots">${slides.map((_, index) =>
        `<button class="hero-dot${index === 0 ? ' is-active' : ''}" type="button" data-hero-dot="${index}" aria-label="Go to slide ${index + 1}"${index === 0 ? ' aria-current="true"' : ''}></button>`).join('')}</div>` : '';
  el.hidden = false;
  el.className = 'hero' + (hero.zoom ? ' is-zoom' : '');
  el.innerHTML = `
    <div class="hero-slides">${slideHTML}</div>
    ${arrows}
    ${dots}
    <div class="hero-meta">
      <span><strong data-hero-index>${pad(1)}</strong> / ${pad(total)}</span>
      ${metaHTML}
    </div>`;
  const slideEls = [...el.querySelectorAll('[data-hero-slide]')];
  const dotEls = [...el.querySelectorAll('[data-hero-dot]')];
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
    dotEls.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (indexEl) indexEl.textContent = pad(index + 1);
  };
  el.querySelectorAll('[data-hero-prev]').forEach(button => button.addEventListener('click', () => { go(index - 1); restart(); }));
  el.querySelectorAll('[data-hero-next]').forEach(button => button.addEventListener('click', () => { go(index + 1); restart(); }));
  dotEls.forEach(dot => dot.addEventListener('click', () => { go(Number(dot.dataset.heroDot) || 0); restart(); }));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (reduce || hero.autoplay === false || total < 2 || paused) return;
    const ms = Math.max(2500, Number(hero.intervalMs) || 6500);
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
  el.addEventListener('touchstart', event => { touchX = event.changedTouches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', event => {
    if (touchX == null) return;
    const dx = event.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 42) { go(index + (dx < 0 ? 1 : -1)); restart(); }
  }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  start();
};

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

SK.observeReveal = function () {
  const items = document.querySelectorAll('[data-reveal]:not(.is-visible)');
  if (!items.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
  items.forEach(el => observer.observe(el));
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
    if (target.closest('[data-theme-toggle]')) {
      event.preventDefault();
      SK.toggleTheme();
      return;
    }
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
    const parent = target.closest('.nav-parent');
    if (parent) {
      event.preventDefault();
      const item = parent.closest('.nav-item');
      const open = item && !item.classList.contains('is-open');
      if (item) item.classList.toggle('is-open', open);
      parent.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }
    if (target.closest('[data-nav] a')) SK._setNav(false);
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
    const pdf = target.closest('[data-cart-pdf]');
    if (pdf) { event.preventDefault(); SK.downloadCartPdf(pdf); return; }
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

SK.stockLabel = function (stock) {
  if (stock === 'out_of_stock') return { label: SK.text('content.product.outStock', 'Out of stock'), cls: 'stock-out' };
  if (stock === 'low_stock' || stock === 'limited') return { label: SK.text('content.product.lowStock', 'Low stock'), cls: 'stock-limited' };
  if (stock === 'made_to_order') return { label: SK.text('content.product.madeToOrder', 'Made to order'), cls: 'stock-order' };
  return { label: SK.text('content.product.inStock', 'In stock'), cls: 'stock-in' };
};

SK.bindHeroVideo = function (video) {
  if (!video) return;
  const fail = () => { video.style.display = 'none'; };
  video.addEventListener('error', fail);
  video.addEventListener('stalled', fail);
  video.play().catch(fail);
};

SK.injectBaseCSS = function () {
  if (document.querySelector('link[href*="css/store.css"]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'css/store.css';
  document.head.appendChild(link);
};

SK.loadScript = function (src) {
  SK._loadedScripts = SK._loadedScripts || {};
  if (SK._loadedScripts[src]) return SK._loadedScripts[src];
  SK._loadedScripts[src] = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return SK._loadedScripts[src];
};

SK._toBase64 = function (buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
};

SK._imageDataUrl = async function (url) {
  if (!url) return null;
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch (e) { return null; }
};

SK.downloadCartPdf = async function (button) {
  const lines = SK.cartLines();
  if (!lines.length) { SK.toast('Your cart is empty', 'error'); return; }
  if (button) button.disabled = true;
  try {
    await SK.loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
    await SK.loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.4/jspdf.plugin.autotable.min.js');
    const JsPDF = window.jspdf && window.jspdf.jsPDF;
    if (!JsPDF) throw new Error('PDF library unavailable');
    const doc = new JsPDF({ unit: 'mm', format: 'a4', compress: true });
    let unicodeFont = false;
    try {
      const fontResponse = await fetch('https://cdn.jsdelivr.net/gh/rsms/inter@v4.0/docs/font-files/Inter-Regular.ttf');
      if (fontResponse.ok) {
        const buffer = await fontResponse.arrayBuffer();
        doc.addFileToVFS('Inter-Regular.ttf', SK._toBase64(buffer));
        doc.addFont('Inter-Regular.ttf', 'Inter', 'normal');
        doc.setFont('Inter', 'normal');
        unicodeFont = true;
      }
    } catch (e) {}
    if (!unicodeFont) doc.setFont('helvetica', 'normal');
    const money = value => unicodeFont ? SK.price(value) : SK.rawMoney(value);
    const store = SK.config.store || {};
    const totals = SK.cartTotals();
    const ref = SK.quoteRef();
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 15;
    const logo = await SK._imageDataUrl('assets/brand/favicons/icon-192.png');
    if (logo) {
      try { doc.addImage(logo, 'PNG', margin, 12, 16, 16); } catch (e) {}
    }
    doc.setFontSize(16);
    doc.setTextColor(23, 24, 26);
    doc.text(store.name || 'Bulk Electronics', margin + (logo ? 20 : 0), 20);
    doc.setFontSize(9);
    doc.setTextColor(95, 99, 106);
    doc.text('Wholesale quote request', margin + (logo ? 20 : 0), 26);
    doc.setFontSize(9);
    doc.setTextColor(23, 24, 26);
    doc.text(`Quote ref: ${ref}`, pageW - margin, 18, { align: 'right' });
    doc.text(`Date: ${new Date().toLocaleDateString('en-IN')}`, pageW - margin, 24, { align: 'right' });
    const business = SK.config.business || {};
    let contactLine = [store.gstin ? `GSTIN: ${store.gstin}` : '', business.supportEmail || '', business.supportPhone || ''].filter(Boolean).join('  ·  ');
    if (contactLine) doc.text(contactLine, margin, 37);
    const body = lines.map(line => [
      line.name + (line.color ? ` (${line.color})` : ''),
      String(line.qty),
      `${money(line.unit)} / ${line.unitName}`,
      money(line.total)
    ]);
    doc.autoTable({
      startY: 44,
      head: [['Item', 'Qty', 'Unit price', 'Line total']],
      body,
      theme: 'grid',
      styles: { font: unicodeFont ? 'Inter' : 'helvetica', fontSize: 9, cellPadding: 3, textColor: [23, 24, 26], lineColor: [216, 211, 200], lineWidth: 0.25 },
      headStyles: { fillColor: [23, 24, 26], textColor: [241, 238, 231], fontStyle: 'normal' },
      columnStyles: { 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right' } },
      margin: { left: margin, right: margin }
    });
    let y = doc.lastAutoTable.finalY + 8;
    const summary = [
      ['Subtotal', money(totals.subtotal)],
      ...(totals.discount ? [['Discount', '-' + money(totals.discount)]] : []),
      ['Shipping', totals.shippingMode === 'quoted' ? 'Confirmed with quote' : SK.shippingText(totals)],
      ...(totals.gstEnabled ? [[totals.gstIncluded ? 'GST (included)' : 'GST', money(totals.gst)]] : []),
      ['Total', money(totals.total)]
    ];
    doc.setFontSize(9);
    summary.forEach(([label, value], index) => {
      const isTotal = index === summary.length - 1;
      doc.setFont(unicodeFont ? 'Inter' : 'helvetica', isTotal ? 'bold' : 'normal');
      doc.text(label, pageW - margin - 50, y, { align: 'right' });
      doc.text(value, pageW - margin, y, { align: 'right' });
      y += 6;
    });
    y += 4;
    doc.setFont(unicodeFont ? 'Inter' : 'helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(95, 99, 106);
    doc.text('Shipping is confirmed with your quote. This is a quote request, not a tax invoice.', margin, y);
    if (business.address) doc.text(business.address, margin, y + 5);
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    doc.save(`Bulk-Electronics-Cart-${date}.pdf`);
  } catch (e) {
    SK.toast('Could not create the PDF. Please print the cart instead.', 'error');
  } finally {
    if (button) button.disabled = false;
  }
};

SK.renderNav = function (activePage) {
  SK.renderHeader(activePage || 'home');
};

SK.init = async function () {
  SK.injectBaseCSS();
  await SK.loadConfig();
  SK.applyTheme(SK.currentTheme());
  SK._updateCartBadge();
  return SK.config;
};

SK.reveal = function () {
  document.documentElement.classList.remove('sk-loading');
};
setTimeout(SK.reveal, 2500);
