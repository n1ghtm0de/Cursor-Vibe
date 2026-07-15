const PRODUCTS = [
  { id: 1,  name: "Amara Wrap Dress",        cat: "Dresses",     price: 128, was: null, tag: "Bestseller", bg: "#e3c2d9" },
  { id: 2,  name: "Linen Ease Shirt",         cat: "Tops",        price: 68,  was: null, tag: null,         bg: "#ddd0e6" },
  { id: 3,  name: "Sienna Wide-Leg Trouser",  cat: "Bottoms",     price: 94,  was: 118,  tag: "Sale",       bg: "#cbb8d4" },
  { id: 4,  name: "Harbor Wool Coat",         cat: "Outerwear",   price: 248, was: null, tag: "New",        bg: "#b8a0c4" },
  { id: 5,  name: "Woven Leather Tote",       cat: "Accessories", price: 156, was: null, tag: null,         bg: "#e0c9e0" },
  { id: 6,  name: "Meadow Midi Dress",        cat: "Dresses",     price: 138, was: null, tag: "New",        bg: "#ecd3e6" },
  { id: 7,  name: "Sculpted Knit Cardigan",   cat: "Tops",        price: 88,  was: null, tag: null,         bg: "#d6c4dc" },
  { id: 8,  name: "Terrace Straight Jean",    cat: "Bottoms",     price: 98,  was: null, tag: "Bestseller", bg: "#c3a8c9" },
  { id: 9,  name: "Cliffside Trench",         cat: "Outerwear",   price: 218, was: 260,  tag: "Sale",       bg: "#d4b8cc" },
  { id: 10, name: "Gold Link Necklace",       cat: "Accessories", price: 52,  was: null, tag: null,         bg: "#e6d4ec" },
  { id: 11, name: "Blush Silk Blouse",        cat: "Tops",        price: 82,  was: null, tag: "New",        bg: "#ecc9d6" },
  { id: 12, name: "Everyday Ponte Dress",     cat: "Dresses",     price: 112, was: null, tag: null,         bg: "#d9c0d0" },
  { id: 13, name: "Tapered Ankle Pant",       cat: "Bottoms",     price: 86,  was: null, tag: null,         bg: "#cfbdd6" },
  { id: 14, name: "Quilted Vest Jacket",      cat: "Outerwear",   price: 132, was: null, tag: null,         bg: "#c0a8b8" },
  { id: 15, name: "Woven Straw Sunhat",       cat: "Accessories", price: 44,  was: null, tag: "Summer",     bg: "#ecdcec" },
  { id: 16, name: "Rosewood A-Line Dress",    cat: "Dresses",     price: 124, was: 149,  tag: "Sale",       bg: "#dcaec4" },
];

const ICONS = {
  heart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-9.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7 3.6C19 15.6 12 20 12 20z"/></svg>`,
  bag: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></svg>`,
};

const state = { cat: "all", visible: 8, cart: {}, wishlist: new Set() };

const grid = document.getElementById('productGrid');
const chips = document.querySelectorAll('.chip');
const catCards = document.querySelectorAll('.cat-card');
const loadMoreBtn = document.getElementById('loadMoreBtn');

const params = new URLSearchParams(window.location.search);
const initialCat = params.get('cat');
if (initialCat) {
  state.cat = initialCat;
  state.visible = 16;
}
function currency(n) { return '$' + n.toFixed(0); }
function initial(name) { return name.trim().charAt(0).toUpperCase(); }

function setCount(el, n) {
  el.textContent = String(n);
  el.dataset.empty = n === 0 ? 'true' : 'false';
}

function filteredProducts() {
  if (state.cat === 'all') return PRODUCTS;
  if (state.cat === 'Sale') return PRODUCTS.filter(p => p.tag === 'Sale' || p.was != null);
  return PRODUCTS.filter(p => p.cat === state.cat);
}

function renderGrid() {
  if (!grid) return;
  const items = filteredProducts().slice(0, state.visible);
  grid.innerHTML = items.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-media" style="background:${p.bg}">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ''}
        <button class="product-wish ${state.wishlist.has(p.id) ? 'active' : ''}" data-wish="${p.id}" aria-label="Toggle wishlist">
          ${ICONS.heart}
        </button>
        <span class="product-initial">${initial(p.name)}</span>
      </div>
      <div class="product-body">
        <span class="product-cat">${p.cat}</span>
        <span class="product-name">${p.name}</span>
        <span class="product-meta">Sizes XS–3X · True to fit</span>
        <div class="product-bottom">
          <span class="price">${p.was ? `<span class="was">${currency(p.was)}</span>` : ''}${currency(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">${state.cart[p.id] ? 'Added ✓' : 'Add to Bag'}</button>
        </div>
      </div>
    </div>
  `).join('');
  if (loadMoreBtn) {
    loadMoreBtn.style.display = state.visible >= filteredProducts().length ? 'none' : 'inline-flex';
  }
}

