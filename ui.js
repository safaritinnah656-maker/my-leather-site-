(function() {
  'use strict';
  if (typeof window === 'undefined') return;

  // UI functions with fallbacks
  window.lockScroll = window.lockScroll || function() {
    if (window.scrollLockCount === undefined) window.scrollLockCount = 0;
    window.scrollLockCount++;
    if (window.scrollLockCount === 1) {
      window.scrollY = window.scrollY || 0;
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
      document.body.style.top = '-' + window.scrollY + 'px';
    }
  };

  window.unlockScroll = window.unlockScroll || function() {
    if (window.scrollLockCount === undefined) window.scrollLockCount = 0;
    if (window.scrollLockCount > 0) {
      window.scrollLockCount--;
      if (window.scrollLockCount === 0) {
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        document.body.style.top = '';
        window.scrollTo(0, window.scrollY || 0);
      }
    }
  };

  window.showToast = window.showToast || function(msg) {
    var toast = document.getElementById('toast');
    if (toast) {
      toast.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
    }
    console.log('Toast:', msg);
  };

  window.closeAllOverlays = window.closeAllOverlays || function() {
    if (window.closeAllOptions) window.closeAllOptions();
    if (window.closeOptionsModal) window.closeOptionsModal();
    if (window.closeImageModal) window.closeImageModal();
    if (window.closeMenu) window.closeMenu();
    var overlay = document.getElementById('overlay-bg');
    if (overlay) overlay.classList.remove('active');
    if (window.closeCart) window.closeCart();
  };

  window.closeAllOptions = window.closeAllOptions || function() {
    document.querySelectorAll('.item-container.options-active').forEach(el => el.classList.remove('options-active'));
  };

  window.closeOptionsModal = window.closeOptionsModal || function() {
    var modal = document.getElementById('options-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
    var overlay = document.getElementById('overlay-bg');
    if (overlay) overlay.classList.remove('active');
    if (window.unlockScroll) window.unlockScroll();
  };

  window.closeImageModal = window.closeImageModal || function() {
    var modal = document.getElementById('image-modal');
    if (modal) modal.classList.remove('active');
  };

  window.closeMenu = window.closeMenu || function() {
    var overlay = document.getElementById('overlay-bg');
    var menu = document.getElementById('menu-overlay');
    if (overlay) overlay.classList.remove('active');
    if (menu) menu.classList.remove('active');
    if (window.unlockScroll) window.unlockScroll();
  };

})();

let darkMode = document.documentElement.classList.contains('dark-mode');
let isFirstLoad = true;
let isNavigating = false;

const getEl = id => document.getElementById(id);
const safeAdd = (id, cls) => getEl(id)?.classList.add(cls);
const safeRemove = (id, cls) => getEl(id)?.classList.remove(cls);
const safeAttr = (id, name, value) => getEl(id)?.setAttribute(name, value);

// ✅ 1. Define closeAllOptions (also added to script.js)
function closeAllOptions() {
  document.querySelectorAll('.item-container.options-active')
    .forEach(el => el.classList.remove('options-active'));
}

const supportsHistory = () => {
  return typeof window !== 'undefined' &&
         window.history &&
         typeof window.history.pushState === 'function' &&
         typeof window.history.replaceState === 'function';
};

const safeReplaceState = url => {
  if (supportsHistory()) {
    window.history.replaceState(null, document.title, url);
  }
};
const safePushState = (data, url) => {
  if (supportsHistory()) {
    window.history.pushState(data, document.title, url);
  }
};

const applyTheme = () => {
  document.documentElement.classList.toggle('dark-mode', darkMode);
  const btn = getEl('themeToggle');
  if (!btn) return;

  btn.textContent = darkMode ? 'Light Mode' : 'Dark Mode';
  btn.setAttribute('aria-pressed', String(darkMode));
  updateLogo();
};

const toggleTheme = () => {
  darkMode = !darkMode;
  localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  applyTheme();
};

const updateLogo = () => {
  const logo = getEl('site-logo');
  if (!logo) return;

  const isDark = document.documentElement.classList.contains('dark-mode');
  logo.src = isDark
    ? 'images/logo-dark.png'
    : 'images/logo-light.png';
};

applyTheme();
const SEARCH_DELAY = 120;

const navigateWith = (callback) => {
  if (isNavigating) return;
  isNavigating = true;

  const transitionEl = getEl('page-transition');
  if (transitionEl) transitionEl.classList.add('active');

  setTimeout(() => {
    callback();
  }, 250);

  setTimeout(() => {
    if (transitionEl) transitionEl.classList.remove('active');
    isNavigating = false; // unlock
  }, 550);
};

const showHome = () => {
  // Ensure transient UI doesn't leak across pages.
  closeAllOverlays();

  safeAdd('back-button', 'hidden');

  navigateWith(() => {
    safeAdd('home', 'active');
    safeRemove('deep-dive', 'active');

    const gallery = document.getElementById('gallery');
    if (gallery) gallery.innerHTML = '';

    unlockScroll();
    closeCart();
    safeRemove('search-overlay', 'active');
    safeRemove('menu-overlay', 'active');

    if (
      !getEl('menu-overlay')?.classList.contains('active') &&
      !getEl('search-overlay')?.classList.contains('active') &&
      !getEl('cart-sidebar')?.classList.contains('active')
    ) {
      safeRemove('overlay-bg', 'active');
    }

    safeReplaceState(window.location.pathname);
    makePageReady();
  });
};

const makePageReady = () => {
  document.documentElement.classList.add('ready');
};

const CATEGORY_KEYS = {
  shoes: 'shoes',
  belts: 'belts',
  jewelry: 'jewelry',
  travel: 'travel',
  bags: 'bags',
  briefcases: 'briefcases',
  wallets: 'wallets',
  craft: 'craft',
  heritage: 'heritage',
  atelier: 'atelier',
  aesthetics: 'aesthetics',
  home: 'home'
};

const openCategory = (cat, pushState) => {
  // Ensure transient UI doesn't leak across pages.
  closeAllOverlays();

  if (!cat) {
    showHome();
    return;
  }

  const normalized = normalizeText(cat);
  const key = CATEGORY_KEYS[normalized];
  if (!key) {
    showHome();
    return;
  }

  const items = window.PRODUCTS[key] || [];
  safeRemove('back-button', 'hidden');

  navigateWith(() => {
    safeRemove('home', 'active');
    safeAdd('deep-dive', 'active');

    const gallery = document.getElementById('gallery');
    if (!gallery) {
      console.error('Gallery element not found in openCategory');
      return;
    }

    gallery.innerHTML = '';

    if (items.length) {
      renderGallery(items, key);
    } else {
      renderNoResults(cat);
    }

    const deepDive = getEl('deep-dive');
    if (deepDive) deepDive.scrollTop = 0;

    lockScroll();
    closeCart();
    safeRemove('search-overlay', 'active');
    makePageReady();
  });

  if (pushState) {
    safePushState({ page: 'category', category: key }, '#category-' + key);
  }
};


const openWishlist = () => {
  // Ensure transient UI doesn't leak across pages.
  closeAllOverlays();
  safeRemove('back-button', 'hidden');

  navigateWith(() => {
    safeRemove('home', 'active');
    safeAdd('deep-dive', 'active');

    const likedItems = [];

    Object.keys(window.PRODUCTS).forEach(cat => {
      window.PRODUCTS[cat].forEach(item => {
        if (AppState.isLiked(item.id)) {
          likedItems.push({ item, category: cat });
        }
      });
    });

    const gallery = document.getElementById('gallery');
    if (!gallery) return;

    gallery.innerHTML = '';

    if (likedItems.length === 0) {
      gallery.innerHTML = '<p style="text-align:center;padding:20px;color:var(--text-light);">No liked items yet.</p>';
    } else {
      likedItems.forEach(r => gallery.appendChild(buildProductCard(r.item, r.category)));
    }

    const deepDive = getEl('deep-dive');
    if (deepDive) deepDive.scrollTop = 0;

    lockScroll();
    closeCart();
    safeRemove('search-overlay', 'active');
    makePageReady();
  });

  safePushState({ page: 'liked' }, '#liked');
};

const closeAllOverlays = () => {
  closeAllOptions();
  closeOptionsModal();
  closeImageModal();
  closeMenu();

  safeRemove('search-overlay', 'active');
  if (
    !getEl('menu-overlay')?.classList.contains('active') &&
    !getEl('search-overlay')?.classList.contains('active')
  ) {
    safeRemove('overlay-bg', 'active');
  }

  safeAttr('searchBtn', 'aria-expanded', String(false));

  closeCart();
};

const openMenu = () => {
  safeAdd('menu-overlay', 'active');
  safeAdd('overlay-bg', 'active');
  lockScroll();
  safeAttr('menu-toggle', 'aria-expanded', String(true));
  safeAttr('overlay-bg', 'aria-hidden', String(false));
  getEl('menu-overlay')?.setAttribute('aria-hidden', String(false));
};

const closeMenu = () => {
  safeRemove('menu-overlay', 'active');
  
  if (
    !getEl('menu-overlay')?.classList.contains('active') &&
    !getEl('search-overlay')?.classList.contains('active')
  ) {
    safeRemove('overlay-bg', 'active');
  }

  if (
    !getEl('menu-overlay')?.classList.contains('active') &&
    !getEl('search-overlay')?.classList.contains('active') &&
    !getEl('cart-sidebar')?.classList.contains('active')
  ) {
    unlockScroll();
  }

  safeAttr('menu-toggle', 'aria-expanded', String(false));
  safeAttr('overlay-bg', 'aria-hidden', String(true));
  getEl('menu-overlay')?.setAttribute('aria-hidden', String(true));
};

const toggleWishlist = (productId, name, btn) => {
  const added = AppState.toggleLiked(productId);
  btn.textContent = added ? '♥' : '♡';
  btn.classList.toggle('active', added);
  showToast(added ? '★ ' + name + ' added to LIKED' : '☆ ' + name + ' removed from LIKED');
  updateLikedCount();
};

const updateLikedCount = () => {
  const el = getEl('likedCount');
  if (el) el.textContent = AppState.getLiked().length;
};

const openImageModal = src => {
  const modal = getEl('image-modal');
  const modalImage = getEl('modal-image');
  if (!modal || !modalImage) return;
  modalImage.src = src;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', String(false));
};

const closeImageModal = () => {
  getEl('image-modal')?.classList.remove('active');
  getEl('image-modal')?.setAttribute('aria-hidden', String(true));
};

const openOptionsModal = (item, category) => {
  const modal = getEl('options-modal');
  const content = getEl('optionsContent');

  if (!modal || !content) return;

  // build options panel INSIDE modal
  content.innerHTML = '';
  const optionsPanel = buildOptionsPanel(item, category);

  // store item data on the modal for add to cart
  modal.dataset.itemName = item.name;
  modal.dataset.itemCategory = category;
  modal.dataset.itemPrice = item.price;

  content.appendChild(optionsPanel);

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');

  safeAdd('overlay-bg', 'active');
  lockScroll();
};

const closeOptionsModal = () => {
  const modal = getEl('options-modal');
  if (!modal) return;

  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');

  safeRemove('overlay-bg', 'active');
  unlockScroll();
};

const toggleOptions = (clickedCard) => {
  document.querySelectorAll('.item-container.options-active')
    .forEach(card => {
      if (card !== clickedCard) {
        card.classList.remove('options-active');
      }
    });

  // toggle clicked one
  clickedCard.classList.toggle('options-active');
};


const buildOptionsPanel = (item, category) => {
  const normalizedCategory = safeKey(category);
  const sizeType = getSizeType(normalizedCategory);

  // OPTIONS PANEL
  const cardOptions = document.createElement('div');
  cardOptions.className = 'options-panel modal-options';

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

  return cardOptions;
};

let toastTimer = null;
const showToast = msg => {
  const el = getEl('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
};

let modalNotificationTimer = null;
const showModalNotification = msg => {
  const modal = getEl('options-modal');
  const optionsBox = modal?.querySelector('.options-box');
  if (!modal || !optionsBox) return;

  // Remove existing notification
  const old = optionsBox.querySelector('.modal-notification');
  if (old) old.remove();

  // Create new notification at top
  const notification = document.createElement('div');
  notification.className = 'modal-notification';
  notification.textContent = msg;
  
  // Insert at top of options-box
  optionsBox.insertBefore(notification, optionsBox.firstChild);

  // Auto-hide after 3 seconds
  if (modalNotificationTimer) clearTimeout(modalNotificationTimer);
  modalNotificationTimer = setTimeout(() => {
    notification.classList.add('fade-out');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
};

const attachHeaderEvents = () => {
  const header = document.querySelector('header');
  if (!header) return;
  header.addEventListener('click', e => {
    if (e.target.closest('#menu-toggle')) {
      openMenu();
    } else if (e.target.closest('#searchBtn')) {
      safeAdd('overlay-bg', 'active');
      safeAdd('search-overlay', 'active');
      lockScroll();
      safeAttr('searchBtn', 'aria-expanded', String(true));
      safeAttr('overlay-bg', 'aria-hidden', String(false));
      safeAttr('search-overlay', 'aria-hidden', String(false));
      setTimeout(() => getEl('search-input')?.focus(), 100);
    } else if (e.target.closest('#cartBtn')) {
      openCart();
    } else if (e.target.closest('#likedBtn')) {
      openWishlist();
    } else if (e.target.closest('#logoBtn')) {
      e.preventDefault();
      safeReplaceState(window.location.pathname);
      showHome();
    }
  });
  const overlayBg = getEl('overlay-bg');
  if (overlayBg) overlayBg.onclick = closeAllOverlays;
};

const attachCartEvents = () => {
  const cartSidebar = getEl('cart-sidebar');
  if (!cartSidebar) return;
  cartSidebar.addEventListener('click', e => {
    if (e.target.closest('#cartCloseBtn')) {
      closeCart();
    } else if (e.target.closest('#orderToggleBtn')) {
      const btn = e.target.closest('#orderToggleBtn');
      const orderOptions = getEl('orderOptions');
      if (!btn || !orderOptions) return;

      orderOptions.classList.toggle('active');
      const expanded = orderOptions.classList.contains('active');
      getEl('cart-footer')?.classList.toggle('order-open', expanded);

      btn.textContent = expanded ? 'HIDE ORDER' : 'ORDER';
      btn.setAttribute('aria-expanded', String(expanded));
      orderOptions.setAttribute('aria-hidden', String(!expanded));
    } else if (e.target.closest('#whatsappBtn')) {
      checkoutWhatsApp();
    } else if (e.target.closest('#emailBtn')) {
      checkoutEmail();
    } else if (e.target.closest('#payOnlineBtn')) {
      payOnline();
    }
  });
};

const attachMenuEvents = () => {
  const menuOverlay = getEl('menu-overlay');
  if (!menuOverlay) return;
  menuOverlay.addEventListener('click', e => {
    if (e.target.closest('#closeMenu')) {
      closeMenu();
    } else if (e.target.closest('#themeToggle')) {
      toggleTheme();
      closeMenu();
    } else if (e.target.closest('#whatsappContactBtn')) {
      window.open('https://wa.me/254768511708', '_blank');
      closeMenu();
    } else if (e.target.closest('#emailContactBtn')) {
      window.open('mailto:yurileather@yahoo.com', '_blank');
      closeMenu();
    } else if (e.target.closest('.menu-link')) {
      closeMenu();
    }
  });
};

const attachSearchEvents = () => {
  const searchOverlay = getEl('search-overlay');
  const input = getEl('search-input');

  if (!searchOverlay || !input) return;

  searchOverlay.addEventListener('click', e => {
    if (e.target.closest('#doSearchBtn')) {
      performSearch();
    } else if (e.target.closest('#closeSearch')) {
      safeRemove('search-overlay', 'active');
      if (
        !getEl('menu-overlay')?.classList.contains('active') &&
        !getEl('search-overlay')?.classList.contains('active')
      ) {
        safeRemove('overlay-bg', 'active');
      }
      if (
        !getEl('menu-overlay')?.classList.contains('active') &&
        !getEl('search-overlay')?.classList.contains('active') &&
        !getEl('cart-sidebar')?.classList.contains('active')
      ) {
        unlockScroll();
      }
      // Clear search input
      const searchInput = getEl('search-input');
      if (searchInput) searchInput.value = '';
      safeAttr('searchBtn', 'aria-expanded', String(false));
      safeAttr('overlay-bg', 'aria-hidden', String(true));
      safeAttr('search-overlay', 'aria-hidden', String(true));
    }
  });

  // ===== ENTER KEY SEARCH =====
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      performSearch();
    }
  });

  // ===== LIVE SEARCH (DEBOUNCED) =====
  let searchTimer;

  input.addEventListener('input', e => {
    clearTimeout(searchTimer);

    searchTimer = setTimeout(() => {
      const query = e.target.value.trim().toLowerCase();
      const gallery = document.getElementById('gallery');
      if (!gallery) return;

      if (!query) return; // ✅ FIRST — stop early

      gallery.innerHTML = ''; // ✅ ONLY clear when searching

      const results = [];

      Object.keys(window.PRODUCTS).forEach(cat => {
        window.PRODUCTS[cat].forEach(item => {
          if (item.name.toLowerCase().includes(query)) {
            results.push({ item, category: cat });
          }
        });
      });

      if (results.length === 0) {
        renderNoResults(query);
      } else {
        results.slice(0, 6).forEach(r => {
          gallery.appendChild(buildProductCard(r.item, r.category));
        });
      }

    }, SEARCH_DELAY);
  });
};


const attachModalEvents = () => {
  const imageModal = getEl('image-modal');
  if (!imageModal) return;

  imageModal.addEventListener('click', e => {
    if (e.target.closest('#modalCloseBtn') || e.target === imageModal) {
      closeImageModal();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeImageModal();
      closeAllOverlays();
    }
  });
};

const attachOptionsModalEvents = () => {
  const optionsModal = getEl('options-modal');
  if (!optionsModal) return;

  const handleModalClick = e => {
    if (e.target.closest('#optionsCloseBtn') || !e.target.closest('.options-box')) {
      closeOptionsModal();
      return;
    }

    // Handle Add to Cart button
    const addCartBtn = e.target.closest('.add-cart-btn');
    if (addCartBtn) {
      const itemName = optionsModal.dataset.itemName;
      const itemCategory = optionsModal.dataset.itemCategory;
      const itemPrice = Number(optionsModal.dataset.itemPrice);
      const item = { name: itemName, price: itemPrice };

      const sizeType = getSizeType(safeKey(itemCategory));
      let size = null;
      if (sizeType === 'couples') {
        const maleSize = optionsModal.querySelector('.male-size-select')?.value || '';
        const ladySize = optionsModal.querySelector('.lady-size-select')?.value || '';
        if (!maleSize || !ladySize) {
          showToast('Please select both MALE and LADY sizes');
          return;
        }
        size = `MALE ${maleSize} / LADY ${ladySize}`;
      } else {
        size = optionsModal.querySelector('.size-select')?.value || null;
        if (sizeType !== 'none' && !size) {
          showToast('Please select size');
          return;
        }
      }
      const qtyEl = optionsModal.querySelector('.quantity-value');
      const qty = qtyEl ? parseInt(qtyEl.textContent, 10) : 1;
      addToCart(itemCategory, item, qty, size);
      closeOptionsModal();
      return;
    }

    // Handle quantity buttons
    const qtyBtn = e.target.closest('.qty-btn');
    if (qtyBtn) {
      const qtyEl = optionsModal.querySelector('.quantity-value');
      if (!qtyEl) return;
      const currentQty = parseInt(qtyEl.textContent, 10) || 1;
      const delta = parseInt(qtyBtn.dataset.delta, 10) || 0;
      const qty = currentQty + delta;
      qtyEl.textContent = Math.max(qty, 1);
      return;
    }
  };

  optionsModal.addEventListener('click', handleModalClick);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && optionsModal.classList.contains('active')) {
      closeOptionsModal();
    }
  });
};

