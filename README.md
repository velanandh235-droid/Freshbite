# FreshBite – Online Food Ordering

A fully responsive, front-end-only food ordering website built with **HTML5, CSS3, and vanilla JavaScript**. No backend, database, or authentication service is used — all data lives in JavaScript arrays/objects and is persisted locally with `localStorage`.

## Project Structure

```
FreshBite/
│
├── index.html      # All pages/views (single file, JS-driven view switching)
├── style.css       # All styling, organized by section, fully responsive
├── script.js       # All data + interactivity
├── images/         # Reserved for image assets (dishes are shown with emoji icons)
└── README.md
```

## Pages / Views

1. **Home** – hero banner, cuisine categories, featured dishes, special offers
2. **Restaurant Listing** – grid layout with cuisine, rating, and price filters
3. **Menu Page** – dish image, description, price, dietary tags (Veg / Non-Veg / Gluten-Free)
4. **Product Detail** – description, ingredients, nutrition info, Add to Cart
5. **Shopping Cart** – line items, quantity adjustment, automatic total calculation
6. **Checkout** – delivery address, simulated payment method, delivery time, order summary
7. **User Account** – profile, order history, saved addresses, wishlist
8. **Login / Register** – simulated, front-end only
9. **About Us** – restaurant story, team, awards
10. **Contact Us** – map section, working hours, phone number, contact form

## Data Storage

All data is defined as JavaScript arrays/objects in `script.js`:

```js
restaurants   = [...]
foodItems     = [...]
cart          = []
user          = null
wishlist      = []
orders        = []
```

`cart`, `user`, `wishlist`, and `orders` are optionally persisted to `localStorage` so they survive a page refresh.

## Design

- **Colors:** Orange `#FF6B35`, Cream `#FFF8F0`, Dark Brown `#2D1B12`
- **Typography:** Fredoka (headings) + Nunito (body) for a warm, playful, appetizing feel
- **Layout:** Clean, modern, food-focused, fully responsive (desktop, tablet, mobile)

## How to Run

Simply open `index.html` in any modern web browser. No build step, server, or dependencies required.