function setCategory(cat) {
  state.cat = cat;
  state.visible = 8;
  chips.forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
  catCards.forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
  renderGrid();
}

chips.forEach(c => c.addEventListener('click', () => setCategory(c.dataset.cat)));
catCards.forEach(c => c.addEventListener('click', (e) => {
  if (e.target.closest('.color-swatch, .size-btn')) return;
  setCategory(c.dataset.cat);
}));
if (loadMoreBtn) {
  loadMoreBtn.addEventListener('click', () => { state.visible += 8; renderGrid(); });
}

document.querySelectorAll('#new-arrivals .cat-label').forEach(label => {
  label.addEventListener('click', (e) => {
    const colorBtn = e.target.closest('.color-swatch');
    const sizeBtn = e.target.closest('.size-btn');
    if (colorBtn) {
      e.stopPropagation();
      label.querySelectorAll('.color-swatch').forEach(btn => {
        btn.classList.toggle('active', btn === colorBtn);
        btn.setAttribute('aria-pressed', btn === colorBtn ? 'true' : 'false');
      });
    }
    if (sizeBtn) {
      e.stopPropagation();
      label.querySelectorAll('.size-btn').forEach(btn => {
        btn.classList.toggle('active', btn === sizeBtn);
        btn.setAttribute('aria-pressed', btn === sizeBtn ? 'true' : 'false');
      });
    }
  });
});

if (grid) {
  grid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    const wishBtn = e.target.closest('[data-wish]');
    if (addBtn) {
      addToCart(Number(addBtn.dataset.add));
      renderGrid();
    }
    if (wishBtn) {
      toggleWish(Number(wishBtn.dataset.wish));
    }
  });
}
const cartDrawer = document.getElementById('cartDrawer');
const wishDrawer = document.getElementById('wishDrawer');
const overlay = document.getElementById('overlay');
const cartItemsEl = document.getElementById('cartItems');
const wishItemsEl = document.getElementById('wishItems');
const cartCountEl = document.getElementById('cartCount');
const wishCountEl = document.getElementById('wishCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const toast = document.getElementById('toast');

function toggleWish(id) {
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
    showToast('Removed from wishlist');
  } else {
    state.wishlist.add(id);
    showToast('Saved to wishlist');
  }
  renderWishlist();
  renderGrid();
}

function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  renderCart();
  showToast('Added to your bag');
  openCart();
}

function changeQty(id, delta) {
  if (!state.cart[id]) return;
  state.cart[id] += delta;
  if (state.cart[id] <= 0) delete state.cart[id];
  renderCart();
  renderGrid();
}

function removeFromCart(id) {
  delete state.cart[id];
  renderCart();
  renderGrid();
}

function renderCart() {
  const ids = Object.keys(state.cart);
  const totalCount = ids.reduce((sum, id) => sum + state.cart[id], 0);
  setCount(cartCountEl, totalCount);

  if (ids.length === 0) {
    cartItemsEl.innerHTML = `<div class="cart-empty"><div class="empty-icon">${ICONS.bag}</div>Your bag is empty.<br>Let's find something you'll love.</div>`;
    cartSubtotalEl.textContent = currency(0);
    return;
  }

  let subtotal = 0;
  cartItemsEl.innerHTML = ids.map(id => {
    const p = PRODUCTS.find(p => p.id === Number(id));
    const qty = state.cart[id];
    subtotal += p.price * qty;
    return `
      <div class="cart-item">
        <div class="cart-item-media" style="background:${p.bg}"><span class="product-initial">${initial(p.name)}</span></div>
        <div class="cart-item-info">
          <div class="name">${p.name}</div>
          <div class="cat">${p.cat}</div>
          <div class="qty-row">
            <button class="qty-btn" data-dec="${p.id}">−</button>
            <span>${qty}</span>
            <button class="qty-btn" data-inc="${p.id}">+</button>
          </div>
        </div>
        <div>
          <div class="cart-item-price">${currency(p.price * qty)}</div>
          <button class="cart-item-remove" data-remove="${p.id}">Remove</button>
        </div>
      </div>
    `;
  }).join('');
  cartSubtotalEl.textContent = currency(subtotal);
}

