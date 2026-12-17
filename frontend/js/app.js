const API_BASE = "https://thiranex-ecommerce-h9j0.onrender.com/api";
const FEATURED_CATEGORIES = [
  "Grocery",
  "Avocado",
  "Dress",
  "Footwear",
  "Chocolate",
  "Fashion",
  "Electronics",
  "Home"
];

function svgUrl(svgMarkup) {
  return (
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(svgMarkup.replace(/\s+/g, " ").trim())
  );
}

const ARTWORK = {
  Dress: svgUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">' +
      '<rect width="400" height="260" rx="18" fill="#f3e8ff"/>' +
      '<path d="M200 26a12 12 0 1 1 0 24c-6 0-10 4-10 10" fill="none" stroke="#581c87" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M164 64h72l16 34-22 14 32 104H138l32-104-22-14 16-34z" fill="#9333ea" stroke="#4c1d95" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="165" y="108" width="70" height="10" rx="4" fill="#f5d0fe"/>' +
      '<circle cx="200" cy="113" r="7" fill="#db2777"/>' +
      '<circle cx="176" cy="148" r="5" fill="#fdf4ff"/>' +
      '<circle cx="204" cy="165" r="5" fill="#fdf4ff"/>' +
      '<circle cx="228" cy="150" r="5" fill="#fdf4ff"/>' +
      '<text x="200" y="242" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#4c1d95">Dress</text>' +
      "</svg>"
  ),

  Footwear: svgUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">' +
      '<rect width="400" height="260" rx="18" fill="#fae8ff"/>' +
      '<ellipse cx="200" cy="212" rx="115" ry="10" fill="#e9d5ff"/>' +
      '<g transform="rotate(-12 155 130)">' +
        '<rect x="122" y="54" width="64" height="148" rx="32" fill="#9333ea" stroke="#4c1d95" stroke-width="3"/>' +
        '<rect x="130" y="64" width="48" height="128" rx="24" fill="#d8b4fe"/>' +
        '<path d="M126 112 Q154 88 182 112" fill="none" stroke="#581c87" stroke-width="9" stroke-linecap="round"/>' +
        '<circle cx="154" cy="96" r="5" fill="#facc15"/>' +
      '</g>' +
      '<g transform="rotate(12 245 130)">' +
        '<rect x="214" y="54" width="64" height="148" rx="32" fill="#9333ea" stroke="#4c1d95" stroke-width="3"/>' +
        '<rect x="222" y="64" width="48" height="128" rx="24" fill="#d8b4fe"/>' +
        '<path d="M218 112 Q246 88 274 112" fill="none" stroke="#581c87" stroke-width="9" stroke-linecap="round"/>' +
        '<circle cx="246" cy="96" r="5" fill="#facc15"/>' +
      '</g>' +
      '<text x="200" y="244" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#4c1d95">Slippers</text>' +
      "</svg>"
  ),

  Chocolate: svgUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">' +
      '<rect width="400" height="260" rx="18" fill="#fdf2f8"/>' +
      '<path d="M114 52h172v40l-14-6-14 6-14-6-14 6-15-6-15 6-15-6-15 6-14-6v-40z" fill="#6b21a8" stroke="#3b0764" stroke-width="3"/>' +
      '<rect x="144" y="64" width="112" height="15" rx="6" fill="#f5d0fe"/>' +
      '<rect x="124" y="88" width="152" height="122" rx="10" fill="#5c2c16" stroke="#3b180a" stroke-width="3"/>' +
      '<rect x="136" y="100" width="38" height="28" rx="4" fill="#7c3f22"/>' +
      '<rect x="181" y="100" width="38" height="28" rx="4" fill="#7c3f22"/>' +
      '<rect x="226" y="100" width="38" height="28" rx="4" fill="#7c3f22"/>' +
      '<rect x="136" y="136" width="38" height="28" rx="4" fill="#7c3f22"/>' +
      '<rect x="181" y="136" width="38" height="28" rx="4" fill="#7c3f22"/>' +
      '<rect x="226" y="136" width="38" height="28" rx="4" fill="#7c3f22"/>' +
      '<rect x="136" y="172" width="38" height="28" rx="4" fill="#7c3f22"/>' +
      '<rect x="181" y="172" width="38" height="28" rx="4" fill="#7c3f22"/>' +
      '<rect x="226" y="172" width="38" height="28" rx="4" fill="#7c3f22"/>' +
      '<text x="200" y="242" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#4c1d95">Chocolate</text>' +
      "</svg>"
  ),

  Avocado: svgUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">' +
      '<rect width="400" height="260" rx="18" fill="#ecfdf5"/>' +
      '<path d="M200 44c32 0 54 44 54 96 0 42-22 68-54 68s-54-26-54-68c0-52 22-96 54-96z" fill="#15803d" stroke="#14532d" stroke-width="3.5"/>' +
      '<path d="M200 58c24 0 40 36 40 80 0 34-16 54-40 54s-40-20-40-54c0-44 16-80 40-80z" fill="#bef264"/>' +
      '<circle cx="200" cy="152" r="24" fill="#78350f" stroke="#451a03" stroke-width="3"/>' +
      '<circle cx="192" cy="144" r="6" fill="#a16207"/>' +
      '<text x="200" y="242" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#14532d">Avocado</text>' +
      "</svg>"
  ),

  Fashion: svgUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">' +
      '<rect width="400" height="260" rx="18" fill="#ede9fe"/>' +
      '<path d="M132 62l34-18h68l34 18 24 40-32 18-16-26v112H148V94l-16 26-32-18 32-40z" fill="#7e22ce" stroke="#4c1d95" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M174 44c6 14 46 14 52 0" fill="none" stroke="#f5d0fe" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="200" cy="128" r="20" fill="#faf5ff"/>' +
      '<polygon points="200,113 204,123 215,123 206,130 210,140 200,134 190,140 194,130 185,123 196,123" fill="#9333ea"/>' +
      '<text x="200" y="242" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#4c1d95">Fashion</text>' +
      "</svg>"
  ),

  Grocery: svgUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">' +
      '<rect width="400" height="260" rx="18" fill="#f5f3ff"/>' +
      '<path d="M170 76c0-18 60-18 60 0" fill="none" stroke="#581c87" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="126" y="76" width="148" height="130" rx="12" fill="#6b21a8" stroke="#3b0764" stroke-width="3"/>' +
      '<rect x="144" y="106" width="112" height="68" rx="8" fill="#faf5ff"/>' +
      '<circle cx="178" cy="138" r="15" fill="#ec4899"/>' +
      '<path d="M178 121v-6" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="224" cy="142" r="14" fill="#facc15"/>' +
      '<text x="200" y="242" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#4c1d95">Grocery</text>' +
      "</svg>"
  ),

  Electronics: svgUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">' +
      '<rect width="400" height="260" rx="18" fill="#eef2ff"/>' +
      '<path d="M132 145v-22a68 68 0 0 1 136 0v22" fill="none" stroke="#4c1d95" stroke-width="8" stroke-linecap="round"/>' +
      '<rect x="114" y="132" width="28" height="54" rx="12" fill="#7e22ce"/>' +
      '<rect x="258" y="132" width="28" height="54" rx="12" fill="#7e22ce"/>' +
      '<rect x="164" y="136" width="72" height="44" rx="8" fill="#f5f3ff" stroke="#6b21a8" stroke-width="2.5"/>' +
      '<circle cx="200" cy="158" r="9" fill="#c026d3"/>' +
      '<text x="200" y="242" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#4c1d95">Electronics</text>' +
      "</svg>"
  ),

  Home: svgUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">' +
      '<rect width="400" height="260" rx="18" fill="#faf5ff"/>' +
      '<path d="M145 110l25-44h60l25 44H145z" fill="#a855f7" stroke="#581c87" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="200" y1="110" x2="200" y2="188" stroke="#581c87" stroke-width="6"/>' +
      '<rect x="172" y="188" width="56" height="14" rx="6" fill="#6b21a8"/>' +
      '<text x="200" y="242" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#4c1d95">Home</text>' +
      "</svg>"
  )
};

