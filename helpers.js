/* =========================================================
   HELPERS
   ========================================================= */

(function() {
  'use strict';
  if (typeof window === 'undefined') return;

  // Safe DOM helpers
  window.getEl = window.getEl || function(id) { return document.getElementById(id); };
  window.safeAdd = window.safeAdd || function(id, cls) { var el = getEl(id); if (el) el.classList.add(cls); };
  window.safeRemove = window.safeRemove || function(id, cls) { var el = getEl(id); if (el) el.classList.remove(cls); };
  window.safeAttr = window.safeAttr || function(id, name, value) { var el = getEl(id); if (el) el.setAttribute(name, value); };

  // AppState fallback
  if (!window.AppState) {
    window.AppState = {
      cart: JSON.parse(localStorage.getItem('cart') || '[]'),
      liked: JSON.parse(localStorage.getItem('liked') || '[]'),
      subscribers: [],
      getCart: function() { return this.cart.slice(); },
      addCartItem: function(cat, item, qty, size) {
        if (!item || !item.name) return;
        var id = createCartItemId(cat, item.name, size);
        var existing = this.cart.find(c => c.id === id);
        if (existing) {
          existing.qty += qty;
        } else {
          this.cart.push({
            id: id,
            name: item.name,
            price: item.price || 0,
            qty: qty,
            size: size,
            category: cat
          });
        }
        this.save();
        this.notify({ key: 'cart' });
      },
      removeCartItem: function(id) {
        this.cart = this.cart.filter(c => c.id !== id);
        this.save();
        this.notify({ key: 'cart' });
      },
      changeCartItemQty: function(id, delta) {
        var item = this.cart.find(c => c.id === id);
        if (item) {
          item.qty += delta;
          if (item.qty <= 0) this.removeCartItem(id);
          else this.save();
        }
        this.notify({ key: 'cart' });
      },
      getLiked: function() { return this.liked.slice(); },
      toggleLiked: function(id) {
        var idx = this.liked.indexOf(id);
        if (idx > -1) {
          this.liked.splice(idx, 1);
        } else {
          this.liked.push(id);
        }
        this.save();
        this.notify({ key: 'liked' });
        return idx === -1;
      },
      subscribe: function(cb) { this.subscribers.push(cb); },
      notify: function(event) { this.subscribers.forEach(cb => cb(event)); },
      save: function() {
        saveJSON('cart', this.cart);
        saveJSON('liked', this.liked);
      }
    };
  }

  // Utility functions
  window.normalizeText = window.normalizeText || function(s) { return (s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); };
  window.normalizeCategory = window.normalizeCategory || function(c) { return (c || '').toLowerCase(); };
  window.getSizeType = window.getSizeType || function(cat) {
    var c = normalizeCategory(cat);
    if (c === 'shoes') return 'shoes';
    if (c === 'belts' || c === 'bags' || c === 'wallets') return 'clothes';
    if (c === 'jewelry') return 'none';
    return 'none';
  };
  window.createCartItemId = window.createCartItemId || function(cat, name, size) {
    return normalizeCategory(cat) + '-' + normalizeText(name) + (size ? '-' + size : '');
  };

})();

function saveJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    // Silently handle storage quota exceeded
  }
}

function loadJSON(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    if (v) return JSON.parse(v);
  } catch (e) {
    try {
      localStorage.removeItem(key);
    } catch (cleanupError) {
      // Silently handle cleanup error
    }
  }
  return fallback;
}

function normalizeText(value) {
  return String(value || '').trim().toLowerCase();
}

function normalizeCategory(category) {
  return normalizeText(category);
}

function safeKey(value) {
  return normalizeText(value);
}

