const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_FEE = 79;

const PRODUCTS = [
  {
    id: "linen-notebook-a5",
    name: "Linen Notebook A5",
    category: "notebooks",
    categoryLabel: "Notebooks",
    price: 699,
    rating: 4.9,
    reviews: 184,
    variants: ["Dot Grid — Sage", "Ruled — Charcoal", "Blank — Cream"],
    desc: "Linen notebook with smooth lay-flat pages.",
    image: "images/linen-notebook-a5.jpg"
  },
  {
    id: "brass-fountain-pen",
    name: "Brass Fountain Pen",
    category: "pens",
    categoryLabel: "Pens & Ink",
    price: 1299,
    rating: 4.9,
    reviews: 219,
    variants: ["Fine Nib (0.5mm)", "Medium Nib (0.7mm)", "Extra Fine (0.38mm)"],
    desc: "Solid brass pen with smooth ink flow.",
    image: "images/brass-fountain-pen.jpg"
  },
  {
    id: "archival-gel-set",
    name: "Gel Pen Set (6 Colors)",
    category: "pens",
    categoryLabel: "Pens & Ink",
    price: 449,
    rating: 4.8,
    reviews: 312,
    variants: ["Muted Earth (0.5mm)", "Classic Black (0.38mm)", "Studio Mix (0.5mm)"],
    desc: "6 quick-dry gel pens for neat notes.",
    image: "images/archival-gel-set.jpg"
  },
  {
    id: "walnut-desk-caddy",
    name: "Wooden Desk Caddy",
    category: "organizers",
    categoryLabel: "Organizers",
    price: 1499,
    rating: 4.9,
    reviews: 95,
    variants: ["Natural Oak", "Walnut Finish"],
    desc: "Solid wood holder for pens and pencils.",
    image: "images/walnut-desk-caddy.jpg"
  },
  {
    id: "dot-bullet-journal",
    name: "Hardcover Dot Journal",
    category: "notebooks",
    categoryLabel: "Notebooks",
    price: 599,
    rating: 4.7,
    reviews: 146,
    variants: ["Navy — Dot Grid", "Sand — Dot Grid"],
    desc: "Sturdy dot-grid journal with ribbon bookmark.",
    image: "images/dot-bullet-journal.jpg"
  },
  {
    id: "watercolor-pad",
    name: "Watercolor Paper Block",
    category: "art",
    categoryLabel: "Art",
    price: 799,
    rating: 4.8,
    reviews: 88,
    variants: ["9×12 in", "6×9 in"],
    desc: "Thick cotton sheets for watercolor painting.",
    image: "images/watercolor-pad.jpg"
  },
  {
    id: "washi-tape-trio",
    name: "Washi Tape Trio",
    category: "art",
    categoryLabel: "Art",
    price: 349,
    rating: 4.8,
    reviews: 204,
    variants: ["Botanical Mix", "Terracotta Mix", "Monochrome"],
    desc: "3 easy-tear paper tapes for journals.",
    image: "images/washi-tape-trio.jpg"
  },
  {
    id: "drafting-pencil",
    name: "Metal Drafting Pen",
    category: "pens",
    categoryLabel: "Pens & Ink",
    price: 549,
    rating: 4.9,
    reviews: 163,
    variants: ["Brushed Silver (0.5mm)", "Matte Graphite (0.7mm)"],
    desc: "Metal grip pen for sharp, clean lines.",
    image: "images/drafting-pencil.jpg"
  },
  {
    id: "weekly-desk-planner",
    name: "Weekly Desk Planner",
    category: "organizers",
    categoryLabel: "Organizers",
    price: 499,
    rating: 4.7,
    reviews: 132,
    variants: ["52 Weeks", "104 Weeks"],
    desc: "Open weekly layout for daily tasks.",
    image: "images/weekly-desk-planner.jpg"
  },
  {
    id: "midnight-ink-bottle",
    name: "Fountain Pen Ink (30ml)",
    category: "pens",
    categoryLabel: "Pens & Ink",
    price: 599,
    rating: 4.9,
    reviews: 118,
    variants: ["Classic Black", "Midnight Blue"],
    desc: "Smooth ink in a glass desk bottle.",
    image: "images/midnight-ink-bottle.jpg"
  },
  {
    id: "brass-pen-rest",
    name: "Metal Desk Pen Holder",
    category: "organizers",
    categoryLabel: "Organizers",
    price: 399,
    rating: 4.8,
    reviews: 74,
    variants: ["Matte Black", "Brushed Steel"],
    desc: "Mesh metal cup to keep pens tidy.",
    image: "images/brass-pen-rest.jpg"
  },
  {
    id: "starter-desk-bundle",
    name: "Everyday Writer Kit",
    category: "gifts",
    categoryLabel: "Gift Sets",
    price: 2199,
    rating: 5.0,
    reviews: 91,
    variants: ["Classic Set", "Studio Set"],
    desc: "Gift set with notebook, pen, and ink.",
    image: "images/starter-desk-bundle.jpg"
  }
];