function getArtworkByItem(product) {
  const titleText = `${product.title || ""} ${product.name || ""}`.toLowerCase();
  const descText = String(product.description || "").toLowerCase();
  const catText = String(product.category || "").trim().toLowerCase();
  const combined = `${titleText} ${descText}`;

  if (
    combined.includes("chocolate") ||
    combined.includes("dairy milk") ||
    combined.includes("dairymilk") ||
    combined.includes("chocolaty") ||
    catText.includes("chocolat")
  ) {
    return ARTWORK.Chocolate;
  }

  if (
    combined.includes("dress") ||
    combined.includes("frock") ||
    combined.includes("kurti") ||
    catText.includes("dress")
  ) {
    return ARTWORK.Dress;
  }

  if (
    combined.includes("avocado") ||
    catText.includes("avocado")
  ) {
    return ARTWORK.Avocado;
  }

  if (
    combined.includes("footwear") ||
    combined.includes("slipper") ||
    combined.includes("sandal") ||
    combined.includes("shoe") ||
    combined.includes("sneaker") ||
    combined.includes("comfy walk") ||
    catText.includes("foot") ||
    catText.includes("slipper")
  ) {
    return ARTWORK.Footwear;
  }

  const catKey = Object.keys(ARTWORK).find((k) => k.toLowerCase() === catText);
  return catKey ? ARTWORK[catKey] : ARTWORK.Grocery;
}

