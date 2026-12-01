/* Maison Nova — catalogue, panier, filtres, commande, suivi (100 % statique, données dans le navigateur) */
const FREE_SHIPPING = 75;
const SHIPPING_FEE = 7.99;
const TAX_RATE = 0.14975; // TPS + TVQ (Québec) — modifiez selon votre région

const CATEGORIES = [
  { id: 'nursery', label: 'Nursery', emoji: '🧸', color: '#f4d6c1' },
  { id: 'kitchen', label: 'Kitchen', emoji: '🍳', color: '#f1e2b8' },
  { id: 'car',     label: 'Car',     emoji: '🚗', color: '#dfe3ee' },
  { id: 'desk',    label: 'Desk',    emoji: '💻', color: '#d9e6d3' },
  { id: 'home',    label: 'Home',    emoji: '🏡', color: '#e9d8ee' }
];

const PRODUCTS = [
  { id: 1,  name: 'Silent Night Projector',     cat: 'nursery', price: 29.99, was: 39.99, emoji: '🌙', rating: 4.8, badge: 'Best seller', desc: 'Soft star and moon projection with 3 gentle lullabies.' },
  { id: 2,  name: 'Baby Bottle Warmer Pro',     cat: 'nursery', price: 34.99, emoji: '🍼', rating: 4.7, desc: 'Warms milk evenly in under 3 minutes, auto shut-off.' },
  { id: 3,  name: 'Stroller Organizer Caddy',   cat: 'nursery', price: 19.99, emoji: '👶', rating: 4.6, desc: 'Insulated cup holders and zip pockets for every walk.' },
  { id: 4,  name: 'Plush Cloud Night Light',    cat: 'nursery', price: 24.99, emoji: '☁️', rating: 4.9, badge: 'New', desc: 'Squishy silicone lamp, rechargeable, 8-hour glow.' },
  { id: 5,  name: 'Digital Air Fryer 4L',       cat: 'kitchen', price: 79.99, was: 109.99, emoji: '🍟', rating: 4.8, badge: 'Deal', desc: 'Crispy results with up to 90% less oil, 8 presets.' },
  { id: 6,  name: 'Magnetic Knife Strip',       cat: 'kitchen', price: 22.99, emoji: '🔪', rating: 4.7, desc: 'Walnut finish, holds up to 8 knives, no-drill mount.' },
  { id: 7,  name: 'Electric Milk Frother',      cat: 'kitchen', price: 27.99, emoji: '☕', rating: 4.6, desc: 'Hot or cold foam in 90 seconds, easy-clean cup.' },
  { id: 8,  name: 'Stackable Pantry Bins (6)',  cat: 'kitchen', price: 32.99, emoji: '🥫', rating: 4.5, desc: 'Clear, airtight and labelled. Keep everything fresh.' },
  { id: 9,  name: 'Car Vacuum Cordless',        cat: 'car',     price: 44.99, was: 59.99, emoji: '🧹', rating: 4.7, badge: 'Best seller', desc: 'Strong suction, HEPA filter, 3 nozzles for tight spots.' },
  { id: 10, name: 'Dash Cam 2K Night Vision',   cat: 'car',     price: 69.99, emoji: '📷', rating: 4.8, desc: 'Wide-angle 2K recording with loop and G-sensor lock.' },
  { id: 11, name: 'Seat Gap Filler Organizer',  cat: 'car',     price: 17.99, emoji: '🚘', rating: 4.4, desc: 'Never lose a phone or key between the seats again.' },
  { id: 12, name: 'Magnetic Phone Mount',       cat: 'car',     price: 21.99, emoji: '📱', rating: 4.6, desc: 'One-hand placement, 360° rotation, strong N52 magnets.' },
  { id: 13, name: 'Ergonomic Laptop Stand',     cat: 'desk',    price: 36.99, emoji: '💻', rating: 4.8, badge: 'Popular', desc: 'Aluminum, 6 height levels, folds flat in your bag.' },
  { id: 14, name: 'Wireless Charging Desk Pad', cat: 'desk',    price: 39.99, was: 49.99, emoji: '🖱️', rating: 4.5, desc: 'Vegan leather mat with built-in 15W fast charger.' },
  { id: 15, name: 'LED Monitor Light Bar',      cat: 'desk',    price: 42.99, emoji: '💡', rating: 4.7, desc: 'Glare-free light, auto-dimming, no desk space used.' },
  { id: 16, name: 'Cable Management Kit',       cat: 'desk',    price: 14.99, emoji: '🔌', rating: 4.6, desc: 'Clips, sleeves and ties to clear every tangle.' },
  { id: 17, name: 'Smart Sunrise Alarm Lamp',   cat: 'home',    price: 49.99, emoji: '⏰', rating: 4.7, badge: 'New', desc: 'Wakes you with a natural light fade and soft sounds.' },
  { id: 18, name: 'Aroma Ultrasonic Diffuser',  cat: 'home',    price: 28.99, emoji: '🌿', rating: 4.6, desc: 'Quiet mist, 7 ambient colors, auto shut-off.' },
  { id: 19, name: 'Collapsible Laundry Hamper', cat: 'home',    price: 23.99, emoji: '🧺', rating: 4.4, desc: 'Folds flat, waterproof lining, sturdy carry handles.' },
  { id: 20, name: 'Under-Bed Storage Set (3)',  cat: 'home',    price: 38.99, emoji: '🛏️', rating: 4.5, desc: 'Breathable fabric, reinforced handles, dust-proof lids.' }
];

