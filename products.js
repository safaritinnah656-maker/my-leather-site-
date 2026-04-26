/* =========================================================
   PRODUCT DATA
   ========================================================= */

// Safe key helper for case-insensitive access
function safeKey(str) {
  return (str || '').toLowerCase().trim();
}

// Slugify helper
function slugify(text) {
  return (text || '')
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

(function() {
  'use strict';
  if (typeof window === 'undefined') return;

  // PRODUCTS fallback
  if (!window.PRODUCTS) {
    window.PRODUCTS = {
      shoes: [],
      bags: [],
      belts: [],
      wallets: [],
      jewelry: [],
      travel: [],
      briefcases: [],
      craft: [],
      heritage: [],
      atelier: [],
      aesthetics: [],
      home: []
    };
  }

})();

const PRODUCTS = {
  shoes: [
    { name: 'Classic Oxford', price: 80, photo: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Running Shoe', price: 60, photo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Slip-On', price: 65, photo: 'https://images.unsplash.com/photo-1515091943-9d5c0ad475af?auto=format&fit=crop&w=400&h=400&q=80' },
  ],

  belts: [
    { name: 'Dog Collar', price: 40, photo: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Slim Belt', price: 45, photo: 'https://images.unsplash.com/photo-1619741497869-a6c6c0df31d0?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Wide Belt', price: 65, photo: 'https://images.unsplash.com/photo-1583394293214-0bded42dce01?auto=format&fit=crop&w=400&h=400&q=80' },
  ],

  jewelry: [
    { name: 'Silver Bracelet', price: 120, photo: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Cufflinks', price: 70, photo: 'https://images.unsplash.com/photo-1561828995-aa79a2db86dd?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Pendant', price: 60, photo: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&h=400&q=80' },
  ],

  travel: [
    { name: 'Travel Bag', price: 90, photo: 'https://images.unsplash.com/photo-1520975922284-9e0ce8272f4c?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Toiletry Bag', price: 35, photo: 'https://images.unsplash.com/photo-1585386959984-a41552231658?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Neck Pillow', price: 25, photo: 'https://images.unsplash.com/photo-1587467512961-120760940315?auto=format&fit=crop&w=400&h=400&q=80' },
  ],
  bags: [
    { name: 'Messenger Bag', price: 120, photo: 'https://images.unsplash.com/photo-1590874103328-572d316082be?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Tuscany Tote', price: 140, photo: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Convertible Backpack', price: 160, photo: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&h=400&q=80' },
  ],
  briefcases: [
    { name: 'Executive Briefcase', price: 250, photo: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Leather Portfolio', price: 180, photo: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Slim Document Case', price: 135, photo: 'https://images.unsplash.com/photo-1555529771-3bfa4f739d20?auto=format&fit=crop&w=400&h=400&q=80' },
  ],
  wallets: [
    { name: 'Slim Wallet', price: 40, photo: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Leather Cardholder', price: 30, photo: 'https://images.unsplash.com/photo-1518546305928-0e2e8496b4fd?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Zip Wallet', price: 55, photo: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&h=400&q=80' },
  ],
  craft: [
    { name: 'Artisan Keychain', price: 15, photo: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Handstitched Card Sleeve', price: 35, photo: 'https://images.unsplash.com/photo-1504450752153-6b5b690fbe7a?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Custom Leather Patch', price: 20, photo: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&h=400&q=80' },
  ],
  heritage: [
    { name: 'Vintage Belt', price: 70, photo: 'https://images.unsplash.com/photo-1580698363969-cf13bfa84944?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Classic Wallet', price: 65, photo: 'https://images.unsplash.com/photo-1534349762913-961820a76fb3?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Heritage Satchel', price: 180, photo: 'https://images.unsplash.com/photo-1496808421086-20ccd34b9f0c?auto=format&fit=crop&w=400&h=400&q=80' },
  ],
  atelier: [
    { name: 'Bespoke Clutch', price: 220, photo: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Handcrafted Belt', price: 90, photo: 'https://images.unsplash.com/photo-1495121605193-b116b5b9c5d1?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Luxury Pouch', price: 80, photo: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&h=400&q=80' },
  ],
  aesthetics: [
    { name: 'Minimalist Wallet', price: 50, photo: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Sculpted Leather Cuff', price: 95, photo: 'https://images.unsplash.com/photo-1560841936-3f2838c5f5d6?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Statement Key Ring', price: 28, photo: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=400&h=400&q=80' },
  ],
  home: [
    { name: 'Leather Desk Tray', price: 75, photo: 'https://images.unsplash.com/photo-1524590428260-0f5c8b2397b9?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Handcrafted Coasters', price: 50, photo: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&h=400&q=80' },
    { name: 'Signature Candle Holder', price: 65, photo: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&h=400&q=80' },
  ]
};

/* Add IDs to products */
Object.keys(PRODUCTS).forEach(category => {
  PRODUCTS[category].forEach(product => {
    product.id = safeKey(category) + '|' + slugify(product.name);
  });
});

/* =========================================================
   GALLERY
   ========================================================= */
function renderGallery(items, category) {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;

  if (!Array.isArray(items) || items.length === 0) {
    gallery.replaceChildren();
    return;
  }

  const normalizedCategory = safeKey(category);
  gallery.replaceChildren();
  items.forEach(item => {
    gallery.appendChild(buildProductCard(item, normalizedCategory));
  });
}

/* =========================================================
   PRODUCT CARD
   ========================================================= */
function buildProductCard(item, category) {
  const normalizedCategory = safeKey(category);
  const sizeType = getSizeType(normalizedCategory);
  const inWishlist =
  typeof AppState !== 'undefined' &&
  typeof AppState.isLiked === 'function' &&
  AppState.isLiked(item.id);

  const card = document.createElement('div');
  card.className = 'item-container';
  card.dataset.itemName = item.name;
  card.dataset.itemCategory = normalizedCategory;
  card.dataset.itemPrice = item.price;

  // MAIN CARD
  const cardMain = document.createElement('div');
  cardMain.className = 'card-main';

  // IMAGE SLOT
  const pSlot = document.createElement('div');
  pSlot.className = 'p-slot';

  const img = document.createElement('img');
  img.src = item.photo;
  img.alt = item.name;
  img.loading = 'lazy';
  img.style.cursor = 'pointer';
  img.addEventListener('click', function () {
    if (typeof openImageModal === 'function') {
      openImageModal(item.photo);
    }
  });
  pSlot.appendChild(img);

  const favBtn = document.createElement('button');
  favBtn.type = 'button';
  favBtn.className = 'fav-btn';
  favBtn.textContent = inWishlist ? '♥' : '♡';
  favBtn.setAttribute('aria-label', inWishlist ? 'Remove from wishlist' : 'Add to wishlist');
  pSlot.appendChild(favBtn);

  cardMain.appendChild(pSlot);

  // PRODUCT INFO
  const infoBlock = document.createElement('div');
  infoBlock.className = 'info-block';

  // NAME
  const productName = document.createElement('h3');
  productName.className = 'product-name';
  productName.textContent = item.name;
  infoBlock.appendChild(productName);

  // PRICE + BUTTON ROW
  const bottomRow = document.createElement('div');
  bottomRow.className = 'bottom-row';

  const price = document.createElement('p');
  price.className = 'price';
  price.textContent = '$' + item.price.toFixed(2);
  bottomRow.appendChild(price);

  const viewOptionsBtn = document.createElement('button');
  viewOptionsBtn.type = 'button';
  viewOptionsBtn.className = 'view-options-btn';
  viewOptionsBtn.textContent = 'OPTIONS';
  viewOptionsBtn.setAttribute('aria-label', 'View options for ' + item.name);
  bottomRow.appendChild(viewOptionsBtn);

  infoBlock.appendChild(bottomRow);
  cardMain.appendChild(infoBlock);
  card.appendChild(cardMain);

  // OPTIONS PANEL
  const cardOptions = document.createElement('div');
  cardOptions.className = 'options-panel';

  // TOP SECTION (SIZE + QUANTITY)
  const optionsTop = document.createElement('div');
  optionsTop.className = 'options-top';

  if (sizeType !== 'none') {
    const sizeGroup = document.createElement('div');
    sizeGroup.className = 'option-group';

    const sizeLabel = document.createElement('div');
    sizeLabel.className = 'option-label';
    sizeLabel.textContent = 'SIZE';
    sizeGroup.appendChild(sizeLabel);

    if (sizeType === 'couples') {
      const maleGroup = document.createElement('div');
      maleGroup.className = 'option-subgroup';
      const maleLabel = document.createElement('div');
      maleLabel.className = 'option-label';
      maleLabel.textContent = 'MALE';
      const maleSelect = document.createElement('select');
      maleSelect.className = 'option-select size-select male-size-select';
      maleSelect.setAttribute('aria-label', 'Select male size');
      const maleDefault = document.createElement('option');
      maleDefault.value = '';
      maleDefault.textContent = 'MALE';
      maleSelect.appendChild(maleDefault);
      for (let maleSize = 30; maleSize <= 49; maleSize += 1) {
        const maleOpt = document.createElement('option');
        maleOpt.value = maleSize;
        maleOpt.textContent = maleSize;
        maleSelect.appendChild(maleOpt);
      }
      maleGroup.appendChild(maleLabel);
      maleGroup.appendChild(maleSelect);

      const ladyGroup = document.createElement('div');
      ladyGroup.className = 'option-subgroup';
      const ladyLabel = document.createElement('div');
      ladyLabel.className = 'option-label';
      ladyLabel.textContent = 'LADY';
      const ladySelect = document.createElement('select');
      ladySelect.className = 'option-select size-select lady-size-select';
      ladySelect.setAttribute('aria-label', 'Select lady size');
      const ladyDefault = document.createElement('option');
      ladyDefault.value = '';
      ladyDefault.textContent = 'LADY';
      ladySelect.appendChild(ladyDefault);
      for (let ladySize = 30; ladySize <= 49; ladySize += 1) {
        const ladyOpt = document.createElement('option');
        ladyOpt.value = ladySize;
        ladyOpt.textContent = ladySize;
        ladySelect.appendChild(ladyOpt);
      }
      ladyGroup.appendChild(ladyLabel);
      ladyGroup.appendChild(ladySelect);

      sizeGroup.appendChild(maleGroup);
      sizeGroup.appendChild(ladyGroup);
    } else {
      const sizeSelect = document.createElement('select');
      sizeSelect.className = 'option-select size-select';
      sizeSelect.setAttribute('aria-label', 'Choose size');
      const defaultOption = document.createElement('option');
      defaultOption.value = '';
      defaultOption.textContent = 'Choose';
      sizeSelect.appendChild(defaultOption);
      const sizes = sizeType === 'shoes' ? [38,39,40,41,42,43] : ['S','M','L','XL'];
      sizes.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s;
        opt.textContent = s;
        sizeSelect.appendChild(opt);
      });
      sizeGroup.appendChild(sizeSelect);
    }

    optionsTop.appendChild(sizeGroup);
  }

  const qtyGroup = document.createElement('div');
  qtyGroup.className = 'option-group';
  const qtyLabel = document.createElement('div');
  qtyLabel.className = 'option-label';
  qtyLabel.textContent = 'Quantity';
  const qtyContainer = document.createElement('div');
  qtyContainer.className = 'quantity-container';
  const decreaseBtn = document.createElement('button');
  decreaseBtn.type = 'button';
  decreaseBtn.className = 'qty-btn';
  decreaseBtn.dataset.delta = '-1';
  decreaseBtn.textContent = '−';
  decreaseBtn.setAttribute('aria-label', 'Decrease quantity');
  const qtyValue = document.createElement('span');
  qtyValue.className = 'quantity-value';
  qtyValue.textContent = '1';
  const increaseBtn = document.createElement('button');
  increaseBtn.type = 'button';
  increaseBtn.className = 'qty-btn';
  increaseBtn.dataset.delta = '1';
  increaseBtn.textContent = '+';
  increaseBtn.setAttribute('aria-label', 'Increase quantity');
  qtyContainer.appendChild(decreaseBtn);
  qtyContainer.appendChild(qtyValue);
  qtyContainer.appendChild(increaseBtn);
  qtyGroup.appendChild(qtyLabel);
  qtyGroup.appendChild(qtyContainer);
  optionsTop.appendChild(qtyGroup);

  cardOptions.appendChild(optionsTop);

  // BOTTOM SECTION (BUTTONS)
  const optionsBottom = document.createElement('div');
  optionsBottom.className = 'options-bottom';

  const addCartBtn = document.createElement('button');
  addCartBtn.type = 'button';
  addCartBtn.className = 'option-btn add-cart-btn';
  addCartBtn.textContent = 'Add to Cart';
  addCartBtn.setAttribute('aria-label', 'Add ' + item.name + ' to cart');
  optionsBottom.appendChild(addCartBtn);

  cardOptions.appendChild(optionsBottom);

  card.appendChild(cardOptions);

  return card;
}

/* =========================================================
   NO RESULTS — search landed here
   Path: query -> renderSearchResults -> renderNoResults -> buildNoResults
   ========================================================= */
function buildNoResults(query) {
  const wrapper = document.createElement('div');
  wrapper.className = 'no-items-container';

  const image = document.createElement('img');
  image.className = 'no-items-image';
  image.src = 'images/no-items.png';
  image.alt = 'Contact us for custom orders';
  image.loading = 'lazy';
  wrapper.appendChild(image);

  const buttonsContainer = document.createElement('div');
  buttonsContainer.className = 'no-items-grid';

  function createNoResultCard(title, toggleId, actionIdPrefix) {
    const card = document.createElement('div');
    card.className = 'no-items-card';

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'main-btn';
    const toggleClass = toggleId
      .replace(/([a-z])([A-Z])/g, '$1-$2')
      .toLowerCase();
    toggle.classList.add(toggleClass);
    toggle.textContent = title;
    toggle.setAttribute('aria-label', title);

    const actions = document.createElement('div');
    actions.className = 'sub-btns';
    actions.classList.add(actionIdPrefix.toLowerCase() + '-actions');

    const whatsapp = document.createElement('button');
    whatsapp.type = 'button';
    whatsapp.className = 'sub-btn';
    whatsapp.classList.add(actionIdPrefix.toLowerCase() + '-whatsapp-btn');
    whatsapp.textContent = 'WhatsApp';
    whatsapp.setAttribute('aria-label', title + ' via WhatsApp');

    const email = document.createElement('button');
    email.type = 'button';
    email.className = 'sub-btn';
    email.classList.add(actionIdPrefix.toLowerCase() + '-email-btn');
    email.textContent = 'Email';
    email.setAttribute('aria-label', title + ' via Email');

    actions.appendChild(whatsapp);
    actions.appendChild(email);
    card.appendChild(toggle);
    card.appendChild(actions);
    return card;
  }

  buttonsContainer.appendChild(createNoResultCard('Notify Me', 'notifyToggleBtn', 'notify'));
  buttonsContainer.appendChild(createNoResultCard('Make My Own', 'customToggleBtn', 'custom'));
  wrapper.appendChild(buttonsContainer);

  return wrapper;
}

function renderNoResults(query) {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;

  gallery.replaceChildren();
  gallery.appendChild(buildNoResults(query));
  gallery.dataset.lastQuery = query;

  const noItemsPanel = gallery.querySelector('.no-items-container');
  requestAnimationFrame(() => noItemsPanel?.classList.add('active'));
}

/* =========================================================
   SEARCH
   ========================================================= */
const runSearch = (query) => {
  const results = [];
  const q = normalizeText(query);

  Object.keys(PRODUCTS).forEach(cat => {
    const normalizedCat = safeKey(cat);

    if (normalizedCat.includes(q)) {
      PRODUCTS[cat].forEach(item => {
        results.push({ item, category: cat });
      });
    } else {
      PRODUCTS[cat].forEach(item => {
        if (normalizeText(item.name).includes(q)) {
          results.push({ item, category: cat });
        }
      });
    }
  });

  return results;
};

const renderSearchResults = (query) => {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;

  const results = runSearch(query);

  gallery.replaceChildren();
  gallery.dataset.lastQuery = query;

  if (results.length === 0) {
    gallery.appendChild(buildNoResults(query));
  } else {
    results.forEach(r => {
      const normalizedCategory = safeKey(r.category);
      gallery.appendChild(buildProductCard(r.item, normalizedCategory));
    });
  }
};

function performSearchFromHash(query) {
  if (!query) return;

  if (typeof closeAllOverlays === 'function') closeAllOverlays();
  safeRemove('back-button', 'hidden');

  navigateWith(() => {
    safeRemove('home', 'active');
    safeAdd('deep-dive', 'active');

    renderSearchResults(query);

    lockScroll();
    closeCart();
    safeRemove('search-overlay', 'active');
    makePageReady();
  });
}

function performSearch() {
  const input = getEl('search-input');
  if (!input) return;

  const query = input.value.trim();
  if (!query) {
    renderSearchResults('');
    return;
  }

  if (typeof closeAllOverlays === 'function') closeAllOverlays();
  safeRemove('back-button', 'hidden');

  navigateWith(() => {
    safeRemove('home', 'active');
    safeAdd('deep-dive', 'active');

    renderSearchResults(query);

    lockScroll();
    closeCart();
    makePageReady();
  }, { closeSearch: true });

  // Push to history for bookmarking and back button
  safePushState({ page: 'search', query: query }, '#search-' + encodeURIComponent(query));

  // Clear input field
  input.value = '';
}

window.PRODUCTS = PRODUCTS;