function getProductImage(product) {
  return getArtworkByItem(product);
}

const FALLBACK_PRODUCTS = [
  {
    _id: "demo-1",
    title: "Floral Midi Dress",
    category: "Dress",
    price: 699,
    mrp: 999,
    discountPct: 30,
    stock: 12,
    description: "Soft breathable fabric daily wear dress",
    image: ARTWORK.Dress
  },
  {
    _id: "demo-2",
    title: "BerryBox Silk Chocolate Bar",
    category: "Chocolate",
    price: 180,
    mrp: 220,
    discountPct: 18,
    stock: 25,
    description: "Rich creamy milk chocolate bar",
    image: ARTWORK.Chocolate
  },
  {
    _id: "demo-3",
    title: "Comfort Strap Slippers",
    category: "Footwear",
    price: 499,
    mrp: 799,
    discountPct: 38,
    stock: 10,
    description: "Lightweight cushioned slippers for everyday comfort",
    image: ARTWORK.Footwear
  },
  {
    _id: "demo-4",
    title: "Fresh Hass Avocado Pack",
    category: "Avocado",
    price: 249,
    mrp: 299,
    discountPct: 17,
    stock: 14,
    description: "Creamy ripe avocados for salads & bowls",
    image: ARTWORK.Avocado
  },
  {
    _id: "demo-5",
    title: "Oversized Graphic Tee",
    category: "Fashion",
    price: 399,
    mrp: 599,
    discountPct: 33,
    stock: 15,
    description: "Relaxed fit cotton fashion t-shirt",
    image: ARTWORK.Fashion
  },
  {
    _id: "demo-6",
    title: "Organic Basmati Rice 5kg",
    category: "Grocery",
    price: 420,
    mrp: 520,
    discountPct: 19,
    stock: 20,
    description: "Aromatic aged grains for daily meals",
    image: ARTWORK.Grocery
  }
];

function getToken() {
  return localStorage.getItem("token");
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem("wishlist") || "[]");
  } catch {
    return [];
  }
}

let onlyWishlist = false;
let promoDiscountRate = 0;

function toggleWishlistOnly() {
  onlyWishlist = !onlyWishlist;
  showToast(onlyWishlist ? "Showing Wishlist items" : "Showing all products");
  filterProducts();
}

function toggleWishlist(productId) {
  const list = getWishlist();
  const idx = list.indexOf(productId);
  if (idx === -1) {
    list.push(productId);
    showToast("Saved to Wishlist ♥");
  } else {
    list.splice(idx, 1);
    showToast("Removed from Wishlist");
  }
  localStorage.setItem("wishlist", JSON.stringify(list));
  renderNavbar();
  filterProducts();
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  showToast("Logged out successfully");
  setTimeout(() => {
    window.location.href = "login.html";
  }, 400);
}

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function computePricing(product) {
  const price = Number(product.price) || 0;
  const rawMrp = Number(product.mrp) || 0;
  const mrp = rawMrp > price ? rawMrp : Math.round(price * 1.25);
  const discountPct =
    Number(product.discountPct) > 0
      ? Number(product.discountPct)
      : Math.max(5, Math.round(((mrp - price) / Math.max(mrp, 1)) * 100));
  return { price, mrp, discountPct };
}

function renderNavbar() {
  const sideNav = document.getElementById("sidebar-nav");
  const userBadge = document.getElementById("user-badge");
  const sideCount = document.getElementById("side-cart-count");
  const sideTotal = document.getElementById("side-cart-total");

  const user = getUser();
  const cart = getCart();
  const wishCount = getWishlist().length;
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (sideCount) sideCount.textContent = `${cartCount} item${cartCount === 1 ? "" : "s"}`;
  if (sideTotal) sideTotal.textContent = `₹${cartTotal.toLocaleString()}`;
  if (userBadge) userBadge.textContent = user ? `Hi, ${user.name}` : "Guest";

  if (sideNav) {
    sideNav.innerHTML =
      '<a href="index.html" class="active">Home</a>' +
      (user ? '<a href="orders.html">My Orders</a>' : "") +
      (user && user.role === "admin" ? '<a href="admin.html">Admin Panel</a>' : "") +
      `<a href="#cart-section">Cart (${cartCount})</a>` +
      `<button type="button" onclick="toggleWishlistOnly()">Wishlist (${wishCount})</button>` +
      (user
        ? '<button type="button" onclick="logout()">Logout</button>'
        : '<a href="login.html">Login</a>');
  }
}