/* ---------- utilitaires ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => '$' + n.toFixed(2);
const catOf = id => CATEGORIES.find(c => c.id === id);
const byId  = id => PRODUCTS.find(p => p.id === Number(id));
const safe = fn => { try { return fn(); } catch (e) { return null; } };

/* ---------- panier ---------- */
const Cart = {
  get() { return safe(() => JSON.parse(localStorage.getItem('mn_cart'))) || []; },
  set(c) { safe(() => localStorage.setItem('mn_cart', JSON.stringify(c))); Cart.refresh(); },
  add(id, q = 1) {
    const c = Cart.get(); const l = c.find(x => x.id === id);
    l ? l.q += q : c.push({ id, q }); Cart.set(c);
    toast('Added to cart ✓');
  },
  setQty(id, q) { let c = Cart.get(); c = q <= 0 ? c.filter(x => x.id !== id) : c.map(x => x.id === id ? { ...x, q } : x); Cart.set(c); },
  remove(id) { Cart.set(Cart.get().filter(x => x.id !== id)); },
  clear() { Cart.set([]); },
  count() { return Cart.get().reduce((s, x) => s + x.q, 0); },
  subtotal() { return Cart.get().reduce((s, x) => s + byId(x.id).price * x.q, 0); },
  refresh() {
    $$('.cart-btn .count').forEach(e => e.textContent = Cart.count());
    $$('[data-render="cart"]').forEach(renderCart);
    $$('[data-render="shipbar"]').forEach(renderShipBar);
  }
};

function toast(msg) {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
}

/* ---------- rendu produits ---------- */
function productCard(p) {
  const c = catOf(p.cat);
  return `<article class="card">
    <div class="thumb" style="background:${c.color}">${p.badge ? `<span class="badge">${p.badge}</span>` : ''}${p.emoji}</div>
    <div class="body">
      <span class="cat-label">${c.label}</span>
      <h3>${p.name}</h3>
      <span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5 - Math.round(p.rating))} <small style="color:var(--muted)">${p.rating}</small></span>
      <p class="desc">${p.desc}</p>
      <div class="price-row"><span class="price">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ''}</span>
      <button class="btn small" data-add="${p.id}">Add to cart</button></div>
    </div></article>`;
}

function renderShipBar(el) {
  const sub = Cart.subtotal(); const left = Math.max(0, FREE_SHIPPING - sub);
  el.innerHTML = left > 0
    ? `🚚 You are <strong>${money(left)}</strong> away from free shipping<div class="track"><div class="fill" style="width:${Math.min(100, sub / FREE_SHIPPING * 100)}%"></div></div>`
    : `🎉 <strong>Free shipping unlocked!</strong><div class="track"><div class="fill" style="width:100%"></div></div>`;
}

/* ---------- boutique : filtres ---------- */
function initShop() {
  const grid = $('#grid'); if (!grid) return;
  const st = { cat: 'all', max: 100, sort: 'featured', q: '' };
  const params = new URLSearchParams(location.search);
  if (params.get('cat')) st.cat = params.get('cat');

  const chips = $('#chips');
  chips.innerHTML = `<button class="chip" data-cat="all">All</button>` + CATEGORIES.map(c => `<button class="chip" data-cat="${c.id}">${c.emoji} ${c.label}</button>`).join('');

  function draw() {
    $$('.chip', chips).forEach(b => b.classList.toggle('on', b.dataset.cat === st.cat));
    $('#maxLabel').textContent = money(st.max);
    let list = PRODUCTS.filter(p => (st.cat === 'all' || p.cat === st.cat) && p.price <= st.max && p.name.toLowerCase().includes(st.q));
    const sorters = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, featured: (a, b) => a.id - b.id };
    list.sort(sorters[st.sort]);
    $('#resultCount').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
    grid.innerHTML = list.length ? list.map(productCard).join('') : `<div class="empty" style="grid-column:1/-1">No product matches your filters. Try raising your budget.</div>`;
  }
  chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { st.cat = b.dataset.cat; draw(); } });
  $('#budget').addEventListener('input', e => { st.max = +e.target.value; draw(); });
  $('#sort').addEventListener('change', e => { st.sort = e.target.value; draw(); });
  $('#search').addEventListener('input', e => { st.q = e.target.value.toLowerCase().trim(); draw(); });
  draw();
}

/* ---------- accueil ---------- */
function initHome() {
  const f = $('#featured'); if (f) f.innerHTML = PRODUCTS.filter(p => p.badge).slice(0, 4).map(productCard).join('');
  const c = $('#cats'); if (c) c.innerHTML = CATEGORIES.map(x => `<a class="cat" href="shop.html?cat=${x.id}"><div class="emoji">${x.emoji}</div><strong>${x.label}</strong><small>${PRODUCTS.filter(p => p.cat === x.id).length} products</small></a>`).join('');
}