const attachOptionsEvents = () => {

  // ✅ OPEN OPTIONS (delegation — works after render)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.view-options-btn');
    if (!btn) return;

    e.preventDefault();
    e.stopPropagation();

    const card = btn.closest('.item-container');
    if (!card) return;

    const item = {
      name: card.dataset.itemName,
      price: Number(card.dataset.itemPrice)
    };
    const category = card.dataset.itemCategory;

    openOptionsModal(item, category);
  });

  // ✅ CLOSE when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.item-container')) {
      closeAllOptions();
    }
  });
};


const attachVideoEvent = () => {
  const hero = document.querySelector('section.hero');
  if (!hero) return;
  hero.addEventListener('click', e => {
    if (e.target.closest('#playVideoBtn')) {
      const video = getEl('hero-video');
      const btn = e.target.closest('#playVideoBtn');
      if (video && btn) {
        if (video.paused) { video.play(); btn.textContent = 'Pause Video'; }
        else { video.pause(); btn.textContent = 'Play Video'; }
      }
    }
  });
};

const attachDeepDiveEvents = () => {
  const deepDive = getEl('deep-dive');
  if (!deepDive) return;
  deepDive.addEventListener('click', e => {
    if (e.target.closest('#back-button')) showHome();
  });

  // BACK BUTTON DIRECT LISTENER (moved outside deep-dive)
  const backButton = getEl('back-button');
  if (backButton) {
    backButton.addEventListener('click', showHome);
  }
};

