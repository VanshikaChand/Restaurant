# 🍽️ AURUM — Fine Dining Restaurant Website

A premium, Michelin-starred restaurant website built with **HTML5, Tailwind CSS, and Vanilla JavaScript**.  
Portfolio-ready. Freelance-client ready. Fiverr & Upwork grade.

---

## 📁 Project Structure

```
aurum-restaurant/
├── index.html              ← Main website (all sections)
├── css/
│   └── style.css           ← Full custom stylesheet (CSS variables, animations, responsive)
├── js/
│   ├── main.js             ← All interactivity (loader, navbar, cart, admin, animations)
│   ├── menu-data.js        ← Dynamic menu data (simulates Firebase/CMS)
│   └── firebase-config.js  ← Firebase setup guide + Firestore schema
├── assets/                 ← Place local images/icons here
└── README.md
```

---

## ✨ Features

### Design
- 🖤 Luxury dark theme — Black & Gold palette
- 🪟 Glassmorphism effects
- ✍️ Premium typography (Playfair Display + Cormorant Garamond + Montserrat)
- 📱 Fully responsive — Mobile-first

### Sections
| Section | Feature |
|---|---|
| Loader | Animated gold ring |
| Navbar | Sticky, scrolled state, mobile hamburger |
| Hero | Full-screen with parallax background |
| About | Two-column with stats |
| Stats Bar | Animated number counters |
| Popular Dishes | Cards with cart system |
| Interactive Menu | Tab-filtered menu (Starters / Mains / Desserts / Wines) |
| Chefs | Profile cards with hover border |
| Gallery | CSS grid with lightbox |
| Testimonials | Quote cards |
| QR Menu | Digital menu with SVG QR code |
| Reservation | Full form with success state |
| Contact | Info + Google Maps embed + quick enquiry |
| Footer | Multi-column with newsletter |
| Admin Dashboard | Stats, reservations table, menu manager |

### JavaScript Features
- ⚙️ Scroll reveal animations (IntersectionObserver)
- 📊 Animated stat counters
- 🛒 Add-to-cart system
- 🍽️ Dynamic menu tabs
- 🖼️ Gallery lightbox
- 🌀 Hero parallax
- ⌨️ ESC key closes panels
- 🔗 Active nav link highlighting
- 💬 WhatsApp floating button

---

## 🔥 Firebase Integration

See `js/firebase-config.js` for full setup instructions.

### Quick Start:
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create project → Enable Firestore
3. Replace config values in `firebase-config.js`
4. Add Firebase SDK scripts to `index.html`
5. Use the provided code snippets to connect reservations & menu

### Firestore Collections:
- `reservations/` — Guest bookings
- `menu/` — Dynamic menu items
- `orders/` — Online orders

---

## 🚀 Deployment

### Vercel (Recommended — Free)
```bash
npm i -g vercel
cd aurum-restaurant
vercel
```

### Netlify (Drag & Drop)
1. Go to [netlify.com](https://netlify.com)
2. Drag the `aurum-restaurant/` folder onto the deploy zone
3. Done ✓

### GitHub Pages
```bash
git init
git add .
git commit -m "AURUM Restaurant v2.0"
git remote add origin https://github.com/YOU/aurum-restaurant.git
git push -u origin main
# Enable GitHub Pages in repo Settings → Pages
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

---

## 🎨 Customisation

### Change Colors
Edit CSS variables in `css/style.css`:
```css
:root {
  --gold:       #C9A84C;  /* Primary gold */
  --gold-light: #E8CB7A;  /* Hover gold */
  --obsidian:   #0A0A0A;  /* Main background */
  --charcoal:   #141414;  /* Section background */
}
```

### Update Menu Items
Edit `js/menu-data.js` — or connect to Firestore for live data.

### Update Reservations Logic
In `js/main.js`, find `submitReservation()` and replace the `setTimeout` with a Firebase `addDoc()` call.

### Replace Images
All images use Unsplash CDN. Replace URLs in `index.html` with your own:
```html
<img src="your-image.jpg" alt="...">
```

### Change WhatsApp Number
In `index.html`, update:
```html
<a href="https://wa.me/YOUR_PHONE_NUMBER" class="wa-float">
```

---

## 📦 Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Semantic structure, SEO meta tags |
| Tailwind CSS (CDN) | Utility classes |
| Custom CSS | Luxury design system, animations |
| Vanilla JavaScript | All interactivity |
| Google Fonts | Playfair Display, Cormorant Garamond, Montserrat |
| Firebase (optional) | Reservations, dynamic menu, orders |
| Google Maps Embed | Contact section map |
| Unsplash CDN | Demo photography |

---

## 📄 License

Free for personal and commercial use.  
Credit appreciated but not required.

---

**Built for portfolio excellence. Impress your Fiverr & Upwork clients. 🏆**
