/* =========================================================
   FreshBite – Online Food Ordering
   All data is stored in JavaScript arrays/objects.
   Cart, wishlist, user and orders are persisted in localStorage.
   ========================================================= */

/* ---------------------------------------------------------
   1. DATA
   --------------------------------------------------------- */

const restaurants = [
  { id: 1, name: "Spice Route Kitchen", cuisine: "Indian", rating: 4.6, priceRange: "$$", icon: "🍛" },
  { id: 2, name: "Bella Napoli",       cuisine: "Italian", rating: 4.4, priceRange: "$$$", icon: "🍕" },
  { id: 3, name: "Dragon Wok",         cuisine: "Chinese", rating: 4.2, priceRange: "$$", icon: "🥡" },
  { id: 4, name: "Burger Barn",        cuisine: "American", rating: 4.5, priceRange: "$", icon: "🍔" },
  { id: 5, name: "Sushi Tide",         cuisine: "Japanese", rating: 4.8, priceRange: "$$$", icon: "🍣" },
  { id: 6, name: "Taco Fiesta",        cuisine: "Mexican", rating: 4.3, priceRange: "$", icon: "🌮" }
];

const foodItems = [
  { id: 101, restaurantId: 1, name: "Paneer Butter Masala", description: "Creamy tomato curry with soft paneer cubes, finished with a swirl of cream.", price: 11.5, category: "Main Course", dietary: ["veg"], icon: "🧈", rating: 4.7,
    ingredients: ["Paneer", "Tomato", "Butter", "Cream", "Garam Masala", "Onion"],
    nutrition: { calories: 420, protein: "14g", carbs: "18g", fat: "30g" } },
  { id: 102, restaurantId: 1, name: "Tandoori Chicken",     description: "Char-grilled chicken marinated overnight in yogurt and tandoori spices.", price: 13.0, category: "Main Course", dietary: ["non-veg", "gluten-free"], icon: "🍗", rating: 4.8,
    ingredients: ["Chicken", "Yogurt", "Tandoori Masala", "Lemon", "Ginger-Garlic Paste"],
    nutrition: { calories: 380, protein: "34g", carbs: "6g", fat: "20g" } },
  { id: 103, restaurantId: 1, name: "Vegetable Biryani",    description: "Fragrant basmati rice layered with roasted vegetables and saffron.", price: 9.5, category: "Rice", dietary: ["veg", "gluten-free"], icon: "🍚", rating: 4.5,
    ingredients: ["Basmati Rice", "Mixed Vegetables", "Saffron", "Fried Onion", "Mint"],
    nutrition: { calories: 460, protein: "9g", carbs: "78g", fat: "12g" } },

  { id: 201, restaurantId: 2, name: "Margherita Pizza",     description: "Classic wood-fired pizza with San Marzano tomatoes, mozzarella and basil.", price: 12.0, category: "Pizza", dietary: ["veg"], icon: "🍕", rating: 4.6,
    ingredients: ["Pizza Dough", "Tomato Sauce", "Mozzarella", "Fresh Basil", "Olive Oil"],
    nutrition: { calories: 560, protein: "22g", carbs: "64g", fat: "22g" } },
  { id: 202, restaurantId: 2, name: "Spaghetti Carbonara",  description: "Silky egg and parmesan sauce tossed with pancetta and cracked pepper.", price: 14.5, category: "Pasta", dietary: ["non-veg"], icon: "🍝", rating: 4.4,
    ingredients: ["Spaghetti", "Egg Yolk", "Parmesan", "Pancetta", "Black Pepper"],
    nutrition: { calories: 640, protein: "26g", carbs: "70g", fat: "26g" } },
  { id: 203, restaurantId: 2, name: "Bruschetta",           description: "Toasted baguette slices topped with diced tomato, garlic and basil.", price: 7.0, category: "Starter", dietary: ["veg"], icon: "🍅", rating: 4.3,
    ingredients: ["Baguette", "Tomato", "Garlic", "Basil", "Olive Oil"],
    nutrition: { calories: 210, protein: "5g", carbs: "30g", fat: "8g" } },

  { id: 301, restaurantId: 3, name: "Kung Pao Chicken",     description: "Wok-tossed chicken with peanuts, dried chilies and a tangy soy glaze.", price: 12.5, category: "Main Course", dietary: ["non-veg"], icon: "🌶️", rating: 4.5,
    ingredients: ["Chicken", "Peanuts", "Dried Chili", "Soy Sauce", "Bell Pepper"],
    nutrition: { calories: 480, protein: "28g", carbs: "24g", fat: "28g" } },
  { id: 302, restaurantId: 3, name: "Vegetable Fried Rice", description: "Wok-fried rice with garden vegetables and a hint of sesame oil.", price: 8.5, category: "Rice", dietary: ["veg", "gluten-free"], icon: "🍚", rating: 4.1,
    ingredients: ["Rice", "Carrot", "Peas", "Spring Onion", "Sesame Oil"],
    nutrition: { calories: 400, protein: "8g", carbs: "72g", fat: "9g" } },
  { id: 303, restaurantId: 3, name: "Pork Dumplings",       description: "Steamed dumplings filled with juicy pork and ginger, served with dip.", price: 9.0, category: "Starter", dietary: ["non-veg"], icon: "🥟", rating: 4.6,
    ingredients: ["Pork", "Dumpling Wrapper", "Ginger", "Scallion", "Soy Sauce"],
    nutrition: { calories: 340, protein: "16g", carbs: "36g", fat: "14g" } },

  { id: 401, restaurantId: 4, name: "Classic Cheeseburger", description: "Juicy beef patty with cheddar, lettuce, tomato and house sauce.", price: 9.0, category: "Burger", dietary: ["non-veg"], icon: "🍔", rating: 4.7,
    ingredients: ["Beef Patty", "Cheddar", "Lettuce", "Tomato", "Brioche Bun"],
    nutrition: { calories: 620, protein: "30g", carbs: "40g", fat: "34g" } },
  { id: 402, restaurantId: 4, name: "Crispy Fries",         description: "Golden, crispy fries salted to perfection.", price: 4.0, category: "Sides", dietary: ["veg", "gluten-free"], icon: "🍟", rating: 4.4,
    ingredients: ["Potato", "Salt", "Vegetable Oil"],
    nutrition: { calories: 340, protein: "4g", carbs: "44g", fat: "16g" } },
  { id: 403, restaurantId: 4, name: "Veggie Burger",        description: "Grilled plant-based patty with fresh greens and chipotle mayo.", price: 8.5, category: "Burger", dietary: ["veg"], icon: "🥬", rating: 4.2,
    ingredients: ["Plant Patty", "Lettuce", "Tomato", "Chipotle Mayo", "Bun"],
    nutrition: { calories: 480, protein: "18g", carbs: "46g", fat: "22g" } },

  { id: 501, restaurantId: 5, name: "Salmon Nigiri Set",    description: "Hand-pressed sushi rice topped with fresh, buttery salmon.", price: 15.0, category: "Sushi", dietary: ["non-veg", "gluten-free"], icon: "🍣", rating: 4.9,
    ingredients: ["Sushi Rice", "Salmon", "Rice Vinegar", "Nori"],
    nutrition: { calories: 380, protein: "24g", carbs: "50g", fat: "8g" } },
  { id: 502, restaurantId: 5, name: "Vegetable Tempura",    description: "Light, crispy battered seasonal vegetables served with dipping sauce.", price: 10.0, category: "Starter", dietary: ["veg"], icon: "🍤", rating: 4.3,
    ingredients: ["Assorted Vegetables", "Tempura Batter", "Dashi Sauce"],
    nutrition: { calories: 320, protein: "6g", carbs: "38g", fat: "16g" } },
  { id: 503, restaurantId: 5, name: "Miso Soup",            description: "Traditional soybean broth with tofu, seaweed and scallion.", price: 4.5, category: "Soup", dietary: ["veg", "gluten-free"], icon: "🍲", rating: 4.2,
    ingredients: ["Miso Paste", "Tofu", "Seaweed", "Scallion", "Dashi"],
    nutrition: { calories: 90, protein: "6g", carbs: "8g", fat: "3g" } },

  { id: 601, restaurantId: 6, name: "Chicken Tacos (3pc)",  description: "Soft corn tortillas filled with spiced chicken, onion and cilantro.", price: 8.0, category: "Tacos", dietary: ["non-veg", "gluten-free"], icon: "🌮", rating: 4.5,
    ingredients: ["Corn Tortilla", "Chicken", "Onion", "Cilantro", "Lime"],
    nutrition: { calories: 430, protein: "24g", carbs: "38g", fat: "18g" } },
  { id: 602, restaurantId: 6, name: "Veggie Burrito Bowl",  description: "Rice bowl with black beans, corn, guacamole and salsa fresca.", price: 9.5, category: "Bowl", dietary: ["veg", "gluten-free"], icon: "🥑", rating: 4.4,
    ingredients: ["Rice", "Black Beans", "Corn", "Guacamole", "Salsa"],
    nutrition: { calories: 520, protein: "14g", carbs: "80g", fat: "16g" } },
  { id: 603, restaurantId: 6, name: "Churros",              description: "Crispy fried dough dusted with cinnamon sugar, served warm.", price: 5.5, category: "Dessert", dietary: ["veg"], icon: "🍩", rating: 4.6,
    ingredients: ["Flour", "Cinnamon", "Sugar", "Vegetable Oil"],
    nutrition: { calories: 300, protein: "3g", carbs: "42g", fat: "14g" } }
];

