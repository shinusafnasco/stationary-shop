const PRODUCTS = [
  {
    id: "linen-notebook-a5",
    name: "Lay-Flat Linen Notebook A5",
    category: "notebooks",
    categoryLabel: "Notebooks & Paper",
    price: 22,
    rating: 4.9,
    reviews: 184,
    variants: ["Dot Grid — Sage", "Ruled — Charcoal", "Blank — Terracotta"],
    desc: "192 pages of 120gsm acid-free Japanese paper bound in bookcloth with dual ribbon markers.",
    art: { bg: "#ECE6DA", primary: "#557A67", secondary: "#2C3E35", type: "notebook" }
  },
  {
    id: "brass-fountain-pen",
    name: "Solid Brass Fountain Pen",
    category: "pens",
    categoryLabel: "Pens & Ink",
    price: 34,
    rating: 4.9,
    reviews: 219,
    variants: ["Fine Nib (0.5mm)", "Medium Nib (0.7mm)", "Extra Fine (0.38mm)"],
    desc: "Machined solid brass barrel that develops a rich patina, complete with converter and ink cartridge.",
    art: { bg: "#F1E8DB", primary: "#B98249", secondary: "#2B2620", type: "fountain" }
  },
  {
    id: "archival-gel-set",
    name: "Archival Gel Pen Set (6 Colors)",
    category: "pens",
    categoryLabel: "Pens & Ink",
    price: 16,
    rating: 4.8,
    reviews: 312,
    variants: ["0.5mm Muted Earth", "0.38mm Classic Black", "0.5mm Studio Brights"],
    desc: "Quick-drying waterproof pigment ink with velvety rubberized grip and smooth needle tips.",
    art: { bg: "#EAECEF", primary: "#3B6E8C", secondary: "#B5653B", type: "penset" }
  },
  {
    id: "walnut-desk-caddy",
    name: "Walnut & Brass Desk Caddy",
    category: "organizers",
    categoryLabel: "Desk Organizers",
    price: 42,
    rating: 4.9,
    reviews: 95,
    variants: ["American Walnut", "Natural White Oak"],
    desc: "Modular tray with milled compartments for pens, paperclips, sticky notes, and your phone.",
    art: { bg: "#EDE4D8", primary: "#7A5438", secondary: "#D4A36A", type: "caddy" }
  },
  {
    id: "dot-bullet-journal",
    name: "Hardcover Dot-Grid Journal",
    category: "notebooks",
    categoryLabel: "Notebooks & Paper",
    price: 19,
    rating: 4.7,
    reviews: 146,
    variants: ["5mm Dot Grid — Navy", "5mm Dot Grid — Sand"],
    desc: "Numbered index pages, expandable back pocket, and 160gsm bleed-resistant sketching sheets.",
    art: { bg: "#E7ECF0", primary: "#2F4858", secondary: "#C8B89A", type: "notebook" }
  },
  {
    id: "watercolor-pad",
    name: "Cold-Press Watercolor Block",
    category: "art",
    categoryLabel: "Art & Sketching",
    price: 24,
    rating: 4.8,
    reviews: 88,
    variants: ["300gsm 9×12 in", "300gsm 6×9 in"],
    desc: "100% cotton 300gsm paper glued on all four edges so washes dry flat without taping.",
    art: { bg: "#F4EBE3", primary: "#C06C52", secondary: "#4E7A8E", type: "sketchpad" }
  },
  {
    id: "washi-tape-trio",
    name: "Japanese Washi Tape Trio",
    category: "art",
    categoryLabel: "Art & Sketching",
    price: 12,
    rating: 4.8,
    reviews: 204,
    variants: ["Botanical Grid", "Terracotta Stripes", "Monochrome Lines"],
    desc: "Semi-translucent rice paper tape that tears cleanly by hand and repositions cleanly.",
    art: { bg: "#EFE8E2", primary: "#A85D44", secondary: "#6E8B74", type: "washi" }
  },
  {
    id: "drafting-pencil",
    name: "Weighted Drafting Pencil 0.5mm",
    category: "pens",
    categoryLabel: "Pens & Ink",
    price: 18,
    rating: 4.9,
    reviews: 163,
    variants: ["Matte Graphite (0.5mm)", "Brushed Silver (0.7mm)"],
    desc: "Knurled aluminum grip and retractable sleeve engineered for crisp notes and technical sketches.",
    art: { bg: "#E8E8E6", primary: "#43464B", secondary: "#9CA0A6", type: "pencil" }
  },
  {
    id: "weekly-desk-planner",
    name: "Undated Weekly Desk Pad",
    category: "organizers",
    categoryLabel: "Desk Organizers",
    price: 15,
    rating: 4.7,
    reviews: 132,
    variants: ["52 Tear-Off Sheets", "104 Sheets (2-Year)"],
    desc: "Horizontal keyboard-friendly layout with daily priorities, habit tracker, and notes margin.",
    art: { bg: "#ECEAE3", primary: "#4E6851", secondary: "#D8CEBE", type: "planner" }
  },
  {
    id: "midnight-ink-bottle",
    name: "Midnight Bottled Fountain Ink (50ml)",
    category: "pens",
    categoryLabel: "Pens & Ink",
    price: 17,
    rating: 4.9,
    reviews: 118,
    variants: ["Midnight Indigo", "Forest Moss", "Sepia Umber"],
    desc: "Smooth-flowing dye ink in a heavy faceted glass inkwell with an internal filling cone.",
    art: { bg: "#E7EBF1", primary: "#274C77", secondary: "#1E2A38", type: "ink" }
  },
  {
    id: "brass-pen-rest",
    name: "Minimalist Brass Pen Rest",
    category: "organizers",
    categoryLabel: "Desk Organizers",
    price: 14,
    rating: 4.8,
    reviews: 74,
    variants: ["Brushed Brass", "Matte Black"],
    desc: "Solid milled cradle that keeps your favorite pen ready on your desk without rolling.",
    art: { bg: "#F2ECE0", primary: "#C49354", secondary: "#6B5233", type: "rest" }
  },
  {
    id: "starter-desk-bundle",
    name: "The Everyday Writer Kit",
    category: "gifts",
    categoryLabel: "Gift Sets",
    price: 58,
    rating: 5.0,
    reviews: 91,
    variants: ["Sage + Brass", "Charcoal + Brass"],
    desc: "Gift-boxed trio: Lay-Flat Linen Notebook A5, Solid Brass Fountain Pen, and Midnight Ink.",
    art: { bg: "#EFE7D9", primary: "#2F4858", secondary: "#B5653B", type: "bundle" }
  }
];