function getStockBadge(stock) {
  const qty = Number(stock) || 0;
  if (qty <= 0) return '<span class="badge badge-out">Out of Stock</span>';
  if (qty <= 5) return `<span class="badge badge-low">Only ${qty} left</span>`;
  return '<span class="badge badge-ok">In Stock</span>';
}

let allProducts = [];

async function loadProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  grid.innerHTML = '<p class="muted">Loading products...</p>';
  try {
    const res = await fetch(`${API_BASE}/products`);
    const data = await res.json();
    const apiProducts = Array.isArray(data) ? data : data.products || [];
    allProducts = apiProducts.length ? apiProducts : FALLBACK_PRODUCTS;
  } catch {
    allProducts = FALLBACK_PRODUCTS;
    showToast("Backend offline — showing sample BerryBox items");
  }

  populateCategories(allProducts);
  filterProducts();
}

function populateCategories(products) {
  const select = document.getElementById("category-filter");
  const topBar = document.getElementById("top-category-bar");
  const sideCats = document.getElementById("sidebar-categories");

  const fromProducts = products.map((p) => p.category).filter(Boolean);
  const categories = [...new Set([...FEATURED_CATEGORIES, ...fromProducts])];
  const activeCat = select?.value || "all";

  if (select) {
    select.innerHTML =
      '<option value="all">All Categories</option>' +
      categories.map((c) => `<option value="${c}">${c}</option>`).join("");
    select.value = activeCat;
  }

  if (topBar) {
    topBar.innerHTML =
      `<button type="button" class="cat-pill ${activeCat === "all" ? "active" : ""}" onclick="selectCategory('all')">All</button>` +
      categories
        .map(
          (c) =>
            `<button type="button" class="cat-pill ${
              activeCat.toLowerCase() === c.toLowerCase() ? "active" : ""
            }" onclick="selectCategory('${c}')">${c}</button>`
        )
        .join("");
  }

  if (sideCats) {
    sideCats.innerHTML =
      `<button type="button" class="side-cat-btn ${activeCat === "all" ? "active" : ""}" onclick="selectCategory('all')">All Categories</button>` +
      categories
        .map(
          (c) =>
            `<button type="button" class="side-cat-btn ${
              activeCat.toLowerCase() === c.toLowerCase() ? "active" : ""
            }" onclick="selectCategory('${c}')">${c}</button>`
        )
        .join("");
  }
}

function selectCategory(cat) {
  onlyWishlist = false;
  const sel = document.getElementById("category-filter");
  if (sel) sel.value = cat;
  populateCategories(allProducts);
  filterProducts();
}

function syncAndFilter() {
  onlyWishlist = false;
  populateCategories(allProducts);
  filterProducts();
}

function resetFilters() {
  onlyWishlist = false;
  const search = document.getElementById("search-input");
  const sel = document.getElementById("category-filter");
  const sort = document.getElementById("sort-filter");
  if (search) search.value = "";
  if (sel) sel.value = "all";
  if (sort) sort.value = "default";
  populateCategories(allProducts);
  filterProducts();
}

function filterProducts() {
  const q = (document.getElementById("search-input")?.value || "").toLowerCase().trim();
  const cat = document.getElementById("category-filter")?.value || "all";
  const sort = document.getElementById("sort-filter")?.value || "default";
  const wishIds = getWishlist();

  const heading = document.getElementById("products-heading");
  if (heading) {
    heading.textContent = onlyWishlist
      ? "My Wishlist"
      : cat === "all"
      ? "Trending Products"
      : `${cat} Products`;
  }

  let filtered = allProducts.filter((p) => {
    const matchesWish = !onlyWishlist || wishIds.includes(p._id);
    const matchesText =
      (p.title || p.name || "").toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q);
    const matchesCat = cat === "all" || (p.category || "").toLowerCase() === cat.toLowerCase();
    return matchesWish && matchesText && matchesCat;
  });

  if (sort === "low-high") {
    filtered = [...filtered].sort((a, b) => Number(a.price) - Number(b.price));
  } else if (sort === "high-low") {
    filtered = [...filtered].sort((a, b) => Number(b.price) - Number(a.price));
  }

  renderProducts(filtered);
}