/* ---------- panier + paiement ---------- */
function totals() {
  const sub = Cart.subtotal(); const ship = sub === 0 || sub >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
  const tax = (sub + ship) * TAX_RATE; return { sub, ship, tax, total: sub + ship + tax };
}
function renderCart(el) {
  const items = Cart.get();
  if (!items.length) { el.innerHTML = `<div class="empty">Your cart is empty.<br><br><a class="btn" href="shop.html">Start shopping</a></div>`; renderSummary(); return; }
  el.innerHTML = items.map(({ id, q }) => { const p = byId(id), c = catOf(p.cat); return `
    <div class="line-item">
      <div class="t" style="background:${c.color}">${p.emoji}</div>
      <div><strong>${p.name}</strong><br><small style="color:var(--muted)">${money(p.price)} each</small><br>
        <div class="qty"><button data-dec="${id}" aria-label="Decrease">−</button><span>${q}</span><button data-inc="${id}" aria-label="Increase">+</button></div>
        <button class="link-btn" data-rm="${id}">Remove</button></div>
      <strong>${money(p.price * q)}</strong></div>`; }).join('');
  renderSummary();
}
function renderSummary() {
  const el = $('#summary'); if (!el) return; const t = totals();
  el.innerHTML = `<div class="sum-row"><span>Subtotal</span><span>${money(t.sub)}</span></div>
    <div class="sum-row"><span>Shipping</span><span>${t.ship ? money(t.ship) : 'Free'}</span></div>
    <div class="sum-row"><span>Taxes</span><span>${money(t.tax)}</span></div>
    <div class="sum-row total"><span>Total</span><span>${money(t.total)}</span></div>`;
  const b = $('#payBtn'); if (b) b.disabled = Cart.count() === 0;
}
function initCheckout() {
  const form = $('#checkout'); if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault(); if (!Cart.count()) return;
    const d = Object.fromEntries(new FormData(form)); const t = totals();
    const num = 'MN-' + Date.now().toString(36).toUpperCase().slice(-6);
    const orders = safe(() => JSON.parse(localStorage.getItem('mn_orders'))) || {};
    orders[num] = { num, email: d.email, name: d.name, items: Cart.get(), total: t.total, date: Date.now() };
    safe(() => localStorage.setItem('mn_orders', JSON.stringify(orders)));
    Cart.clear();
    $('#cartWrap').innerHTML = `<div class="success"><h2>Thank you, ${d.name.split(' ')[0]}! 🎉</h2>
      <p>Your order has been placed. A confirmation will be sent to <strong>${d.email}</strong>.</p>
      <p>Order number: <code>${num}</code></p><p><a class="btn" href="track.html?order=${num}">Track my order</a></p></div>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- suivi de commande ---------- */
function initTrack() {
  const f = $('#trackForm'); if (!f) return;
  const STEPS = [['📝', 'Order placed'], ['📦', 'Packed'], ['🚚', 'Shipped'], ['🏠', 'Delivered']];
  function show(num) {
    const orders = safe(() => JSON.parse(localStorage.getItem('mn_orders'))) || {}; const o = orders[num.trim().toUpperCase()];
    const out = $('#trackResult');
    if (!o) { out.innerHTML = `<div class="empty">Order not found. Check your number (e.g. MN-AB12CD).</div>`; return; }
    const hours = (Date.now() - o.date) / 36e5; const now = hours < 24 ? 0 : hours < 48 ? 1 : hours < 120 ? 2 : 3;
    out.innerHTML = `<div class="panel"><h3>Order ${o.num}</h3><p style="color:var(--muted)">Placed on ${new Date(o.date).toLocaleDateString('en-CA')} · ${money(o.total)}</p>
      <div class="steps">${STEPS.map((s, i) => `<div class="step ${i < now ? 'done' : i === now ? 'now' : ''}"><i>${i < now ? '✓' : s[0]}</i>${s[1]}</div>`).join('')}</div>
      <p class="note">Estimated delivery: 3–7 business days.</p></div>`;
  }
  f.addEventListener('submit', e => { e.preventDefault(); show($('#orderNum').value); });
  const q = new URLSearchParams(location.search).get('order'); if (q) { $('#orderNum').value = q; show(q); }
}

/* ---------- global ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  if (t.dataset.add)  Cart.add(Number(t.dataset.add));
  if (t.dataset.inc)  { const l = Cart.get().find(x => x.id == t.dataset.inc); Cart.setQty(l.id, l.q + 1); }
  if (t.dataset.dec)  { const l = Cart.get().find(x => x.id == t.dataset.dec); Cart.setQty(l.id, l.q - 1); }
  if (t.dataset.rm)   Cart.remove(Number(t.dataset.rm));
  if (t.classList.contains('menu-toggle')) $('.nav ul').classList.toggle('open');
});
document.addEventListener('DOMContentLoaded', () => {
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  initHome(); initShop(); initCheckout(); initTrack(); Cart.refresh();
});