const attachGalleryEvents = () => {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;
  gallery.addEventListener('click', e => {
    let target = e.target;
    while (target && !(target instanceof Element)) {
      target = target.parentNode;
    }
    if (!target) return;

    const toggle = target.closest('.notify-toggle-btn') || target.closest('.custom-toggle-btn');
    if (toggle) {
      const card = toggle.closest('.no-items-card');
      const notifyActions = card.querySelector('.notify-actions');
      const customActions = card.querySelector('.custom-actions');
      if (toggle.classList.contains('notify-toggle-btn')) {
        notifyActions?.classList.toggle('active');
        customActions?.classList.remove('active');
      } else {
        customActions?.classList.toggle('active');
        notifyActions?.classList.remove('active');
      }
      return;
    }
    const contactBtn = target.closest('.notify-whatsapp-btn, .notify-email-btn, .custom-whatsapp-btn, .custom-email-btn');
    if (contactBtn) {
      const isNotify =
        contactBtn.classList.contains('notify-whatsapp-btn') ||
        contactBtn.classList.contains('notify-email-btn');
      const isWhatsApp =
        contactBtn.classList.contains('notify-whatsapp-btn') ||
        contactBtn.classList.contains('custom-whatsapp-btn');
      const query = gallery.dataset.lastQuery || '';
      const type = isWhatsApp ? 'whatsapp' : 'email';
      const action = isNotify ? 'notify' : 'custom';
      const url = openContact(type, action, query);
      window.open(url, '_blank');
      return;
    }
    const card = target.closest('.item-container');
    if (!card) return;
    const itemName = card.dataset.itemName;
    const itemCategory = card.dataset.itemCategory;
    const item = window.PRODUCTS[itemCategory]?.find(p => p.name === itemName) || null;
    // STEP 2 — SEARCH RESULT CLICK FLOW
    if (getEl('search-overlay')?.classList.contains('active')) {
      closeAllOverlays();
      openCategory(itemCategory, true);
      return;
    }
    if (target.closest('.fav-btn')) {
      toggleWishlist(item.id, itemName, target.closest('.fav-btn'));
      return;
    }
    const qtyBtn = target.closest('.qty-btn');
    if (qtyBtn) {
      const qtyEl = card.querySelector('.quantity-value');
      if (!qtyEl) return;
      const currentQty = parseInt(qtyEl.textContent, 10) || 1;
      const delta = parseInt(qtyBtn.dataset.delta, 10) || 0;
      const qty = currentQty + delta;
      qtyEl.textContent = Math.max(qty, 1);
      return;
    }

    const addCartBtn = target.closest('.add-cart-btn');
    if (addCartBtn) {
      if (!item) return;
      const sizeType = getSizeType(itemCategory);
      let size = null;
      if (sizeType === 'couples') {
        const maleSize = card.querySelector('.male-size-select')?.value || '';
        const ladySize = card.querySelector('.lady-size-select')?.value || '';
        if (!maleSize || !ladySize) {
          showToast('Please select both MALE and LADY sizes');
          return;
        }
        size = `MALE ${maleSize} / LADY ${ladySize}`;
      } else {
        size = card.querySelector('.size-select')?.value || null;
        if (sizeType !== 'none' && !size) {
          showToast('Please select size');
          return;
        }
      }
      const qtyEl = card.querySelector('.quantity-value');
      const qty = qtyEl ? parseInt(qtyEl.textContent, 10) : 1;
      addToCart(itemCategory, { name: item.name, price: item.price }, qty, size);
      closeOptionsModal();
      return;
    }
  });
};