function renderProducts(products) {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  if (!products.length) {
    grid.innerHTML =
      '<div style="grid-column:1/-1; background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); padding:20px;">' +
      '<p class="muted" style="margin-bottom:10px;">No products found for this filter.</p>' +
      '<button type="button" class="btn btn-secondary" onclick="resetFilters()">Show All Products</button>' +
      "</div>";
    return;
  }

  const wishlist = getWishlist();

  grid.innerHTML = products
    .map((p, idx) => {
      const id = p._id;
      const title = p.title || p.name || "Untitled Product";
      const img = getProductImage(p);
      const stock = Number(p.stock) || 0;
      const { price, mrp, discountPct } = computePricing(p);
      const wished = wishlist.includes(id);

      return (
        '<div class="card">' +
        "<div>" +
        `<span class="discount-tag">-${discountPct}%</span>` +
        `<button type="button" class="wish-btn" title="Wishlist" onclick="toggleWishlist('${id}')">${
          wished ? "♥" : "♡"
        }</button>` +
        `<img id="prod-img-${idx}" class="card-img" src="${img}" alt="${title}" onclick="openQuickView('${id}')" />` +
        '<div style="display:flex; justify-content:space-between; align-items:flex-start; margin-top:10px; gap:6px;">' +
        `<h3 style="font-size:0.98rem; cursor:pointer;" onclick="openQuickView('${id}')">${title}</h3>` +
        getStockBadge(stock) +
        "</div>" +
        `<div class="rating-line">&#9733; 4.4 <span class="muted">&bull; ${p.category || "General"}</span></div>` +
        `<p class="muted">${p.description || ""}</p>` +
        "</div>" +
        "<div>" +
        '<div class="price-row">' +
        `<span class="price">₹${price.toLocaleString()}</span>` +
        `<span class="mrp">₹${mrp.toLocaleString()}</span>` +
        `<span class="offer-text">${discountPct}% off</span>` +
        "</div>" +
        `<button type="button" class="btn" style="width:100%;" ${
          stock <= 0 ? "disabled" : ""
        } onclick="addToCart('${id}')">${stock <= 0 ? "Out of Stock" : "Add to Cart"}</button>` +
        "</div>" +
        "</div>"
      );
    })
    .join("");

  products.forEach((p, idx) => {
    const el = document.getElementById(`prod-img-${idx}`);
    if (el) {
      el.onerror = () => {
        el.onerror = null;
        el.src = getArtworkByItem(p);
      };
    }
  });
}

function openQuickView(productId) {
  const p = allProducts.find((item) => item._id === productId);
  const modal = document.getElementById("quick-modal");
  if (!p || !modal) return;

  const stock = Number(p.stock) || 0;
  const { price, mrp, discountPct } = computePricing(p);

  document.getElementById("qv-title").textContent = p.title || p.name || "Product";
  document.getElementById("qv-img").src = getProductImage(p);
  document.getElementById("qv-desc").textContent = p.description || "Freshly stocked on BerryBox.";
  document.getElementById("qv-price-wrap").innerHTML =
    `<span class="price">₹${price.toLocaleString()}</span>` +
    `<span class="mrp">₹${mrp.toLocaleString()}</span>` +
    `<span class="offer-text">(${discountPct}% off)</span>`;
  document.getElementById("qv-stock").innerHTML = getStockBadge(stock);

  const btn = document.getElementById("qv-add-btn");
  btn.disabled = stock <= 0;
  btn.textContent = stock <= 0 ? "Out of Stock" : "Add to Cart";
  btn.onclick = () => {
    addToCart(productId);
    closeQuickView();
  };

  modal.classList.add("open");
}

function closeQuickView() {
  document.getElementById("quick-modal")?.classList.remove("open");
}

function addToCart(productId) {
  const product = allProducts.find((p) => p._id === productId);
  if (!product) return;

  const stock = Number(product.stock) || 0;
  if (stock <= 0) {
    showToast("This item is out of stock");
    return;
  }

  const cart = getCart();
  const existing = cart.find((item) => item.productId === productId);

  if (existing) {
    if (existing.quantity + 1 > stock) {
      showToast(`Only ${stock} units available`);
      return;
    }
    existing.quantity += 1;
    existing.stock = stock;
  } else {
    cart.push({
      productId,
      title: product.title || product.name || "Product",
      price: Number(product.price) || 0,
      stock,
      quantity: 1
    });
  }

  saveCart(cart);
  renderNavbar();
  renderCart();
  showToast("Added to cart");
}