const specialOffers = [
  { id: "OFF1", title: "20% off your first order", code: "FRESH20", detail: "Use code FRESH20 at checkout" },
  { id: "OFF2", title: "Free delivery over $25",    code: "FREEDEL", detail: "Automatically applied at checkout" },
  { id: "OFF3", title: "Combo Tuesdays",            code: "COMBOTUE", detail: "Save on any main + side combo" }
];

/* ---------------------------------------------------------
   2. STATE (persisted with localStorage)
   --------------------------------------------------------- */

let cart = loadFromStorage("fb_cart", []);
let user = loadFromStorage("fb_user", null);
let wishlist = loadFromStorage("fb_wishlist", []);
let orders = loadFromStorage("fb_orders", []);

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveCart() { localStorage.setItem("fb_cart", JSON.stringify(cart)); }
function saveUser() { localStorage.setItem("fb_user", JSON.stringify(user)); }
function saveWishlist() { localStorage.setItem("fb_wishlist", JSON.stringify(wishlist)); }
function saveOrders() { localStorage.setItem("fb_orders", JSON.stringify(orders)); }

/* ---------------------------------------------------------
   3. NAVIGATION / VIEW SWITCHING
   --------------------------------------------------------- */

let currentRestaurantId = null;
let currentProductId = null;

