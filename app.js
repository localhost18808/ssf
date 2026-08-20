var allProducts = window.SSFData ? window.SSFData.allProducts : [];

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
  catch { return fallback; }
};
const state = {
  cart: read('ssf-cart', []),
  wishlist: read('ssf-wishlist', [])
};
const money = value => `৳${Number(value).toLocaleString()}`;
const fallbackImage = label => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450"><rect width="600" height="450" fill="#0a0a0a"/><path d="M150 230c90-100 210-100 300 0-90 100-210 100-300 0Z" fill="#e50914"/><circle cx="375" cy="205" r="10" fill="#fff"/><path d="M150 230 75 175v110Z" fill="#ff1e2d"/><text x="300" y="365" text-anchor="middle" fill="#fff" font-family="Arial" font-size="27" font-weight="700">${label}</text></svg>`)}`;
const notify = (message, type = 'success') => {
  const el = document.createElement('div');
  el.textContent = message;
  el.setAttribute('role', 'status');
  el.style.cssText = `position:fixed;right:16px;bottom:84px;z-index:3000;padding:12px 16px;border-radius:8px;background:#${type === 'error' ? 'e50914' : '0a0a0a'};color:#fff;font-weight:700;box-shadow:0 8px 24px #0002`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2800);
};
const persist = () => {
  localStorage.setItem('ssf-cart', JSON.stringify(state.cart));
  localStorage.setItem('ssf-wishlist', JSON.stringify(state.wishlist));
};
const cartCount = () => state.cart.reduce((sum, item) => sum + item.quantity, 0);
function updateCartCount() {
  document.querySelectorAll('.cart-count, .cart-count-badge').forEach(el => {
    el.textContent = cartCount();
    if (el.classList.contains('cart-count-badge')) el.style.display = cartCount() ? 'flex' : 'none';
  });
  const wishBadge = document.querySelector('.icon-badge');
  if (wishBadge) wishBadge.textContent = state.wishlist.length;
}
function renderWishlist() {
  const wished = state.wishlist.map(item => item.id);
  const products = allProducts.filter(item => wished.includes(item.id));
  if (!products.length) return notify('Your wishlist is empty', 'error');
  closeModal('accountModal');
  document.getElementById('productsGrid')?.scrollIntoView({ behavior: 'smooth' });
  renderProducts(products);
  notify(`Showing ${products.length} wishlist item${products.length === 1 ? '' : 's'}`);
}
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.style.display = 'grid'; document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.style.display = 'none'; document.body.style.overflow = ''; }
}
function addToCart(productId, weight) {
  const product = allProducts.find(item => item.id === productId);
  if (!product || product.stock < 1) return notify('This product is out of stock', 'error');
  const id = `${productId}-${weight}`;
  const existing = state.cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else state.cart.push({ id, productId, name: product.name, price: product.price, weight, quantity: 1, image: product.image });
  persist(); updateCartCount(); notify(`${product.name} added to cart`);
}
function renderProducts(products = allProducts) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const count = document.getElementById('productCount');
  if (count) count.textContent = products.length;
  grid.innerHTML = products.length ? products.map(product => {
    const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    const wished = state.wishlist.some(item => item.id === product.id);
    return `<article class="product-card">
      <div class="product-image-wrapper"><img src="${fallbackImage(product.name)}" data-source="${product.image}" alt="${product.name}" loading="lazy"><span class="product-badge">${product.type}</span>${discount ? `<span class="product-sale">-${discount}%</span>` : ''}
      <button class="product-wishlist ${wished ? 'active' : ''}" data-wishlist="${product.id}" aria-label="Toggle wishlist"><i class="${wished ? 'fas' : 'far'} fa-heart"></i></button>
      <button class="product-quick" data-quick-view="${product.id}" aria-label="Quick view"><i class="fas fa-expand"></i></button></div>
      <div class="product-info"><div class="product-card-heading"><div><h3 class="product-name">${product.name}</h3><p class="product-description">${product.description}</p></div><span class="product-rating-pill">★ ${product.rating}</span></div><p class="product-origin"><i class="fas fa-map-marker-alt"></i> ${product.origin}</p>
      <div class="product-weight-selector" data-product-id="${product.id}">${product.weights.map((w, index) => `<button class="weight-option ${index === 0 ? 'active' : ''}" data-weight="${w}">${w}</button>`).join('')}</div>
      <div class="product-pricing"><span class="product-price">${money(product.price)}</span>${product.originalPrice ? `<span class="product-original-price">${money(product.originalPrice)}</span><span class="product-discount">-${discount}%</span>` : ''}</div>
      <div class="product-rating"><span class="stars">${'★'.repeat(Math.floor(product.rating))}</span><span class="review-count">${product.reviews} reviews</span></div><p class="product-stock"><i class="fas fa-circle"></i> ${product.stock > 10 ? 'In stock' : `Only ${product.stock} left`}</p>
      <div class="product-actions"><button class="btn-quick-view" data-quick-view="${product.id}">View details</button><button class="btn-add-cart" data-add-cart="${product.id}"><i class="fas fa-plus"></i> Add to cart</button></div></div></article>`;
  }).join('') : '<p style="grid-column:1/-1;text-align:center;padding:50px;color:var(--muted)">No products found. Try another search.</p>';
}
function renderCart() {
  const items = document.getElementById('cartItems');
  const total = document.getElementById('cartTotal');
  if (!items || !total) return;
  items.innerHTML = state.cart.length ? state.cart.map(item => `<div class="cart-item" style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);align-items:center">
    <img src="${item.image}" alt="${item.name}" style="width:60px;height:60px;object-fit:cover;border-radius:7px"><div style="flex:1"><strong>${item.name}</strong><small style="display:block;color:var(--muted)">${item.weight} · ${money(item.price)}</small></div>
    <div><button data-decrease="${item.id}" aria-label="Decrease quantity">−</button><span style="padding:0 8px">${item.quantity}</span><button data-increase="${item.id}" aria-label="Increase quantity">+</button></div><button data-remove="${item.id}" aria-label="Remove item">×</button></div>`).join('') : '<p class="empty-cart">Your cart is empty.</p>';
  total.textContent = money(state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0));
  const pageItems = document.getElementById('cartPageItems');
  const pageTotal = document.getElementById('cartPageTotal');
  if (pageItems) pageItems.innerHTML = items.innerHTML;
  if (pageTotal) pageTotal.textContent = total.textContent;
}
function showPage(page) {
  document.body.classList.toggle('page-cart', page === 'cart');
  document.body.classList.toggle('page-account', page === 'account');
  document.querySelectorAll('.bottom-nav-item').forEach(item => item.classList.toggle('active', item.dataset.nav === page));
  if (page === 'cart') renderCart();
  if (page === 'account') {
    const user = read('ssf-user', {});
    const email = document.getElementById('accountPageEmail');
    const intro = document.getElementById('accountPageIntro');
    if (email) email.textContent = user.email || 'Guest shopper';
    if (intro) intro.textContent = user.email ? 'Your SSF account is ready.' : 'Sign in to view your orders, wishlist, and saved details.';
  }
  window.scrollTo(0, 0);
}
function showFishCatalog(filter) {
  showPage('home');
  document.querySelectorAll('.fish-filter').forEach(button => button.classList.toggle('active', button.dataset.fishFilter === filter));
  const products = filter === 'all' ? allProducts : allProducts.filter(product => product.type === filter);
  renderProducts(products);
  document.getElementById('fish')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function showQuickView(id) {
  const product = allProducts.find(item => item.id === id);
  const modal = document.getElementById('quickViewModal');
  if (!product || !modal) return;
  modal.innerHTML = `<div class="modal-content"><div class="modal-header"><h3>${product.name}</h3><button class="modal-close" data-close="quickViewModal">&times;</button></div><div class="quick-view-body"><img src="${product.image}" alt="${product.name}"><div><p>${product.description}</p><p class="quick-view-price">${money(product.price)}</p><p class="quick-view-stock">${product.stock} in stock</p><button class="btn btn-primary" data-add-cart="${product.id}">Add to cart</button></div></div></div>`;
  openModal('quickViewModal');
}
function toggleAuthForm() {
  const login = document.getElementById('loginForm');
  const register = document.getElementById('registerForm');
  const title = document.getElementById('authTitle');
  const registering = register.style.display === 'none';
  login.style.display = registering ? 'none' : 'block';
  register.style.display = registering ? 'block' : 'none';
  title.textContent = registering ? 'Register' : 'Login';
}
window.closeModal = closeModal;
window.toggleAuthForm = toggleAuthForm;
window.openModal = openModal;
document.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement) event.target.src = fallbackImage(event.target.alt || 'SSF');
  }, true);
  document.querySelectorAll('img').forEach(image => {
    if (image.complete && image.naturalWidth === 0) image.src = fallbackImage(image.alt || 'SSF');
  });
  renderProducts(); updateCartCount();
  document.querySelectorAll('img[src*="via.placeholder.com"]').forEach(image => { image.src = fallbackImage(image.alt || 'SSF'); });
  document.addEventListener('click', event => {
    const target = event.target.closest('button, a, .category-card, [data-menu-trigger]');
    if (!target) return;
    if (target.dataset.addCart) {
      const selector = document.querySelector(`[data-product-id="${target.dataset.addCart}"]`);
      addToCart(Number(target.dataset.addCart), selector?.querySelector('.active')?.dataset.weight || '1kg');
    }
    if (target.dataset.quickView) showQuickView(Number(target.dataset.quickView));
    if (target.dataset.wishlist) {
      const id = Number(target.dataset.wishlist);
      const product = allProducts.find(item => item.id === id);
      state.wishlist = state.wishlist.some(item => item.id === id) ? state.wishlist.filter(item => item.id !== id) : state.wishlist.concat(product);
      persist(); updateCartCount(); renderProducts(document.getElementById('searchInput')?.value ? allProducts.filter(item => item.name.toLowerCase().includes(document.getElementById('searchInput').value.toLowerCase())) : allProducts);
    }
    if (target.dataset.close) closeModal(target.dataset.close);
    if (target.dataset.increase || target.dataset.decrease || target.dataset.remove) {
      const item = state.cart.find(entry => entry.id === (target.dataset.increase || target.dataset.decrease || target.dataset.remove));
      if (target.dataset.remove) state.cart = state.cart.filter(entry => entry.id !== target.dataset.remove);
      else if (item) item.quantity += target.dataset.increase ? 1 : -1;
      state.cart = state.cart.filter(entry => entry.quantity > 0); persist(); updateCartCount(); renderCart();
    }
    if (target.classList.contains('weight-option')) {
      target.parentElement.querySelectorAll('.weight-option').forEach(button => button.classList.remove('active')); target.classList.add('active');
    }
    if (target.classList.contains('cart-btn')) { renderCart(); openModal('cartModal'); }
    if (target.title === 'Account') {
      const user = read('ssf-user', {});
      if (user.email) { document.getElementById('accountEmail').textContent = user.email; openModal('accountModal'); }
      else openModal('authModal');
    }
    if (target.dataset.nav === 'cart') showPage('cart');
    if (target.dataset.nav === 'account') showPage('account');
    if (target.dataset.accountLogin !== undefined) openModal('authModal');
    if (target.dataset.checkout) {
      if (!state.cart.length) return notify('Your cart is empty', 'error');
      const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      document.getElementById('checkoutTotal').textContent = money(subtotal + 120);
      closeModal('cartModal'); openModal('checkoutModal');
    }
    if (target.dataset.pageCheckout) {
      if (!state.cart.length) return notify('Your cart is empty', 'error');
      const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      document.getElementById('checkoutTotal').textContent = money(subtotal + 120);
      openModal('checkoutModal');
    }
    if (target.dataset.wishlistOpen !== undefined) renderWishlist();
    if (target.dataset.notifications !== undefined) notify('You are all caught up. Fresh fish offers will appear here.');
    if (target.dataset.fishFilter) showFishCatalog(target.dataset.fishFilter);
    if (target.dataset.accountAction) notify(`${target.dataset.accountAction[0].toUpperCase()}${target.dataset.accountAction.slice(1)} will appear here after account setup.`);
    if (target.dataset.authSubmit) {
      const form = target.closest('#loginForm, #registerForm');
      const fields = form ? Array.prototype.slice.call(form.querySelectorAll('input')) : [];
      if (fields.some(field => !field.value.trim())) return notify('Please complete all fields', 'error');
      localStorage.setItem('ssf-user', JSON.stringify({ email: fields.find(field => field.type === 'email')?.value || '' }));
      closeModal('authModal'); notify('Welcome to SSF!');
    }
    if (target.classList.contains('hamburger-menu')) {
      document.getElementById('mobileDrawer')?.classList.toggle('active'); document.getElementById('mobileDrawerOverlay')?.classList.toggle('active');
    }
    if (target.closest('[data-menu-trigger]') && window.innerWidth <= 768) {
      document.getElementById('mobileDrawer')?.classList.toggle('active');
      document.getElementById('mobileDrawerOverlay')?.classList.toggle('active');
    }
    if (target.id === 'mobileDrawerOverlay') { document.getElementById('mobileDrawer')?.classList.remove('active'); target.classList.remove('active'); }
    if (target.classList.contains('category-card')) {
      const query = target.querySelector('h4')?.textContent.toLowerCase() || ''; const input = document.getElementById('searchInput'); if (input) input.value = query; renderProducts(allProducts.filter(item => `${item.name} ${item.description}`.toLowerCase().includes(query)));
    }
    if (target.classList.contains('voice-search')) {
      if ('webkitSpeechRecognition' in window) {
        const recognition = new window.webkitSpeechRecognition();
        recognition.onresult = event => { search.value = event.results[0][0].transcript; search.dispatchEvent(new Event('input')); };
        recognition.start();
      } else notify('Voice search is not supported in this browser', 'error');
    }
    if (target.classList.contains('suggestion-item')) {
      search.value = target.textContent.trim(); search.dispatchEvent(new Event('input')); document.getElementById('searchSuggestions').style.display = 'none';
    }
    if (target.classList.contains('location-btn')) notify('Delivery location: Dhaka');
    if (target.dataset.nav === 'home') { showPage('home'); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); }
    if (target.dataset.nav === 'shop') { showFishCatalog('all'); }
    if (target.matches('a[href^="#"]')) {
      const href = target.getAttribute('href');
      const destination = href && document.querySelector(href);
      if (destination) { event.preventDefault(); destination.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      else if (href && href !== '#') { event.preventDefault(); notify('This section is coming soon.'); }
      document.getElementById('mobileDrawer')?.classList.remove('active'); document.getElementById('mobileDrawerOverlay')?.classList.remove('active');
    }
  });
  document.querySelectorAll('.modal').forEach(modal => modal.addEventListener('click', event => { if (event.target === modal) closeModal(modal.id); }));
  document.getElementById('mobileDrawerOverlay')?.addEventListener('click', () => {
    document.getElementById('mobileDrawer')?.classList.remove('active');
    document.getElementById('mobileDrawerOverlay')?.classList.remove('active');
  });
  const search = document.getElementById('searchInput');
  search?.addEventListener('input', event => { const query = event.target.value.trim().toLowerCase(); renderProducts(query ? allProducts.filter(item => `${item.name} ${item.description} ${item.origin}`.toLowerCase().includes(query)) : allProducts); });
  search?.addEventListener('focus', () => { document.getElementById('searchSuggestions').style.display = 'block'; });
  document.addEventListener('click', event => { if (!event.target.closest('.search-bar-container')) { const suggestions = document.getElementById('searchSuggestions'); if (suggestions) suggestions.style.display = 'none'; } });
  document.getElementById('sortProducts')?.addEventListener('change', event => {
    const query = search?.value.trim().toLowerCase() || '';
    const filtered = allProducts.filter(item => !query || `${item.name} ${item.description} ${item.origin}`.toLowerCase().includes(query));
    const sorted = filtered.slice().sort((a, b) => event.target.value === 'price-low' ? a.price - b.price : event.target.value === 'price-high' ? b.price - a.price : event.target.value === 'rating' ? b.rating - a.rating : a.id - b.id);
    renderProducts(sorted);
  });
  document.querySelectorAll('[data-scroll-target]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.scrollTarget)?.scrollIntoView({ behavior: 'smooth' })));
  document.querySelector('.utility-link')?.addEventListener('click', event => { event.preventDefault(); openModal('authModal'); });
  document.querySelector('.newsletter-form')?.addEventListener('submit', event => { event.preventDefault(); const input = event.currentTarget.querySelector('input'); if (!input.value.trim() || !input.checkValidity()) return notify('Enter a valid email address', 'error'); notify('Thanks for subscribing!'); input.value = ''; });
  document.getElementById('checkoutForm')?.addEventListener('submit', event => {
    event.preventDefault();
    if (!state.cart.length) return notify('Your cart is empty', 'error');
    const orderId = `SSF${Date.now().toString().slice(-6)}`;
    state.cart = []; persist(); updateCartCount(); closeModal('checkoutModal');
    notify(`Order ${orderId} confirmed. Thank you!`);
  });
  document.querySelector('[data-offers]')?.addEventListener('click', () => document.getElementById('productsGrid')?.scrollIntoView({ behavior: 'smooth' }));
  let seconds = 8 * 60 * 60;
  const timer = document.getElementById('offerTimer');
  if (timer) setInterval(() => { seconds = seconds > 0 ? seconds - 1 : 8 * 60 * 60; const h = String(Math.floor(seconds / 3600)).padStart(2, '0'); const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0'); const s = String(seconds % 60).padStart(2, '0'); timer.textContent = `${h}:${m}:${s}`; }, 1000);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') document.querySelectorAll('.modal').forEach(modal => closeModal(modal.id)); if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search?.focus(); } });
  document.querySelector('[data-menu-trigger]')?.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && window.innerWidth <= 768) {
      event.preventDefault();
      document.querySelector('[data-menu-trigger]').click();
    }
  });
});
