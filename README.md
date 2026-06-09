# 🎮 GameHub Store

India's #1 Gaming Store — React + Vite

## Quick Start

```bash
npm install
npm run dev
```
Open → http://localhost:5173

---

## File Structure

```
gamehub/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              ← entry point
    ├── App.jsx               ← root + routing + state
    ├── context/
    │   └── ThemeContext.jsx  ← dark/light theme + CSS vars
    ├── data/
    │   └── products.js       ← all product & review data
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ProductCard.jsx
    │   └── Toast.jsx
    └── pages/
        ├── Login.jsx         ← animated welcome + auth
        ├── Home.jsx          ← hero + categories + featured + reviews
        ├── Products.jsx      ← gaming gear (chairs/headsets/keyboards/mouse/monitors)
        ├── Games.jsx         ← game CDs (action/sports/racing/adventure)
        ├── Cart.jsx          ← cart with qty controls
        ├── Checkout.jsx      ← 3-step checkout (address → payment → confirm)
        ├── Orders.jsx        ← order history + status tracker
        └── Contact.jsx       ← contact form + info
```

## Features
- 🎨 Dark / Light mode (toggle in navbar)
- 🔐 Login page with animated particles + neon effects
- 🛒 Add to Cart / Buy Now on every product
- 💳 Checkout: UPI · Card · Cash on Delivery
- 📦 Orders page with progress tracker
- ⭐ Customer reviews (auto-rotating highlight)
- 📱 Responsive grid layout