function showView(viewId, data) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById(viewId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
  const navLink = document.querySelector(`.nav-link[data-view="${viewId}"]`);
  if (navLink) navLink.classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
  closeMobileMenu();

  if (viewId === "view-restaurants") renderRestaurants();
  if (viewId === "view-menu") renderMenu(data);
  if (viewId === "view-product") renderProduct(data);
  if (viewId === "view-cart") renderCart();
  if (viewId === "view-checkout") renderCheckout();
  if (viewId === "view-account") renderAccount();
}

function closeMobileMenu() {
  document.getElementById("nav-links").classList.remove("open");
  document.getElementById("hamburger").classList.remove("open");
}

/* ---------------------------------------------------------
   4. HOME PAGE
   --------------------------------------------------------- */

function renderHome() {
  const catWrap = document.getElementById("home-categories");
  catWrap.innerHTML = restaurants
    .map(r => `<a href="#" class="category-pill" data-cuisine="${r.cuisine}" onclick="goToRestaurantsFiltered(event,'${r.cuisine}')">
        <span class="category-icon">${r.icon}</span>${r.cuisine}
      </a>`)
    .join("");

  const featured = foodItems.slice().sort((a, b) => b.rating - a.rating).slice(0, 6);
  document.getElementById("home-featured").innerHTML = featured.map(foodCardHTML).join("");

  document.getElementById("home-offers").innerHTML = specialOffers
    .map(o => `<div class="offer-card">
        <h4>${o.title}</h4>
        <p>${o.detail}</p>
        <span class="offer-code">${o.code}</span>
      </div>`)
    .join("");
}