function slugify(value) {
  return normalizeText(value).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function createCartItemId(category, name, size) {
  const productId = category + '|' + slugify(name);
  const normalizedSize = size ? slugify(size) : '';
  return productId + (normalizedSize ? '-' + normalizedSize : '');
}

/* =========================================================
   CATEGORY CONFIG
   ========================================================= */
const CATEGORY_CONFIG = {
  shoes: { sizeType: 'shoes' },
  belts: { sizeType: 'belts' },
  jewelry: { sizeType: 'none' },
  travel: { sizeType: 'none' },
  bags: { sizeType: 'none' },
  briefcases: { sizeType: 'none' },
  wallets: { sizeType: 'none' },
  craft: { sizeType: 'couples' },
  heritage: { sizeType: 'couples' },
  atelier: { sizeType: 'couples' },
  aesthetics: { sizeType: 'couples' },
  home: { sizeType: 'none' }
};

function getSizeType(category) {
  const cat = normalizeText(category);
  const config = CATEGORY_CONFIG[cat];
  return config ? config.sizeType : 'none';
}

/* =========================================================
   APPLICATION STATE
   ========================================================= */
const AppState = (function () {
  const state = {
    cart: loadJSON('cart', []),
    liked: loadJSON('liked', [])
  };

  if (!Array.isArray(state.cart)) state.cart = [];
  if (!Array.isArray(state.liked)) state.liked = [];

  function normalizeQty(qty) {
    qty = parseInt(qty, 10);
    return Number.isFinite(qty) && qty > 0 ? qty : 1;
  }

  function normalizePrice(price) {
    return typeof price === 'number' && isFinite(price) && price >= 0 ? price : 0;
  }

  function isValidItem(item) {
    return item && item.name && typeof item.price === 'number' && isFinite(item.price) && item.price >= 0;
  }

  function ensureCartItemId(item) {
    if (!item || typeof item !== 'object') return null;

    if (!item.id && item.label) item.id = slugify(item.label);

    item.qty = normalizeQty(item.qty);
    item.price = normalizePrice(item.price);
    return item;
  }

  state.cart = state.cart.map(ensureCartItemId).filter(Boolean);

  const subscribers = [];

  function notifySubscribers(key) {
    subscribers.forEach(callback => {
      try {
        callback({ key: key });
      } catch (e) {
        // Silently handle callback errors
      }
    });
  }

  function persistCart() {
    saveJSON('cart', state.cart);
    notifySubscribers('cart');
  }

  function persistLiked() {
    saveJSON('liked', state.liked);
    notifySubscribers('liked');
  }

  function addCartItem(category, item, qty, size) {
    if (!isValidItem(item)) return false;
    qty = normalizeQty(qty);
    const itemId = createCartItemId(category, item.name, size);
    if (!itemId) return false;
    const label = size ? item.name + ' (Size ' + size + ')' : item.name;
    const existing = state.cart.find(c => c.id === itemId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        id: itemId,
        category: String(category || '').trim().toLowerCase(),
        name: item.name,
        price: normalizePrice(item.price),
        image: item.image || '',
        size: size || null,
        label: label,
        qty: qty
      });
    }
    persistCart();
    return true;
  }

  function removeCartItem(itemId) {
    if (typeof itemId !== 'string' || !itemId) return false;
    const idx = state.cart.findIndex(c => c.id === itemId);
    if (idx === -1) return false;
    state.cart.splice(idx, 1);
    persistCart();
    return true;
  }

  function changeCartItemQty(itemId, delta) {
    if (typeof itemId !== 'string' || !itemId) return false;
    const idx = state.cart.findIndex(c => c.id === itemId);
    if (idx === -1) return false;
    delta = parseInt(delta, 10);
    if (!Number.isFinite(delta) || delta === 0) return false;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      removeCartItem(itemId);
      return true;
    }
    persistCart();
    return true;
  }

  window.addEventListener('storage', e => {
    if (e.key === 'cart') {
      state.cart = loadJSON('cart', []);
      if (!Array.isArray(state.cart)) state.cart = [];
      notifySubscribers('cart');
    }
    if (e.key === 'liked') {
      state.liked = loadJSON('liked', []);
      if (!Array.isArray(state.liked)) state.liked = [];
      notifySubscribers('liked');
    }
  });

  return {
    getCart: function () {
      return state.cart;
    },
    getLiked: function () {
      return state.liked;
    },
    isLiked: function (productId) {
      return state.liked.includes(productId);
    },
    toggleLiked: function (productId) {
      const idx = state.liked.indexOf(productId);
      if (idx !== -1) {
        state.liked.splice(idx, 1);
        persistLiked();
        return false;
      }

      state.liked.push(productId);
      persistLiked();
      return true;
    },

    addCartItem: addCartItem,
    removeCartItem: removeCartItem,
    changeCartItemQty: changeCartItemQty,
    subscribe: function (callback) {
      if (typeof callback === 'function') subscribers.push(callback);
    },
    unsubscribe: function (callback) {
      if (typeof callback !== 'function') return;
      const idx = subscribers.indexOf(callback);
      if (idx !== -1) subscribers.splice(idx, 1);
    },
    saveCart: persistCart,
    saveLiked: persistLiked
  };
})();

// Keep a single source of truth: some modules use `AppState`,
// others refer to `window.AppState` (legacy fallbacks).
window.AppState = AppState;

/* =========================================================
   CONTACT DETAILS — change these to update your contacts
   ========================================================= */
const WHATSAPP = '254768511708';
const EMAIL    = 'yurileather@yahoo.com';

/* =========================================================
   CONTACT FUNCTION
   ========================================================= */
function openContact(type, action, query) {
  let url = '';
if (type === 'whatsapp') {
    const text = action === 'notify' ? 'Notify me about "' + query + '"' : 'I want a custom design for "' + query + '"';
    url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
  } else {
    const subject = action === 'notify' ? 'Notify me about ' + query : 'Custom design for ' + query;
    url = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject);
  }
  return url;
}