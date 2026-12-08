window.SK = window.SK || {};

SK.SHIPPING_FIELDS = ['ckName', 'ckCompany', 'ckGstin', 'ckPhone', 'ckEmail', 'ckAddr1', 'ckAddr2', 'ckCity', 'ckState', 'ckZip', 'ckCountry', 'ckNotes'];

SK.collectShipping = function () {
  const get = id => (document.getElementById(id)?.value || '').trim();
  return {
    name: get('ckName'),
    company: get('ckCompany'),
    gstin: get('ckGstin'),
    phone: get('ckPhone'),
    email: get('ckEmail'),
    address1: get('ckAddr1'),
    address2: get('ckAddr2'),
    city: get('ckCity'),
    state: get('ckState'),
    zip: get('ckZip'),
    country: get('ckCountry'),
    notes: get('ckNotes')
  };
};

SK.validateShipping = function (data) {
  const errors = [];
  const checkout = SK.config.checkout || {};
  const fields = checkout.fields || {};
  if (fields.name !== false && !data.name) errors.push('Full name is required');
  if ((checkout.requireCompany || fields.company === true) && !data.company) errors.push('Company is required');
  if ((checkout.requireGstin || fields.gstin === true) && !data.gstin) errors.push('GSTIN is required');
  if (fields.phone !== false && (checkout.requirePhone !== false) && !data.phone) errors.push('Phone number is required');
  if ((checkout.requireEmail || fields.email === true) && !data.email) errors.push('Email is required');
  if (fields.address !== false && !data.address1) errors.push('Delivery address is required');
  if (fields.city !== false && !data.city) errors.push('City is required');
  if (fields.state !== false && !data.state) errors.push('State is required');
  if (fields.pin !== false && !data.zip) errors.push('PIN code is required');
  return { valid: errors.length === 0, errors };
};

SK.highlightShippingErrors = function () {
  const checkout = SK.config.checkout || {};
  const fields = checkout.fields || {};
  const required = {
    ckName: fields.name !== false,
    ckCompany: checkout.requireCompany || fields.company === true,
    ckGstin: checkout.requireGstin || fields.gstin === true,
    ckPhone: fields.phone !== false,
    ckEmail: checkout.requireEmail || fields.email === true,
    ckAddr1: fields.address !== false,
    ckCity: fields.city !== false,
    ckState: fields.state !== false,
    ckZip: fields.pin !== false
  };
  Object.keys(required).forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const missing = required[id] && !el.value.trim();
    el.toggleAttribute('aria-invalid', missing);
    el.style.borderColor = missing ? '#B3261E' : '';
  });
};

SK.buildOrderObject = function (method) {
  const lines = SK.cartLines();
  const shipping = SK.collectShipping();
  const store = SK.config.store || {};
  const totals = SK.cartTotals();
  return {
    id: SK._getOrderId(),
    quoteRef: SK.quoteRef(),
    createdAt: new Date().toISOString(),
    status: 'new',
    paymentMethod: method || 'quote',
    paymentStatus: 'pending',
    customer: shipping,
    items: lines.map(line => ({
      id: line.item.id,
      key: line.key,
      name: line.name,
      color: line.color || '',
      price: line.unit,
      qty: line.qty,
      unit: line.unitName,
      moq: line.product ? SK.getMoq(line.product) : 1,
      lineTotal: line.total
    })),
    subtotal: totals.subtotal,
    discount: totals.discount,
    shippingFee: totals.shipping,
    shippingLabel: SK.shippingText(totals),
    gst: totals.gst,
    gstEnabled: totals.gstEnabled,
    gstIncluded: totals.gstIncluded,
    couponCode: totals.coupon ? totals.coupon.code : '',
    total: totals.total,
    currency: store.currency || 'INR',
    currencySymbol: store.currencySymbol || '₹',
    storeName: store.name || 'Bulk Electronics'
  };
};

SK.buildCustomerMessage = function (order) {
  const customer = order.customer || {};
  const address = [customer.address1, customer.address2, customer.city, customer.state, customer.zip, customer.country].filter(Boolean).join(', ');
  return [
    SK.buildOrderMessage('', order.quoteRef),
    '',
    `Name: ${customer.name || ''}`,
    customer.company ? `Company: ${customer.company}` : '',
    customer.gstin ? `GSTIN: ${customer.gstin}` : '',
    customer.phone ? `Phone: ${customer.phone}` : '',
    customer.email ? `Email: ${customer.email}` : '',
    address ? `Delivery address: ${address}` : '',
    customer.notes ? `Notes: ${customer.notes}` : ''
  ].filter(Boolean).join('\n');
};