function goToRestaurantsFiltered(e, cuisine) {
  e.preventDefault();
  showView("view-restaurants");
  document.getElementById("filter-cuisine").value = cuisine;
  applyRestaurantFilters();
}

/* ---------------------------------------------------------
   5. RESTAURANT LISTING
   --------------------------------------------------------- */

function renderRestaurants() {
  const cuisineSelect = document.getElementById("filter-cuisine");
  if (cuisineSelect.options.length <= 1) {
    const cuisines = [...new Set(restaurants.map(r => r.cuisine))];
    cuisines.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c; opt.textContent = c;
      cuisineSelect.appendChild(opt);
    });
  }
  applyRestaurantFilters();
}

function applyRestaurantFilters() {
  const cuisine = document.getElementById("filter-cuisine").value;
  const minRating = parseFloat(document.getElementById("filter-rating").value) || 0;
  const price = document.getElementById("filter-price").value;

  const filtered = restaurants.filter(r => {
    const cuisineMatch = !cuisine || r.cuisine === cuisine;
    const ratingMatch = r.rating >= minRating;
    const priceMatch = !price || r.priceRange === price;
    return cuisineMatch && ratingMatch && priceMatch;
  });

  const grid = document.getElementById("restaurant-grid");
  grid.innerHTML = filtered.length
    ? filtered.map(r => `
      <div class="restaurant-card" onclick="openRestaurant(${r.id})">
        <div class="restaurant-icon">${r.icon}</div>
        <h3>${r.name}</h3>
        <p class="restaurant-meta">${r.cuisine} &middot; ${r.priceRange}</p>
        <p class="rating">⭐ ${r.rating}</p>
      </div>`).join("")
    : `<p class="empty-msg">No restaurants match your filters.</p>`;
}

function openRestaurant(id) {
  currentRestaurantId = id;
  showView("view-menu", id);
}

/* ---------------------------------------------------------
   6. MENU PAGE
   --------------------------------------------------------- */

function renderMenu(restaurantId) {
  const id = restaurantId || currentRestaurantId;
  currentRestaurantId = id;
  const restaurant = restaurants.find(r => r.id === id);
  document.getElementById("menu-restaurant-name").textContent = restaurant ? `${restaurant.icon} ${restaurant.name}` : "Menu";

  // reset dietary filter buttons
  document.querySelectorAll(".diet-filter-btn").forEach(b => b.classList.remove("active"));
  document.querySelector('.diet-filter-btn[data-diet="all"]').classList.add("active");

  drawMenuItems(id, "all");
}

function drawMenuItems(restaurantId, dietFilter) {
  let items = foodItems.filter(f => f.restaurantId === restaurantId);
  if (dietFilter && dietFilter !== "all") {
    items = items.filter(f => f.dietary.includes(dietFilter));
  }
  const grid = document.getElementById("menu-grid");
  grid.innerHTML = items.length
    ? items.map(foodCardHTML).join("")
    : `<p class="empty-msg">No dishes match this filter.</p>`;
}

function filterMenuByDiet(diet) {
  document.querySelectorAll(".diet-filter-btn").forEach(b => b.classList.remove("active"));
  document.querySelector(`.diet-filter-btn[data-diet="${diet}"]`).classList.add("active");
  drawMenuItems(currentRestaurantId, diet);
}

function dietaryTagHTML(tags) {
  const map = { veg: '<span class="tag tag-veg">Veg</span>', "non-veg": '<span class="tag tag-nonveg">Non-Veg</span>', "gluten-free": '<span class="tag tag-gf">Gluten-Free</span>' };
  return tags.map(t => map[t] || "").join("");
}

