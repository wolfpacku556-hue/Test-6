/* ==========================================================================
   IMPERIAL FORGE — MAIN SCRIPT
   Shared behavior for the home page: navbar, drawer, search, cart/wishlist
   counters (LocalStorage), product/category rendering, scroll reveal.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_CART = "imperialForge.cart";
  const STORAGE_WISHLIST = "imperialForge.wishlist";

  /* ---------- LocalStorage helpers -------------------------------------- */
  function readStore(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }
  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* storage unavailable — fail silently, UI still works this session */
    }
  }

  function updateCounts() {
    const cart = readStore(STORAGE_CART);
    const wishlist = readStore(STORAGE_WISHLIST);
    const cartTotal = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    const cartEl = document.getElementById("cartCount");
    const wishEl = document.getElementById("wishlistCount");
    if (cartEl) cartEl.textContent = cartTotal;
    if (wishEl) wishEl.textContent = wishlist.length;
  }

  function addToCart(productId) {
    const cart = readStore(STORAGE_CART);
    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }
    writeStore(STORAGE_CART, cart);
    updateCounts();
  }

  function toggleWishlist(productId, btn) {
    let wishlist = readStore(STORAGE_WISHLIST);
    const isIn = wishlist.includes(productId);
    if (isIn) {
      wishlist = wishlist.filter(id => id !== productId);
    } else {
      wishlist.push(productId);
    }
    writeStore(STORAGE_WISHLIST, wishlist);
    updateCounts();
    if (btn) {
      btn.classList.toggle("is-active", !isIn);
      const icon = btn.querySelector("i");
      if (icon) icon.className = !isIn ? "fa-solid fa-heart" : "fa-regular fa-heart";
    }
    return !isIn;
  }

  /* ---------- Toast -------------------------------------------------------*/
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    const msg = document.getElementById("toastMsg");
    if (!toast || !msg) return;
    msg.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  /* ---------- Navbar scroll state ------------------------------------------*/
  const navbar = document.getElementById("navbar");
  function onScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  }
  document.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile drawer -------------------------------------------------*/
  const navToggle = document.getElementById("navToggle");
  const navDrawer = document.getElementById("navDrawer");
  const navDrawerClose = document.getElementById("navDrawerClose");

  function openDrawer() {
    navDrawer.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    navDrawer.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (navToggle && navDrawer) {
    navToggle.addEventListener("click", openDrawer);
    navDrawerClose.addEventListener("click", closeDrawer);
    navDrawer.querySelectorAll("[data-close-drawer]").forEach(el => el.addEventListener("click", closeDrawer));
    navDrawer.querySelectorAll("a").forEach(a => a.addEventListener("click", closeDrawer));
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });
  }

  /* ---------- Search flyout --------------------------------------------------*/
  const searchToggle = document.getElementById("searchToggle");
  const searchFlyout = document.getElementById("searchFlyout");
  const searchClose = document.getElementById("searchClose");
  const searchInput = document.getElementById("searchInput");

  function openSearch() {
    searchFlyout.classList.add("is-open");
    setTimeout(() => searchInput && searchInput.focus(), 200);
  }
  function closeSearch() {
    searchFlyout.classList.remove("is-open");
  }
  if (searchToggle && searchFlyout) {
    searchToggle.addEventListener("click", openSearch);
    searchClose.addEventListener("click", closeSearch);
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeSearch(); });
  }

  /* ---------- Price formatting -----------------------------------------------*/
  function formatPrice(value) {
    return "฿" + value.toLocaleString("en-US");
  }

  /* ---------- Accent color mapping (codex color-coding system) -----------------*/
  const CATEGORY_ACCENT = {
    "iron-legion": "var(--c-gold)",
    "ash-covenant": "var(--c-red)",
    "swarm-eternal": "var(--c-green)",
    "dynasty-of-rust": "var(--c-frost)",
    "imperial-vanguard": "var(--c-blue)",
    "scrap-warbands": "var(--c-rust)",
    "battlefield-terrain": "var(--c-purple)",
    "paints-accessories": "var(--c-gold)"
  };
  const BADGE_ACCENT = {
    "BEST SELLER": "var(--c-gold)",
    "NEW": "var(--c-blue)",
    "SALE": "var(--c-rust)",
    "LIMITED": "var(--c-purple)"
  };

  /* ---------- Render: categories ----------------------------------------------*/
  function renderCategories() {
    const grid = document.getElementById("categoryGrid");
    if (!grid || typeof getCategories !== "function") return;
    const categories = getCategories();
    grid.innerHTML = categories.map(cat => `
      <a href="shop.html?category=${encodeURIComponent(cat.slug)}" class="category-card reveal" style="--accent: ${CATEGORY_ACCENT[cat.slug] || "var(--c-gold)"}">
        <i class="fa-solid ${cat.icon} cat-icon" aria-hidden="true"></i>
        <h3>${cat.label}</h3>
        <p>สินค้า ${cat.count} ชิ้น</p>
      </a>
    `).join("");
  }

  /* ---------- Render: featured products ----------------------------------------*/
  function renderFeatured() {
    const grid = document.getElementById("featuredGrid");
    if (!grid || typeof getFeaturedProducts !== "function") return;
    const wishlist = readStore(STORAGE_WISHLIST);
    const products = getFeaturedProducts(4);

    grid.innerHTML = products.map(p => {
      const accent = BADGE_ACCENT[p.badge] || CATEGORY_ACCENT[p.category] || "var(--c-gold)";
      return `
      <article class="product-card reveal" data-id="${p.id}" style="--accent: ${accent}">
        <div class="product-card__media">
          ${p.badge ? `<span class="product-card__badge" data-badge="${p.badge}">${p.badgeLabel || p.badge}</span>` : ""}
          <button class="product-card__wishlist ${wishlist.includes(p.id) ? "is-active" : ""}" data-wishlist="${p.id}" aria-label="เพิ่ม/นำ ${p.name} ออกจากรายการที่ถูกใจ">
            <i class="${wishlist.includes(p.id) ? "fa-solid" : "fa-regular"} fa-heart" aria-hidden="true"></i>
          </button>
          <i class="fa-solid ${p.icon}" aria-hidden="true"></i>
        </div>
        <div class="product-card__body">
          <span class="product-card__cat">${p.categoryLabel}</span>
          <h3 class="product-card__name">${p.name}</h3>
          <span class="product-card__rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${p.rating.toFixed(1)} (${p.reviews} รีวิว)</span>
          <div class="product-card__footer">
            <span class="product-card__price">${formatPrice(p.price)}</span>
            <span class="product-card__stock ${p.stock <= 8 ? "is-low" : ""}">${p.stock <= 8 ? "เหลือ " + p.stock + " ชิ้น" : "มีสินค้า"}</span>
          </div>
          <div class="product-card__actions">
            <button class="btn btn--gold btn--sm" data-add-to-cart="${p.id}">เพิ่มลงตะกร้า</button>
            <a class="btn btn--ghost btn--sm" href="product.html?id=${p.id}">ดูรายละเอียด</a>
          </div>
        </div>
      </article>
    `;
    }).join("");

    grid.querySelectorAll("[data-add-to-cart]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-add-to-cart");
        const product = PRODUCTS.find(p => p.id === id);
        addToCart(id);
        showToast(`เพิ่ม ${product ? product.name : "สินค้า"} ลงตะกร้าแล้ว`);
      });
    });

    grid.querySelectorAll("[data-wishlist]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-wishlist");
        const product = PRODUCTS.find(p => p.id === id);
        const nowActive = toggleWishlist(id, btn);
        showToast(`${nowActive ? "เพิ่ม" : "นำ"} ${product ? product.name : "สินค้า"} ${nowActive ? "ลงรายการที่ถูกใจแล้ว" : "ออกจากรายการที่ถูกใจแล้ว"}`);
      });
    });
  }

  /* ---------- Scroll reveal (IntersectionObserver) -----------------------------*/
  function initReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(el => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(el => observer.observe(el));
  }

  /* ---------- Init ---------------------------------------------------------------*/
  document.addEventListener("DOMContentLoaded", () => {
    onScroll();
    renderCategories();
    renderFeatured();
    updateCounts();
    initReveal();
  });
})();
