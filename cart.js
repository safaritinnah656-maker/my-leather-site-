/* =========================================================
   CART
   ========================================================= */

function addToCart(category, item, qty, size) {
  const cart = AppState.getCart() || [];
  if (!item || !item.name || typeof qty !== 'number') return;

  const itemId = createCartItemId(category, item.name, size);
  const label = size ? item.name + ' (Size ' + size + ')' : item.name;

  const existing = cart.find(c => c.id === itemId);

  if (existing) {
    showToast(item.name + ' — quantity updated');
  } else {
    showToast('✓ ' + label + ' added to cart');
  }

  AppState.addCartItem(category, {
    name: item.name,
    price: item.price,
    image: item.image || '',
  }, qty, size);

  openCart();
}

function removeFromCart(itemId) {
  AppState.removeCartItem(itemId);
  updateCartUI();
}

function changeCartQty(itemId, delta) {
  AppState.changeCartItemQty(itemId, delta);
  updateCartUI();
}

function updateCartUI() {
  const cart = AppState.getCart() || [];
  const list = getEl('cart-list');

  if (list) {
    list.innerHTML = '';
    list.setAttribute('role', 'list');

    if (cart.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'cart-empty';
      empty.textContent = 'Your cart is empty.';
      list.appendChild(empty);
    } else {
      cart.forEach(item => {
        list.appendChild(buildCartRow(item));
      });
    }
  }

  const total = cart.reduce((sum, item) => sum + ((item.price || 0) * (item.qty || 0)), 0);
  const totalEl = getEl('cart-total');
  if (totalEl) totalEl.textContent = 'TOTAL: $' + total.toFixed(2);

  const countEl = getEl('cartCount');
  if (countEl) countEl.textContent = String(cart.reduce((sum, item) => sum + (item.qty || 0), 0));

  const orderOptions = getEl('orderOptions');
  const orderToggleBtn = getEl('orderToggleBtn');
  if (cart.length === 0) {
    if (orderOptions) orderOptions.classList.remove('active');
    if (orderToggleBtn) {
      orderToggleBtn.setAttribute('aria-expanded', 'false');
      orderToggleBtn.textContent = 'ORDER';
    }
  }
}

/* =========================================================
   CART UI RENDER
   ========================================================= */
function buildCartRow(item) {
  const row = document.createElement('div');
  row.className = 'cart-item-row';
  row.dataset.id = item.id;
  row.setAttribute('role', 'listitem');

  // ===== IMAGE (LEFT) =====
  const image = document.createElement('img');
  image.className = 'cart-item-image';
  image.src = item.image || ''; // make sure you store image in cart
  image.alt = item.label;

  // ===== INFO (MIDDLE) =====
  const info = document.createElement('div');
  info.className = 'cart-item-info';

  const name = document.createElement('div');
  name.className = 'cart-item-name';
  name.textContent = item.label;

  const size = document.createElement('div');
  size.className = 'cart-item-size';
  size.textContent = item.size ? 'Size ' + item.size : '';

  info.appendChild(name);
  info.appendChild(size);

  // ===== RIGHT SIDE (QTY + PRICE) =====
  const right = document.createElement('div');
  right.className = 'cart-item-right';

  // QTY
  const qtyWrap = document.createElement('div');
  qtyWrap.className = 'cart-item-qty';

  const decreaseBtn = document.createElement('button');
  decreaseBtn.type = 'button';
  decreaseBtn.dataset.id = item.id;
  decreaseBtn.dataset.delta = '-1';
  decreaseBtn.textContent = '←';
  decreaseBtn.setAttribute('aria-label', 'Decrease quantity');

  const qtyValue = document.createElement('span');
  qtyValue.className = 'quantity-value';
  qtyValue.textContent = item.qty;

  const increaseBtn = document.createElement('button');
  increaseBtn.type = 'button';
  increaseBtn.dataset.id = item.id;
  increaseBtn.dataset.delta = '1';
  increaseBtn.textContent = '→';
  increaseBtn.setAttribute('aria-label', 'Increase quantity');

  qtyWrap.appendChild(decreaseBtn);
  qtyWrap.appendChild(qtyValue);
  qtyWrap.appendChild(increaseBtn);

  // PRICE (UNDER QTY)
  const price = document.createElement('div');
  price.className = 'cart-item-price';
  price.textContent = '$' + (item.price * item.qty).toFixed(2);

  // REMOVE (small, subtle)
  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'remove-btn';
  removeBtn.dataset.id = item.id;
  removeBtn.textContent = '×';
  removeBtn.setAttribute('aria-label', 'Remove item from cart');

  right.appendChild(qtyWrap);
  right.appendChild(price);
  right.appendChild(removeBtn);

  // ===== ASSEMBLE =====
  row.appendChild(image);
  row.appendChild(info);
  row.appendChild(right);

  return row;
}