function foodCardHTML(item) {
  return `
    <div class="food-card">
      <div class="food-card-img" onclick="openProduct(${item.id})">${item.icon}</div>
      <div class="food-card-body">
        <div class="food-card-tags">${dietaryTagHTML(item.dietary)}</div>
        <h4 onclick="openProduct(${item.id})">${item.name}</h4>
        <p class="food-desc">${item.description}</p>
        <div class="food-card-footer">
          <span class="price">$${item.price.toFixed(2)}</span>
          <button class="btn btn-small" onclick="addToCart(${item.id}, 1)">Add to Cart</button>
        </div>
      </div>
    </div>`;
}

/* ---------------------------------------------------------
   7. PRODUCT DETAIL PAGE
   --------------------------------------------------------- */

function openProduct(id) {
  currentProductId = id;
  showView("view-product", id);
}

function renderProduct(id) {
  const productId = id || currentProductId;
  const item = foodItems.find(f => f.id === productId);
  if (!item) return;
  const restaurant = restaurants.find(r => r.id === item.restaurantId);

  document.getElementById("product-content").innerHTML = `
    <div class="product-image">${item.icon}</div>
    <div class="product-info">
      <p class="product-restaurant">${restaurant ? restaurant.name : ""}</p>
      <h2>${item.name}</h2>
      <div class="food-card-tags">${dietaryTagHTML(item.dietary)}</div>
      <p class="rating">⭐ ${item.rating}</p>
      <p class="product-desc">${item.description}</p>

      <h4>Ingredients</h4>
      <ul class="ingredient-list">${item.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>

      <h4>Nutritional Information</h4>
      <div class="nutrition-grid">
        <div><strong>${item.nutrition.calories}</strong><span>Calories</span></div>
        <div><strong>${item.nutrition.protein}</strong><span>Protein</span></div>
        <div><strong>${item.nutrition.carbs}</strong><span>Carbs</span></div>
        <div><strong>${item.nutrition.fat}</strong><span>Fat</span></div>
      </div>

      <div class="product-actions">
        <span class="price price-large">$${item.price.toFixed(2)}</span>
        <div class="qty-control">
          <button onclick="changeProductQty(-1)">−</button>
          <span id="product-qty">1</span>
          <button onclick="changeProductQty(1)">+</button>
        </div>
      </div>
      <button class="btn btn-block" onclick="addToCart(${item.id}, getProductQty())">Add to Cart</button>
      <button class="btn btn-outline btn-block" onclick="toggleWishlist(${item.id})">${wishlist.includes(item.id) ? "♥ Remove from Wishlist" : "♡ Add to Wishlist"}</button>
    </div>
  `;
}

function getProductQty() {
  return parseInt(document.getElementById("product-qty").textContent, 10);
}

function changeProductQty(delta) {
  const el = document.getElementById("product-qty");
  const newQty = Math.max(1, parseInt(el.textContent, 10) + delta);
  el.textContent = newQty;
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(i => i !== id);
  } else {
    wishlist.push(id);
  }
  saveWishlist();
  renderProduct(id);
}

/* ---------------------------------------------------------
   8. CART
   --------------------------------------------------------- */

function addToCart(id, qty) {
  const existing = cart.find(c => c.itemId === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ itemId: id, qty: qty });
  }
  saveCart();
  updateCartBadge();
  flashCartFeedback();
}

function flashCartFeedback() {
  const badge = document.getElementById("cart-badge");
  badge.classList.add("bump");
  setTimeout(() => badge.classList.remove("bump"), 300);
}

function updateCartBadge() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById("cart-badge").textContent = count;
}

function cartLineItems() {
  return cart
    .map(c => {
      const item = foodItems.find(f => f.id === c.itemId);
      return item ? { ...item, qty: c.qty } : null;
    })
    .filter(Boolean);
}