function renderProductSVG(art, label) {
  const { bg, primary, secondary, type } = art;
  let shape = "";

  if (type === "notebook" || type === "planner") {
    shape = `
      <rect x="74" y="26" width="92" height="128" rx="8" fill="${primary}" />
      <rect x="82" y="26" width="9" height="128" fill="${secondary}" />
      <rect x="100" y="46" width="52" height="28" rx="4" fill="#FAF7F2" />
      <line x1="108" y1="56" x2="144" y2="56" stroke="${primary}" stroke-width="2.5" stroke-linecap="round" />
      <line x1="108" y1="64" x2="134" y2="64" stroke="#B6B0A4" stroke-width="2.5" stroke-linecap="round" />
    `;
  } else if (type === "fountain" || type === "pencil") {
    shape = `
      <g transform="rotate(-32 120 90)">
        <rect x="52" y="81" width="118" height="18" rx="9" fill="${primary}" />
        <polygon points="170,82 192,90 170,98" fill="${secondary}" />
        <rect x="64" y="81" width="12" height="18" fill="${secondary}" opacity="0.55" />
      </g>
    `;
  } else if (type === "penset") {
    shape = `
      <rect x="66" y="42" width="16" height="96" rx="8" fill="${primary}" />
      <rect x="92" y="34" width="16" height="104" rx="8" fill="${secondary}" />
      <rect x="118" y="46" width="16" height="92" rx="8" fill="#557A67" />
      <rect x="144" y="38" width="16" height="100" rx="8" fill="#2F4858" />
    `;
  } else if (type === "caddy") {
    shape = `
      <rect x="52" y="86" width="136" height="48" rx="8" fill="${primary}" />
      <rect x="64" y="46" width="14" height="44" rx="5" fill="${secondary}" />
      <rect x="86" y="36" width="12" height="54" rx="5" fill="#2F4858" />
      <rect x="116" y="62" width="56" height="26" rx="4" fill="#FAF7F2" />
    `;
  } else if (type === "sketchpad") {
    shape = `
      <rect x="58" y="32" width="124" height="116" rx="6" fill="#FAF7F2" stroke="${primary}" stroke-width="3" />
      <circle cx="102" cy="78" r="22" fill="${primary}" opacity="0.72" />
      <circle cx="132" cy="96" r="24" fill="${secondary}" opacity="0.65" />
    `;
  } else if (type === "washi") {
    shape = `
      <circle cx="84" cy="94" r="28" fill="${primary}" />
      <circle cx="84" cy="94" r="12" fill="${bg}" />
      <circle cx="136" cy="82" r="28" fill="${secondary}" />
      <circle cx="136" cy="82" r="12" fill="${bg}" />
      <circle cx="164" cy="112" r="22" fill="#C49354" />
      <circle cx="164" cy="112" r="9" fill="${bg}" />
    `;
  } else if (type === "ink") {
    shape = `
      <rect x="84" y="64" width="72" height="78" rx="12" fill="#FAF7F2" stroke="${secondary}" stroke-width="3" />
      <rect x="102" y="42" width="36" height="22" rx="4" fill="${secondary}" />
      <rect x="96" y="84" width="48" height="44" rx="6" fill="${primary}" />
    `;
  } else if (type === "rest") {
    shape = `
      <rect x="64" y="102" width="112" height="22" rx="6" fill="${primary}" />
      <rect x="50" y="76" width="140" height="14" rx="7" fill="${secondary}" />
    `;
  } else {
    shape = `
      <rect x="50" y="36" width="84" height="110" rx="8" fill="${primary}" />
      <rect x="144" y="48" width="48" height="92" rx="8" fill="${secondary}" />
      <circle cx="168" cy="94" r="14" fill="#FAF7F2" />
    `;
  }

  return `
    <svg viewBox="0 0 240 180" width="100%" height="100%" role="img" aria-label="${label}">
      <rect width="240" height="180" fill="${bg}" />
      ${shape}
    </svg>
  `;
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
  return `$${num.toFixed(2)}`;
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
  els.resultsMeta.textContent = `Showing ${items.length} of ${PRODUCTS.length} items${
    state.wishlistOnly ? " (saved wishlist)" : ""
  }`;

  if (!items.length) {
    els.grid.innerHTML = `
      <div class="empty-state">
        <p>No stationery matched your filter.</p>
        <button class="btn btn-secondary btn-sm" type="button" id="resetFiltersBtn">Reset Filters</button>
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
            ${renderProductSVG(p.art, p.name)}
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
  showToast(`Added "${product.name}" to cart`);
}

function computeTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const discount = state.promoApplied ? subtotal * 0.1 : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount === 0 || afterDiscount >= 40 ? 0 : 6;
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

  if (afterDiscount >= 40) {
    els.shippingText.textContent = "You unlocked free standard shipping!";
    els.shippingBar.style.width = "100%";
  } else {
    const remaining = Math.max(0, 40 - afterDiscount);
    const pct = Math.min(100, Math.round((afterDiscount / 40) * 100));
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
            <div class="cart-thumb">${renderProductSVG(product.art, product.name)}</div>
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
  els.qvArt.innerHTML = renderProductSVG(product.art, product.name);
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
  els.coSuccessText.textContent = `Thanks, ${name}! A demo confirmation for ${email} has been generated.`;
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
  els.newsletterMessage.textContent = `Subscribed ${email} — watch your inbox for our next paper & ink drop.`;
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