function renderProductImage(product) {
  return `<img src="${product.image}" alt="${product.name}" loading="lazy" />`;
}

const STORAGE_CART = "stationary_shop_cart_v1";
const STORAGE_WISH = "stationary_shop_wish_v1";

const state = {
  category: "all",
  search: "",
  sort: "featured",
  wishlistOnly: false,
  promoApplied: false,
  cart: JSON.parse(localStorage.getItem(STORAGE_CART) || "[]"),
  wishlist: JSON.parse(localStorage.getItem(STORAGE_WISH) || "[]"),
  activeQuickViewId: null
};

const els = {
  grid: document.getElementById("productGrid"),
  resultsMeta: document.getElementById("resultsMeta"),
  searchInput: document.getElementById("searchInput"),
  sortSelect: document.getElementById("sortSelect"),
  categoryTabs: document.getElementById("categoryTabs"),
  wishlistFilterBtn: document.getElementById("wishlistFilterBtn"),
  wishlistCount: document.getElementById("wishlistCount"),
  cartCount: document.getElementById("cartCount"),
  cartOpenBtn: document.getElementById("cartOpenBtn"),
  cartCloseBtn: document.getElementById("cartCloseBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartItems: document.getElementById("cartItems"),
  shippingText: document.getElementById("shippingText"),
  shippingBar: document.getElementById("shippingBar"),
  promoForm: document.getElementById("promoForm"),
  promoInput: document.getElementById("promoInput"),
  promoStatus: document.getElementById("promoStatus"),
  subtotalVal: document.getElementById("subtotalVal"),
  discountRow: document.getElementById("discountRow"),
  discountVal: document.getElementById("discountVal"),
  shippingVal: document.getElementById("shippingVal"),
  totalVal: document.getElementById("totalVal"),
  checkoutOpenBtn: document.getElementById("checkoutOpenBtn"),
  quickViewModal: document.getElementById("quickViewModal"),
  qvCloseBtn: document.getElementById("qvCloseBtn"),
  qvArt: document.getElementById("qvArt"),
  qvCategory: document.getElementById("qvCategory"),
  qvTitle: document.getElementById("qvTitle"),
  qvRating: document.getElementById("qvRating"),
  qvDesc: document.getElementById("qvDesc"),
  qvVariantSelect: document.getElementById("qvVariantSelect"),
  qvPrice: document.getElementById("qvPrice"),
  qvAddBtn: document.getElementById("qvAddBtn"),
  checkoutModal: document.getElementById("checkoutModal"),
  coCloseBtn: document.getElementById("coCloseBtn"),
  checkoutForm: document.getElementById("checkoutForm"),
  coTotalVal: document.getElementById("coTotalVal"),
  coSuccess: document.getElementById("coSuccess"),
  coOrderId: document.getElementById("coOrderId"),
  coSuccessText: document.getElementById("coSuccessText"),
  coDoneBtn: document.getElementById("coDoneBtn"),
  newsletterForm: document.getElementById("newsletterForm"),
  newsletterEmail: document.getElementById("newsletterEmail"),
  newsletterMessage: document.getElementById("newsletterMessage"),
  toast: document.getElementById("toast")
};

let toastTimer = null;

function formatMoney(num) {
  return `₹${Math.round(num).toLocaleString("en-IN")}`;
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2400);
}