function renderCart() {
  const lines = cartLineItems();
  const list = document.getElementById("cart-list");

  if (!lines.length) {
    list.innerHTML = `<p class="empty-msg">Your cart is empty. <a href="#" onclick="showView('view-restaurants'); return false;">Browse restaurants</a></p>`;
    document.getElementById("cart-summary").innerHTML = "";
    return;
  }

  list.innerHTML = lines.map(line => `
    <div class="cart-line">
      <div class="cart-line-icon">${line.icon}</div>
      <div class="cart-line-info">
        <h4>${line.name}</h4>
        <p class="price">$${line.price.toFixed(2)} each</p>
      </div>
      <div class="qty-control">
        <button onclick="updateCartQty(${line.id}, -1)">−</button>
        <span>${line.qty}</span>
        <button onclick="updateCartQty(${line.id}, 1)">+</button>
      </div>
      <div class="cart-line-total">$${(line.price * line.qty).toFixed(2)}</div>
      <button class="remove-btn" title="Remove" onclick="removeFromCart(${line.id})">✕</button>
    </div>`).join("");

  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const delivery = subtotal >= 25 ? 0 : 3.99;
  const tax = subtotal * 0.05;
  const total = subtotal + delivery + tax;

  document.getElementById("cart-summary").innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
    <div class="summary-row"><span>Delivery</span><span>${delivery === 0 ? "Free" : "$" + delivery.toFixed(2)}</span></div>
    <div class="summary-row"><span>Tax (5%)</span><span>$${tax.toFixed(2)}</span></div>
    <div class="summary-row summary-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
    <button class="btn btn-block" onclick="showView('view-checkout')">Proceed to Checkout</button>
  `;
}

function updateCartQty(itemId, delta) {
  const line = cart.find(c => c.itemId === itemId);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) cart = cart.filter(c => c.itemId !== itemId);
  saveCart();
  updateCartBadge();
  renderCart();
}

function removeFromCart(itemId) {
  cart = cart.filter(c => c.itemId !== itemId);
  saveCart();
  updateCartBadge();
  renderCart();
}

/* ---------------------------------------------------------
   9. CHECKOUT
   --------------------------------------------------------- */

function renderCheckout() {
  const lines = cartLineItems();
  const orderList = document.getElementById("checkout-order-summary");

  if (!lines.length) {
    orderList.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
    document.getElementById("checkout-form-wrap").style.display = "none";
    return;
  }
  document.getElementById("checkout-form-wrap").style.display = "block";

  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const delivery = subtotal >= 25 ? 0 : 3.99;
  const tax = subtotal * 0.05;
  const total = subtotal + delivery + tax;

  orderList.innerHTML = `
    ${lines.map(l => `<div class="summary-row"><span>${l.qty} × ${l.name}</span><span>$${(l.price * l.qty).toFixed(2)}</span></div>`).join("")}
    <div class="summary-row"><span>Delivery</span><span>${delivery === 0 ? "Free" : "$" + delivery.toFixed(2)}</span></div>
    <div class="summary-row"><span>Tax (5%)</span><span>$${tax.toFixed(2)}</span></div>
    <div class="summary-row summary-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
  `;

  // pre-fill saved address if available
  const addressSelect = document.getElementById("checkout-saved-address");
  if (user && user.addresses && user.addresses.length) {
    addressSelect.style.display = "block";
    addressSelect.innerHTML = `<option value="">Select a saved address</option>` +
      user.addresses.map((a, i) => `<option value="${i}">${a}</option>`).join("");
  } else {
    addressSelect.style.display = "none";
  }
}

function fillSavedAddress() {
  const idx = document.getElementById("checkout-saved-address").value;
  if (idx === "" || !user) return;
  document.getElementById("checkout-address").value = user.addresses[idx];
}

function placeOrder(e) {
  e.preventDefault();
  const lines = cartLineItems();
  if (!lines.length) return;

  const address = document.getElementById("checkout-address").value.trim();
  const payment = document.getElementById("checkout-payment").value;
  const deliveryTime = document.getElementById("checkout-delivery-time").value;

  if (!address) { alert("Please enter a delivery address."); return; }

  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const delivery = subtotal >= 25 ? 0 : 3.99;
  const tax = subtotal * 0.05;
  const total = subtotal + delivery + tax;

  const order = {
    id: "FB" + Date.now(),
    items: lines.map(l => ({ name: l.name, qty: l.qty, price: l.price })),
    address, payment, deliveryTime,
    total: total.toFixed(2),
    date: new Date().toLocaleString(),
    status: "Confirmed"
  };

  orders.unshift(order);
  saveOrders();

  cart = [];
  saveCart();
  updateCartBadge();

  document.getElementById("checkout-form-wrap").innerHTML = `
    <div class="order-confirmation">
      <h3>🎉 Order Placed!</h3>
      <p>Your order <strong>${order.id}</strong> has been confirmed and will arrive ${deliveryTime}.</p>
      <p>Payment method: ${payment} (simulated)</p>
      <button class="btn" onclick="showView('view-home')">Back to Home</button>
      <button class="btn btn-outline" onclick="showView('view-account')">View Order History</button>
    </div>`;
}

/* ---------------------------------------------------------
   10. USER ACCOUNT / LOGIN / REGISTER (simulated)
   --------------------------------------------------------- */

function submitLogin(e) {
  e.preventDefault();
  const name = document.getElementById("login-name").value.trim();
  const email = document.getElementById("login-email").value.trim();
  if (!name || !email) { alert("Please enter name and email."); return; }

  user = user || { name: "", email: "", addresses: [] };
  user.name = name;
  user.email = email;
  saveUser();
  showView("view-account");
}

function logoutUser() {
  user = null;
  localStorage.removeItem("fb_user");
  showView("view-home");
}

function renderAccount() {
  const wrap = document.getElementById("account-content");

  if (!user) {
    wrap.innerHTML = `<p class="empty-msg">You are not logged in. <a href="#" onclick="showView('view-login'); return false;">Login / Register</a></p>`;
    return;
  }

  const wishlistItems = foodItems.filter(f => wishlist.includes(f.id));

  wrap.innerHTML = `
    <div class="account-grid">
      <section class="account-block">
        <h3>Profile</h3>
        <p><strong>Name:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <button class="btn btn-outline" onclick="logoutUser()">Logout</button>
      </section>

      <section class="account-block">
        <h3>Saved Addresses</h3>
        <div id="address-list">
          ${(user.addresses || []).map((a, i) => `<div class="address-item">${a} <button class="remove-btn" onclick="removeAddress(${i})">✕</button></div>`).join("") || "<p class='empty-msg'>No saved addresses yet.</p>"}
        </div>
        <form class="inline-form" onsubmit="addAddress(event)">
          <input type="text" id="new-address" placeholder="Add a new address" required>
          <button class="btn btn-small" type="submit">Add</button>
        </form>
      </section>

      <section class="account-block">
        <h3>Order History</h3>
        ${orders.length ? orders.map(o => `
          <div class="order-item">
            <div class="order-item-head"><strong>${o.id}</strong><span>${o.date}</span></div>
            <p>${o.items.map(i => `${i.qty}× ${i.name}`).join(", ")}</p>
            <p>Total: $${o.total} &middot; Status: ${o.status}</p>
          </div>`).join("") : "<p class='empty-msg'>No orders yet.</p>"}
      </section>

      <section class="account-block">
        <h3>Wishlist</h3>
        ${wishlistItems.length ? `<div class="food-grid">${wishlistItems.map(foodCardHTML).join("")}</div>` : "<p class='empty-msg'>Your wishlist is empty.</p>"}
      </section>
    </div>
  `;
}

function addAddress(e) {
  e.preventDefault();
  const val = document.getElementById("new-address").value.trim();
  if (!val) return;
  user.addresses = user.addresses || [];
  user.addresses.push(val);
  saveUser();
  renderAccount();
}

function removeAddress(index) {
  user.addresses.splice(index, 1);
  saveUser();
  renderAccount();
}

/* ---------------------------------------------------------
   11. CONTACT FORM (simulated)
   --------------------------------------------------------- */

function submitContactForm(e) {
  e.preventDefault();
  document.getElementById("contact-confirmation").textContent = "Thanks for reaching out! We'll get back to you soon.";
  document.getElementById("contact-form").reset();
}

/* ---------------------------------------------------------
   12. INIT
   --------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  renderHome();
  updateCartBadge();
  showView("view-home");

  document.getElementById("hamburger").addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("open");
    document.getElementById("hamburger").classList.toggle("open");
  });
});