function updateCartQty(productId, delta) {
  const cart = getCart();
  const idx = cart.findIndex((i) => i.productId === productId);
  if (idx === -1) return;

  const nextQty = cart[idx].quantity + delta;
  if (nextQty <= 0) {
    cart.splice(idx, 1);
    showToast("Removed from cart");
  } else if (nextQty > (Number(cart[idx].stock) || 999)) {
    showToast(`Max stock reached (${cart[idx].stock})`);
    return;
  } else {
    cart[idx].quantity = nextQty;
  }

  saveCart(cart);
  renderNavbar();
  renderCart();
}

function clearCart() {
  saveCart([]);
  promoDiscountRate = 0;
  renderNavbar();
  renderCart();
  showToast("Cart cleared");
}

function applyPromo() {
  const code = (document.getElementById("promo-input")?.value || "").trim().toUpperCase();
  if (code === "BERRY10") {
    promoDiscountRate = 0.1;
    showToast("BERRY10 applied — 10% off!");
  } else {
    promoDiscountRate = 0;
    showToast("Invalid code. Try BERRY10");
  }
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const delMsg = document.getElementById("delivery-msg");
  const delBar = document.getElementById("delivery-bar");
  if (!container) return;

  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const payable = Math.max(0, Math.round(subtotal * (1 - promoDiscountRate)));
  const threshold = 499;
  const pct = Math.min(100, Math.round((payable / threshold) * 100));

  if (delBar) delBar.style.width = `${pct}%`;
  if (delMsg) {
    delMsg.textContent =
      payable >= threshold
        ? "Unlocked Free Delivery!"
        : `Add ₹${(threshold - payable).toLocaleString()} more for Free Delivery`;
  }

  if (!cart.length) {
    container.innerHTML = '<p class="muted">Your cart is empty.</p>';
    if (totalEl) totalEl.textContent = "₹0";
    return;
  }

  container.innerHTML = cart
    .map(
      (item) =>
        '<div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border); gap:12px;">' +
        "<div>" +
        `<strong>${item.title}</strong>` +
        `<div class="muted">₹${item.price.toLocaleString()} each</div>` +
        "</div>" +
        '<div style="display:flex; align-items:center; gap:6px;">' +
        `<button type="button" class="btn btn-secondary" onclick="updateCartQty('${item.productId}', -1)">-</button>` +
        `<span style="min-width:24px; text-align:center; font-weight:700;">${item.quantity}</span>` +
        `<button type="button" class="btn btn-secondary" onclick="updateCartQty('${item.productId}', 1)">+</button>` +
        `<strong style="margin-left:8px;">₹${(item.price * item.quantity).toLocaleString()}</strong>` +
        "</div>" +
        "</div>"
    )
    .join("");

  if (totalEl) {
    totalEl.textContent =
      promoDiscountRate > 0
        ? `₹${payable.toLocaleString()} (10% off ₹${subtotal.toLocaleString()})`
        : `₹${payable.toLocaleString()}`;
  }
}

async function placeOrder(event) {
  if (event) event.preventDefault();
  const token = getToken();
  if (!token) {
    showToast("Please login first to place an order");
    setTimeout(() => (window.location.href = "login.html"), 600);
    return;
  }

  const cart = getCart();
  if (!cart.length) {
    showToast("Your cart is empty");
    return;
  }

  const addressInput = document.getElementById("shipping-address");
  const shippingAddress = addressInput ? addressInput.value.trim() : "";
  if (!shippingAddress) {
    showToast("Please enter a shipping address");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        items: cart.map((i) => ({ product: i.productId, quantity: i.quantity })),
        shippingAddress
      })
    });

    const data = await res.json();
    if (!res.ok) {
      showToast(data.message || "Order failed");
      return;
    }

    saveCart([]);
    promoDiscountRate = 0;
    if (addressInput) addressInput.value = "";
    renderNavbar();
    renderCart();
    loadProducts();
    showToast("Order placed successfully!");
  } catch {
    showToast("Network error while placing order");
  }
}

function renderStatusPill(status) {
  const safe = status || "Pending";
  return `<span class="status-pill status-${safe}">${safe}</span>`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  loadProducts();
  renderCart();
});