function saveState() {
  localStorage.setItem(STORAGE_CART, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_WISH, JSON.stringify(state.wishlist));
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (state.category !== "all" && p.category !== state.category) return false;
    if (state.wishlistOnly && !state.wishlist.includes(p.id)) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q)
    );
  });

  if (state.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (state.sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
  return list;
}

function renderProducts() {
  const items = getFilteredProducts();
  els.resultsMeta.textContent = `${items.length} of ${PRODUCTS.length} items${
    state.wishlistOnly ? " (saved)" : ""
  }`;

  if (!items.length) {
    els.grid.innerHTML = `
      <div class="empty-state">
        <p>No items found.</p>
        <button class="btn btn-secondary btn-sm" type="button" id="resetFiltersBtn">Reset</button>
      </div>
    `;
    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
      state.category = "all";
      state.search = "";
      state.wishlistOnly = false;
      els.searchInput.value = "";
      els.wishlistFilterBtn.setAttribute("aria-pressed", "false");
      syncCategoryTabs();
      renderProducts();
    });
    return;
  }

  els.grid.innerHTML = items
    .map((p) => {
      const saved = state.wishlist.includes(p.id);
      return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-media" data-open-qv="${p.id}">
            ${renderProductImage(p)}
            <button
              class="wish-btn ${saved ? "saved" : ""}"
              type="button"
              data-wish="${p.id}"
              aria-label="${saved ? "Remove from saved" : "Save item"}"
            >
              ${saved ? "♥" : "♡"}
            </button>
          </div>
          <div class="product-info">
            <div class="product-top">
              <span class="tag">${p.categoryLabel}</span>
              <span class="rating">★ ${p.rating.toFixed(1)} (${p.reviews})</span>
            </div>
            <h3 class="product-title" data-open-qv="${p.id}">${p.name}</h3>
            <p class="product-desc">${p.desc}</p>
            <div class="product-foot">
              <span class="price">${formatMoney(p.price)}</span>
              <div class="card-actions">
                <button class="btn btn-secondary btn-sm" type="button" data-open-qv="${p.id}">View</button>
                <button class="btn btn-primary btn-sm" type="button" data-add="${p.id}">Add</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function syncCategoryTabs() {
  els.categoryTabs.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === state.category);
  });
}

function addToCart(productId, variant) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const chosenVariant = variant || product.variants[0];
  const existing = state.cart.find((c) => c.id === productId && c.variant === chosenVariant);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, variant: chosenVariant, qty: 1 });
  }
  saveState();
  renderHeaderCounts();
  renderCart();
  showToast(`Added "${product.name}"`);
}

function computeTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;
  return { subtotal, discount, afterDiscount, shipping, total };
}

function renderHeaderCounts() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  els.cartCount.textContent = String(totalQty);
  els.wishlistCount.textContent = String(state.wishlist.length);
}

function renderCart() {
  const { subtotal, discount, afterDiscount, shipping, total } = computeTotals();

  if (afterDiscount >= FREE_SHIPPING_THRESHOLD) {
    els.shippingText.textContent = "Free shipping unlocked!";
    els.shippingBar.style.width = "100%";
  } else {
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
    const pct = Math.min(100, Math.round((afterDiscount / FREE_SHIPPING_THRESHOLD) * 100));
    els.shippingText.textContent = `Add ${formatMoney(remaining)} more for free shipping`;
    els.shippingBar.style.width = `${pct}%`;
  }

  if (!state.cart.length) {
    els.cartItems.innerHTML = `<div class="empty-state"><p>Your cart is empty.</p></div>`;
  } else {
    els.cartItems.innerHTML = state.cart
      .map((item, idx) => {
        const product = PRODUCTS.find((p) => p.id === item.id);
        if (!product) return "";
        return `
          <div class="cart-item">
            <div class="cart-thumb">${renderProductImage(product)}</div>
            <div>
              <div class="cart-item-title">${product.name}</div>
              <div class="cart-item-variant">${item.variant}</div>
              <div class="qty-controls">
                <button type="button" data-qty-idx="${idx}" data-delta="-1" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-idx="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <button class="remove-btn" type="button" data-remove-idx="${idx}">Remove</button>
            </div>
            <strong>${formatMoney(product.price * item.qty)}</strong>
          </div>
        `;
      })
      .join("");
  }

  els.subtotalVal.textContent = formatMoney(subtotal);
  els.discountRow.hidden = !state.promoApplied || discount === 0;
  els.discountVal.textContent = `-${formatMoney(discount)}`;
  els.shippingVal.textContent = shipping === 0 && subtotal > 0 ? "Free" : formatMoney(shipping);
  els.totalVal.textContent = formatMoney(total);
  els.coTotalVal.textContent = formatMoney(total);
  els.checkoutOpenBtn.disabled = state.cart.length === 0;
}

function openCart() {
  renderCart();
  els.cartBackdrop.hidden = false;
  els.cartDrawer.hidden = false;
}

function closeCart() {
  els.cartBackdrop.hidden = true;
  els.cartDrawer.hidden = true;
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.activeQuickViewId = productId;
  els.qvArt.innerHTML = renderProductImage(product);
  els.qvCategory.textContent = product.categoryLabel;
  els.qvTitle.textContent = product.name;
  els.qvRating.textContent = `★ ${product.rating.toFixed(1)} (${product.reviews} reviews)`;
  els.qvDesc.textContent = product.desc;
  els.qvPrice.textContent = formatMoney(product.price);
  els.qvVariantSelect.innerHTML = product.variants
    .map((v) => `<option value="${v}">${v}</option>`)
    .join("");
  els.quickViewModal.hidden = false;
}

function closeQuickView() {
  els.quickViewModal.hidden = true;
  state.activeQuickViewId = null;
}