function renderWishlist() {
  const ids = [...state.wishlist];
  setCount(wishCountEl, ids.length);

  if (ids.length === 0) {
    wishItemsEl.innerHTML = `<div class="cart-empty"><div class="empty-icon">${ICONS.heart}</div>Your wishlist is empty.<br>Tap the heart on any piece to save it.</div>`;
    return;
  }

  wishItemsEl.innerHTML = ids.map(id => {
    const p = PRODUCTS.find(prod => prod.id === id);
    return `
      <div class="cart-item">
        <div class="cart-item-media" style="background:${p.bg}"><span class="product-initial">${initial(p.name)}</span></div>
        <div class="cart-item-info">
          <div class="name">${p.name}</div>
          <div class="cat">${p.cat}</div>
          <button class="add-btn" data-wish-add="${p.id}" style="margin-top:0.5rem">Add to Bag</button>
        </div>
        <div>
          <div class="cart-item-price">${currency(p.price)}</div>
          <button class="cart-item-remove" data-wish-remove="${p.id}">Remove</button>
        </div>
      </div>
    `;
  }).join('');
}

cartItemsEl.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  const rem = e.target.closest('[data-remove]');
  if (inc) changeQty(Number(inc.dataset.inc), 1);
  if (dec) changeQty(Number(dec.dataset.dec), -1);
  if (rem) removeFromCart(Number(rem.dataset.remove));
});

wishItemsEl.addEventListener('click', (e) => {
  const add = e.target.closest('[data-wish-add]');
  const rem = e.target.closest('[data-wish-remove]');
  if (add) {
    addToCart(Number(add.dataset.wishAdd));
    renderGrid();
  }
  if (rem) {
    state.wishlist.delete(Number(rem.dataset.wishRemove));
    renderWishlist();
    renderGrid();
    showToast('Removed from wishlist');
  }
});

function closeDrawers() {
  cartDrawer.classList.remove('open');
  wishDrawer.classList.remove('open');
  overlay.classList.remove('open');
}

function openCart() {
  wishDrawer.classList.remove('open');
  cartDrawer.classList.add('open');
  overlay.classList.add('open');
}

function openWish() {
  cartDrawer.classList.remove('open');
  wishDrawer.classList.add('open');
  overlay.classList.add('open');
}

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeDrawers);
document.getElementById('wishToggle').addEventListener('click', openWish);
document.getElementById('wishClose').addEventListener('click', closeDrawers);
overlay.addEventListener('click', closeDrawers);

let toastTimer;
function showToast(msg) {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('You\'re on the list — welcome!');
    e.target.reset();
  });
}
const brandTrack = document.getElementById('brandTrack');
const brandPrev = document.getElementById('brandPrev');
const brandNext = document.getElementById('brandNext');

function updateBrandNav() {
  if (!brandTrack) return;
  const maxScroll = brandTrack.scrollWidth - brandTrack.clientWidth;
  brandPrev.disabled = brandTrack.scrollLeft <= 4;
  brandNext.disabled = brandTrack.scrollLeft >= maxScroll - 4;
}

function scrollBrands(direction) {
  const amount = Math.max(brandTrack.clientWidth * 0.7, 200);
  brandTrack.scrollBy({ left: direction * amount, behavior: 'smooth' });
}

if (brandTrack) {
  brandPrev.addEventListener('click', () => scrollBrands(-1));
  brandNext.addEventListener('click', () => scrollBrands(1));
  brandTrack.addEventListener('scroll', updateBrandNav, { passive: true });
  window.addEventListener('resize', updateBrandNav);
  updateBrandNav();
}

if (initialCat) {
  chips.forEach(c => c.classList.toggle('active', c.dataset.cat === state.cat));
  catCards.forEach(c => c.classList.toggle('active', c.dataset.cat === state.cat));
}

document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
  const toggle = dropdown.querySelector('.nav-dropdown-toggle');
  const menu = dropdown.querySelector('.nav-dropdown-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !dropdown.classList.contains('is-open');
    document.querySelectorAll('.nav-dropdown.is-open').forEach(d => {
      d.classList.remove('is-open');
      const t = d.querySelector('.nav-dropdown-toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
    dropdown.classList.toggle('is-open', willOpen);
    toggle.setAttribute('aria-expanded', String(willOpen));
  });

  menu.querySelectorAll('.nav-dropdown-links a').forEach(link => {
    const url = new URL(link.href, window.location.href);
    const cat = url.searchParams.get('cat') || 'all';
    const onShop = window.location.pathname.endsWith('shop.html');
    if (onShop && cat === state.cat) link.classList.add('is-active');
  });
});

document.addEventListener('click', () => {
  document.querySelectorAll('.nav-dropdown.is-open').forEach(d => {
    d.classList.remove('is-open');
    const t = d.querySelector('.nav-dropdown-toggle');
    if (t) t.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  document.querySelectorAll('.nav-dropdown.is-open').forEach(d => {
    d.classList.remove('is-open');
    const t = d.querySelector('.nav-dropdown-toggle');
    if (t) {
      t.setAttribute('aria-expanded', 'false');
      t.focus();
    }
  });
});

renderGrid();
renderCart();
renderWishlist();