SK.saveOrder = async function (order) {
  try {
    const local = JSON.parse(localStorage.getItem('sk_pending_orders') || '[]');
    const next = [order, ...local.filter(existing => String(existing.id) !== String(order.id))].slice(0, 25);
    localStorage.setItem('sk_pending_orders', JSON.stringify(next));
    localStorage.setItem('sk_last_order', JSON.stringify(order));
  } catch (e) {}
  const api = SK.config.api || {};
  if (!api.githubToken || api.githubToken === 'YOUR_GITHUB_TOKEN_HERE' || !api.githubRepo) {
    return false;
  }
  try {
    const [owner, repo] = api.githubRepo.split('/');
    const headers = { Authorization: 'token ' + api.githubToken, Accept: 'application/vnd.github.v3+json' };
    const branch = api.githubBranch || 'main';
    let orders = [];
    let sha = null;
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/orders.json?ref=${encodeURIComponent(branch)}`, { headers });
    if (response.ok) {
      const data = await response.json();
      sha = data.sha;
      try { orders = JSON.parse(atob(data.content.replace(/\n/g, ''))); } catch (e) { orders = []; }
    }
    orders.unshift(order);
    const body = {
      message: sha ? `New order ${order.id} via checkout` : 'Create orders.json',
      content: btoa(unescape(encodeURIComponent(JSON.stringify(orders, null, 2)))),
      branch
    };
    if (sha) body.sha = sha;
    const put = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/orders.json`, {
      method: 'PUT',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    return put.ok;
  } catch (e) {
    try {
      const pending = JSON.parse(localStorage.getItem('sk_pending_orders') || '[]');
      if (!pending.find(orderItem => String(orderItem.id) === String(order.id))) pending.push(order);
      localStorage.setItem('sk_pending_orders', JSON.stringify(pending));
    } catch (e2) {}
    return false;
  }
};

SK.markOrderPaid = async function (orderId) {
  const api = SK.config.api || {};
  if (!api.githubToken || api.githubToken === 'YOUR_GITHUB_TOKEN_HERE' || !api.githubRepo) return false;
  try {
    const [owner, repo] = api.githubRepo.split('/');
    const headers = { Authorization: 'token ' + api.githubToken, Accept: 'application/vnd.github.v3+json' };
    const branch = api.githubBranch || 'main';
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/orders.json?ref=${encodeURIComponent(branch)}`, { headers });
    if (!response.ok) return false;
    const data = await response.json();
    const sha = data.sha;
    const orders = JSON.parse(atob(data.content.replace(/\n/g, '')));
    const order = orders.find(item => item.id === orderId);
    if (!order) return false;
    order.paymentStatus = 'paid';
    const body = { message: `Mark ${orderId} paid`, content: btoa(unescape(encodeURIComponent(JSON.stringify(orders, null, 2)))), sha, branch };
    const put = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/orders.json`, { method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return put.ok;
  } catch (e) { return false; }
};

SK.goToCongrats = function (orderId, homeFile, extra) {
  SK.clearCart();
  const params = new URLSearchParams({ order: orderId, home: homeFile || './index.html', ...(extra || {}) });
  window.location.href = './congrats.html?' + params.toString();
};

SK.sendOrderRequest = async function (homeFile, button) {
  SK.highlightShippingErrors();
  const shipping = SK.collectShipping();
  const check = SK.validateShipping(shipping);
  if (!check.valid) {
    SK.toast(check.errors[0], 'error');
    const first = document.querySelector('[aria-invalid="true"]');
    if (first) first.focus();
    return;
  }
  if (!SK.cartLines().length) {
    SK.toast('Your cart is empty', 'error');
    return;
  }
  const order = SK.buildOrderObject('quote');
  const message = SK.buildCustomerMessage(order);
  const url = SK.orderUrl(message);
  let opened = null;
  if (url) {
    try { opened = window.open(url, '_blank', 'noopener'); } catch (e) {}
  }
  if (button) {
    button.disabled = true;
    button.dataset.original = button.textContent;
    button.textContent = 'Sending…';
  }
  await SK.saveOrder(order);
  if (!url) SK.toast('Order saved. Add a contact channel in setup to send it automatically.', 'error');
  if (opened) opened.focus();
  SK.goToCongrats(order.id, homeFile, { ref: order.quoteRef, sent: url ? '1' : '0' });
};

SK.renderPaymentMethods = function () {};
SK.getEnabledPaymentMethods = function () { return []; };
SK.placeOrder = function (homeFile, button) { return SK.sendOrderRequest(homeFile, button); };