function openCheckout() {
  closeCart();
  els.checkoutForm.hidden = false;
  els.coSuccess.hidden = true;
  renderCart();
  els.checkoutModal.hidden = false;
}

function closeCheckout() {
  els.checkoutModal.hidden = true;
}

// Event wiring
els.categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  state.category = btn.dataset.category;
  syncCategoryTabs();
  renderProducts();
});

document.querySelectorAll("[data-filter-cat]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.category = btn.dataset.filterCat;
    state.wishlistOnly = false;
    els.wishlistFilterBtn.setAttribute("aria-pressed", "false");
    syncCategoryTabs();
    renderProducts();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll("[data-quick-add]").forEach((btn) => {
  btn.addEventListener("click", () => addToCart(btn.dataset.quickAdd));
});

els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});

els.sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});

els.wishlistFilterBtn.addEventListener("click", () => {
  state.wishlistOnly = !state.wishlistOnly;
  els.wishlistFilterBtn.setAttribute("aria-pressed", String(state.wishlistOnly));
  renderProducts();
});

els.grid.addEventListener("click", (e) => {
  const wishBtn = e.target.closest("[data-wish]");
  if (wishBtn) {
    const id = wishBtn.dataset.wish;
    if (state.wishlist.includes(id)) {
      state.wishlist = state.wishlist.filter((x) => x !== id);
      showToast("Removed from saved items");
    } else {
      state.wishlist.push(id);
      showToast("Saved to wishlist");
    }
    saveState();
    renderHeaderCounts();
    renderProducts();
    return;
  }

  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    addToCart(addBtn.dataset.add);
    return;
  }

  const qvTrigger = e.target.closest("[data-open-qv]");
  if (qvTrigger) {
    openQuickView(qvTrigger.dataset.openQv);
  }
});

els.qvAddBtn.addEventListener("click", () => {
  if (!state.activeQuickViewId) return;
  addToCart(state.activeQuickViewId, els.qvVariantSelect.value);
  closeQuickView();
});

els.qvCloseBtn.addEventListener("click", closeQuickView);
els.quickViewModal.addEventListener("click", (e) => {
  if (e.target === els.quickViewModal) closeQuickView();
});

els.cartOpenBtn.addEventListener("click", openCart);
els.cartCloseBtn.addEventListener("click", closeCart);
els.cartBackdrop.addEventListener("click", closeCart);

els.cartItems.addEventListener("click", (e) => {
  const qtyBtn = e.target.closest("[data-qty-idx]");
  if (qtyBtn) {
    const idx = Number(qtyBtn.dataset.qtyIdx);
    const delta = Number(qtyBtn.dataset.delta);
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    saveState();
    renderHeaderCounts();
    renderCart();
    return;
  }

  const rmBtn = e.target.closest("[data-remove-idx]");
  if (rmBtn) {
    const idx = Number(rmBtn.dataset.removeIdx);
    state.cart.splice(idx, 1);
    saveState();
    renderHeaderCounts();
    renderCart();
  }
});

els.promoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const code = els.promoInput.value.trim().toUpperCase();
  if (code === "INK10") {
    state.promoApplied = true;
    els.promoStatus.style.color = "var(--success)";
    els.promoStatus.textContent = "Code INK10 applied — 10% off!";
    renderCart();
  } else {
    state.promoApplied = false;
    els.promoStatus.style.color = "#b43636";
    els.promoStatus.textContent = "Try code INK10 for 10% off.";
    renderCart();
  }
});

els.checkoutOpenBtn.addEventListener("click", openCheckout);
els.coCloseBtn.addEventListener("click", closeCheckout);
els.checkoutModal.addEventListener("click", (e) => {
  if (e.target === els.checkoutModal) closeCheckout();
});

els.checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("coName").value.trim();
  const email = document.getElementById("coEmail").value.trim();
  const orderNum = `ST-${Math.floor(1000 + Math.random() * 9000)}`;
  els.coOrderId.textContent = `Order #${orderNum}`;
  els.coSuccessText.textContent = `Thanks, ${name}! Demo order confirmed for ${email}.`;
  els.checkoutForm.hidden = true;
  els.coSuccess.hidden = false;
  state.cart = [];
  state.promoApplied = false;
  els.promoInput.value = "";
  els.promoStatus.textContent = "";
  saveState();
  renderHeaderCounts();
  renderCart();
});

els.coDoneBtn.addEventListener("click", closeCheckout);

els.newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = els.newsletterEmail.value.trim();
  els.newsletterMessage.textContent = `Subscribed ${email}.`;
  els.newsletterForm.reset();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeQuickView();
    closeCart();
    closeCheckout();
  }
});

document.getElementById("yearNow").textContent = String(new Date().getFullYear());
renderHeaderCounts();
renderProducts();
renderCart();
