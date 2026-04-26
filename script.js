/* =========================================================
   YURI LEATHER ACCESSORIES — script.js
   ========================================================= */
const READY_DELAY = 100;

// `closeAllOptions` is defined in `ui.js`.
document.addEventListener('DOMContentLoaded', () => {
  try {
    initUI();
    initEvents();

    document.body.addEventListener('click', e => {
      const box = e.target.closest('[data-category]') || e.target.closest('.box-wrapper');
      if (!box) return;

      const target = box.matches('[data-category]') ? box : box.querySelector('[data-category]');
      if (!target) return;

      e.preventDefault();
      if (typeof closeAllOverlays === 'function') closeAllOverlays();
      openCategory(target.getAttribute('data-category'), true);
    });

    AppState.subscribe(event => {
      if (event.key === 'cart') updateCartUI();
      if (event.key === 'liked') updateLikedCount();
    });

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('error', () => {
      makePageReady();
    });
    window.addEventListener('unhandledrejection', () => {
      makePageReady();
    });

    try {
      if (window.history.state) {
        handlePopState();
      } else {
        safeAdd('home', 'active');
        safeRemove('deep-dive', 'active');
        unlockScroll();
        makePageReady();
        isFirstLoad = false;
      }
    } catch (error) {
      console.error('Routing initialization failed:', error);
      showHome();
    }

    setTimeout(() => {
      makePageReady();
    }, READY_DELAY);
  } catch (error) {
    console.error('DOMContentLoaded failed:', error);
    // Fallback: show home page
    var home = document.getElementById('home');
    var deepDive = document.getElementById('deep-dive');
    if (home) home.classList.add('active');
    if (deepDive) deepDive.classList.remove('active');
    document.documentElement.classList.add('ready');
  }
});

window.addEventListener('load', () => {
  makePageReady();
});

/* ===== SCROLL LOCKING SYSTEM ===== */
let scrollY = 0;
let scrollLockCount = 0;

function lockScroll() {
  scrollLockCount++;

  if (scrollLockCount > 1) return;

  scrollY = window.scrollY;
  document.body.classList.add('modal-open');
  document.documentElement.classList.add('modal-open');
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';
  document.body.style.top = `-${scrollY}px`;

  document.addEventListener('wheel', preventScroll, { passive: false });
  document.addEventListener('touchmove', preventScroll, { passive: false });
  document.addEventListener('keydown', preventScrollKeys, { passive: false });
}

function unlockScroll() {
  if (scrollLockCount === 0) return;

  scrollLockCount--;

  if (scrollLockCount < 0) scrollLockCount = 0; // Prevent negative

  if (scrollLockCount > 0) return;

  document.body.classList.remove('modal-open');
  document.documentElement.classList.remove('modal-open');
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
  document.body.style.top = '';

  window.scrollTo(0, scrollY);

  document.removeEventListener('wheel', preventScroll);
  document.removeEventListener('touchmove', preventScroll);
  document.removeEventListener('keydown', preventScrollKeys);
}

function preventScroll(e) {
  if (e.target.closest('#deep-dive, #cart-sidebar, #menu-overlay, #search-overlay, #options-modal, #image-modal')) return;
  e.preventDefault();
}

function preventScrollKeys(e) {
  if (e.target.closest('#deep-dive, #cart-sidebar, #menu-overlay, #search-overlay, #options-modal, #image-modal')) return;

  const scrollKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End'];
  if (scrollKeys.includes(e.key) && !e.target.matches('input, textarea, [contenteditable]')) {
    e.preventDefault();
  }
  if (e.key === ' ' && !e.target.matches('input, textarea, [contenteditable]')) {
    e.preventDefault();
  }
}

const initUI = () => {
  if (typeof updateCartUI === 'function') updateCartUI();
  if (typeof updateLikedCount === 'function') updateLikedCount();
};

const initEvents = () => {
  attachHeaderEvents();
  attachCartEvents();
  attachCartListEvents();
  attachMenuEvents();
  attachSearchEvents();
  attachModalEvents();
  attachOptionsModalEvents();
  attachOptionsEvents();
  attachVideoEvent();
  attachDeepDiveEvents();
  attachGalleryEvents();
};

function handlePopState() {
  closeAllOptions(); // ✅ ADD THIS FIRST

  const state = window.history.state;

  if (!state) return showHome();

  if (state.page === 'category' && state.category) {
    return openCategory(state.category, false);
  }

  if (state.page === 'liked') {
    return openWishlist();
  }

  if (state.page === 'search' && state.query) {
    return performSearchFromHash(state.query);
  }

  showHome();
}