/* =========================================================
   CART EVENTS
   ========================================================= */

function attachCartListEvents() {
  const list = getEl('cart-list');
  if (!list) return;

  list.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const itemId = btn.dataset.id;
    if (!itemId) return;

    // ===== QUANTITY CHANGE =====
    if (btn.dataset.delta) {
      const delta = parseInt(btn.dataset.delta, 10);
      if (!isNaN(delta)) {
        changeCartQty(itemId, delta);
      }
      return;
    }

    // ===== REMOVE ITEM =====
    if (btn.classList.contains('remove-btn')) {
      removeFromCart(itemId);
      showToast('Item removed from cart');
      return;
    }
  });
}

/* =========================================================
   CART OPEN / CLOSE
   ========================================================= */

function openCart() {
  const overlay = getEl('overlay-bg');
  const sidebar = getEl('cart-sidebar');

  // CLOSE OTHER OVERLAYS (important for cleanliness)
  safeRemove('search-overlay', 'active');
  safeRemove('menu-overlay', 'active');

  if (overlay) {
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
  }

  if (sidebar) {
    sidebar.classList.add('active');
    sidebar.setAttribute('aria-hidden', 'false');
  }

  lockScroll();
  getEl('cartBtn')?.setAttribute('aria-expanded', 'true');
}

function closeCart() {
  const overlay = getEl('overlay-bg');
  const sidebar = getEl('cart-sidebar');

  if (overlay) {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
  }

  if (sidebar) {
    sidebar.classList.remove('active');
    sidebar.setAttribute('aria-hidden', 'true');
  }

  unlockScroll();
  getEl('cartBtn')?.setAttribute('aria-expanded', 'false');
}

/* =========================================================
   ORDER MESSAGE (CLEAN + PREMIUM)
   ========================================================= */

function buildOrderMessage() {
  const cart = AppState.getCart() || [];

  if (!cart.length) return '';

  const items = cart.map(c => {
    const lineTotal = (c.price * c.qty).toFixed(2);
    return `${c.qty}× ${c.label} — $${lineTotal}`;
  }).join('\n');

  const total = cart
    .reduce((s, c) => s + ((c.price || 0) * (c.qty || 0)), 0)
    .toFixed(2);

  return `Hello, I’d like to place an order:

${items}

TOTAL: $${total}

Thank you.`;
}

/* =========================================================
   CHECKOUT ACTIONS
   ========================================================= */

function checkoutWhatsApp() {
  const cart = AppState.getCart() || [];

  if (!cart.length) {
    showToast('Cart is empty. Add items first.');
    return;
  }

  const message = buildOrderMessage();

  window.open(
    'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message),
    '_blank',
    'noopener,noreferrer'
  );
}

function checkoutEmail() {
  const cart = AppState.getCart() || [];

  if (!cart.length) {
    showToast('Cart is empty. Add items first.');
    return;
  }

  const message = buildOrderMessage();

  window.location.href =
    'mailto:' + EMAIL +
    '?subject=' + encodeURIComponent('Order Request') +
    '&body=' + encodeURIComponent(message);
}

function payOnline() {
  const cart = AppState.getCart() || [];

  if (!cart.length) {
    showToast('Cart is empty. Add items first.');
    return;
  }

  // placeholder (clean UX)
  showToast('Online payment coming soon. Use WhatsApp or Email for now.');
}