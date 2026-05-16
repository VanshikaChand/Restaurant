/* ═══════════════════════════════════════════════════
   AURUM Fine Dining — Main JavaScript
   Author: AURUM Studio
   Version: 2.0
   ═══════════════════════════════════════════════════ */

/* ─────────────────────────────────────────
   1. LOADER
───────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1500);
});

/* ─────────────────────────────────────────
   2. STICKY NAVBAR + SHOW RESERVE BUTTON
───────────────────────────────────────── */
const navbar     = document.getElementById('navbar');
const navReserve = document.getElementById('nav-reserve');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    if (navReserve) navReserve.style.display = 'inline-block';
  } else {
    navbar.classList.remove('scrolled');
    if (navReserve) navReserve.style.display = 'none';
  }
});

/* ─────────────────────────────────────────
   3. MOBILE MENU TOGGLE
───────────────────────────────────────── */
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('open');
}
// Expose globally
window.toggleMobileMenu = toggleMobileMenu;

/* ─────────────────────────────────────────
   4. SCROLL REVEAL ANIMATIONS
───────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
  .forEach(el => revealObserver.observe(el));

/* ─────────────────────────────────────────
   5. ANIMATED STATISTICS COUNTER
───────────────────────────────────────── */
function animateValue(el, start, end, duration) {
  const range     = end - start;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-in-out quad
    const eased = progress < 0.5
      ? 2 * progress * progress
      : -1 + (4 - 2 * progress) * progress;

    el.textContent = Math.floor(start + range * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsGrid = document.getElementById('stats-grid');
if (statsGrid) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('[data-target]').forEach(el => {
          animateValue(el, 0, parseInt(el.dataset.target), 2000);
        });
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });

  statsObserver.observe(statsGrid);
}

/* ─────────────────────────────────────────
   6. INTERACTIVE MENU TABS
───────────────────────────────────────── */
function renderMenuItems(items) {
  const half = Math.ceil(items.length / 2);
  const cols  = [items.slice(0, half), items.slice(half)];

  return cols.map(col => {
    const itemsHTML = col.map(item => `
      <div class="menu-item">
        <div class="menu-item-dot"></div>
        <div style="flex:1;">
          <div class="menu-item-name">${item.name}</div>
          <div class="menu-item-desc">${item.desc}</div>
        </div>
        <div class="menu-item-line"></div>
        <div class="menu-item-price">${item.price}</div>
      </div>
    `).join('');
    return `<div>${itemsHTML}</div>`;
  }).join('');
}

function switchTab(btn, tab) {
  // Update active tab button
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  // Render items
  const content = document.getElementById('menu-content');
  if (content && menuData[tab]) {
    content.style.opacity = '0';
    content.style.transform = 'translateY(10px)';
    content.style.transition = 'all 0.3s ease';

    setTimeout(() => {
      content.innerHTML = renderMenuItems(menuData[tab]);
      content.style.opacity = '1';
      content.style.transform = 'translateY(0)';
    }, 200);
  }
}
window.switchTab = switchTab;

// Initialise first tab on page load
document.addEventListener('DOMContentLoaded', () => {
  const firstTab = document.querySelector('.menu-tab');
  if (firstTab) switchTab(firstTab, 'starters');
});

/* ─────────────────────────────────────────
   7. CART SYSTEM
───────────────────────────────────────── */
let cart = {};

function addToCart(btn, name, price) {
  if (cart[name]) {
    cart[name].qty++;
  } else {
    cart[name] = { price, qty: 1 };
  }

  // Visual feedback on button
  btn.textContent = '✓';
  btn.style.background = 'var(--gold)';
  btn.style.color = 'var(--obsidian)';
  setTimeout(() => {
    btn.textContent = '+';
    btn.style.background = 'transparent';
    btn.style.color = 'var(--gold)';
  }, 1200);

  renderCart();
}

function renderCart() {
  const keys    = Object.keys(cart);
  const cartEl  = document.getElementById('cart');
  const itemsEl = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  if (!keys.length) {
    if (cartEl) cartEl.style.display = 'none';
    return;
  }

  if (cartEl) cartEl.style.display = 'block';

  let total = 0;
  const html = keys.map(k => {
    const item = cart[k];
    total += item.price * item.qty;
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;
                  padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
        <div>
          <div style="font-size:13px;color:#d8cfc4;font-family:'Playfair Display',serif;">${k}</div>
          <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">Qty: ${item.qty}</div>
        </div>
        <div style="font-family:'Playfair Display',serif;color:var(--gold);">$${item.price * item.qty}</div>
      </div>
    `;
  }).join('');

  if (itemsEl) itemsEl.innerHTML = html;
  if (totalEl) totalEl.textContent = '$' + total;
}

function clearCart() {
  cart = {};
  const cartEl = document.getElementById('cart');
  if (cartEl) cartEl.style.display = 'none';
}

function placeOrder() {
  const section = document.getElementById('reservation');
  if (section) section.scrollIntoView({ behavior: 'smooth' });
}

// Expose cart functions globally
window.addToCart  = addToCart;
window.clearCart  = clearCart;
window.placeOrder = placeOrder;

/* ─────────────────────────────────────────
   8. RESERVATION FORM SUBMISSION
   (In production: write to Firebase Firestore)
───────────────────────────────────────── */
function submitReservation(e) {
  e.preventDefault();

  const btn = e.target.querySelector('button[type=submit]');
  if (btn) {
    btn.textContent  = 'Processing…';
    btn.disabled     = true;
    btn.style.opacity = '0.7';
  }

  // Simulate network request (replace with Firebase call in production)
  setTimeout(() => {
    const form    = document.getElementById('res-form');
    const success = document.getElementById('reservation-success');
    if (form)    form.style.display    = 'none';
    if (success) success.style.display = 'block';

    /* ── Firebase integration placeholder ──
    import { db } from './firebase-config.js';
    import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

    await addDoc(collection(db, 'reservations'), {
      firstName: formData.firstName,
      lastName:  formData.lastName,
      email:     formData.email,
      date:      formData.date,
      time:      formData.time,
      guests:    formData.guests,
      createdAt: serverTimestamp(),
    });
    ────────────────────────────────────── */
  }, 1800);
}
window.submitReservation = submitReservation;

/* ─────────────────────────────────────────
   9. ADMIN DASHBOARD
───────────────────────────────────────── */
function toggleAdmin(e) {
  if (e) e.preventDefault();
  const panel = document.getElementById('admin-panel');
  if (!panel) return;

  panel.classList.toggle('open');
  if (panel.classList.contains('open')) {
    populateReservationsTable();
  }
}
window.toggleAdmin = toggleAdmin;

function showAdminTab(tab) {
  const tabs = ['overview', 'reservations', 'menu-mgr', 'orders'];

  tabs.forEach(t => {
    const content = document.getElementById('admin-' + t);
    const navItem = document.getElementById('tab-' + t);

    if (content) content.style.display = t === tab ? 'block' : 'none';
    if (navItem) {
      navItem.classList.toggle('active', t === tab);
    }
  });
}
window.showAdminTab = showAdminTab;

function populateReservationsTable() {
  const tbody = document.getElementById('res-table-body');
  if (!tbody || !reservations) return;

  tbody.innerHTML = reservations.map(r => `
    <tr>
      <td style="padding:12px;font-family:'Playfair Display',serif;font-size:0.95rem;color:#d8cfc4;">${r.guest}</td>
      <td style="padding:12px;font-size:12px;color:var(--text-secondary);">${r.time}</td>
      <td style="padding:12px;font-size:12px;color:var(--text-secondary);">${r.guests}</td>
      <td style="padding:12px;font-size:12px;color:var(--text-secondary);">${r.exp}</td>
      <td style="padding:12px;">
        <span class="badge ${r.status === 'Confirmed' ? 'badge-green' : 'badge-gold'}">${r.status}</span>
      </td>
    </tr>
  `).join('');
}

/* ─────────────────────────────────────────
   10. SMOOTH HOVER EFFECTS — NEWSLETTER BTN
───────────────────────────────────────── */
const newsletterBtn = document.querySelector('.newsletter-btn');
if (newsletterBtn) {
  newsletterBtn.addEventListener('mouseover', () => newsletterBtn.style.background = 'var(--gold-light)');
  newsletterBtn.addEventListener('mouseout',  () => newsletterBtn.style.background = 'var(--gold)');
}

/* ─────────────────────────────────────────
   11. KEYBOARD NAVIGATION — ESC closes menus
───────────────────────────────────────── */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Close mobile menu
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu && mobileMenu.classList.contains('open')) {
      mobileMenu.classList.remove('open');
    }
    // Close admin panel
    const adminPanel = document.getElementById('admin-panel');
    if (adminPanel && adminPanel.classList.contains('open')) {
      adminPanel.classList.remove('open');
    }
  }
});

/* ─────────────────────────────────────────
   12. ACTIVE NAV LINK ON SCROLL
───────────────────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === '#' + entry.target.id
          ? 'var(--gold)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ─────────────────────────────────────────
   13. GALLERY LIGHTBOX (basic)
───────────────────────────────────────── */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (!img) return;

    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(0,0,0,0.92);
      z-index:3000;display:flex;align-items:center;justify-content:center;cursor:pointer;
    `;
    const bigImg = document.createElement('img');
    bigImg.src = img.src.replace('w=600', 'w=1200').replace('w=800', 'w=1600');
    bigImg.style.cssText = 'max-width:90vw;max-height:90vh;object-fit:contain;border:1px solid rgba(201,168,76,0.3);';
    overlay.appendChild(bigImg);
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  });
});

/* ─────────────────────────────────────────
   14. PARALLAX — HERO BG (subtle)
───────────────────────────────────────── */
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
  }, { passive: true });
}

/* ─────────────────────────────────────────
   15. QUICK ENQUIRY FORM
───────────────────────────────────────── */
const quickEnquiryBtn = document.querySelector('.quick-enquiry .btn-reserve');
if (quickEnquiryBtn) {
  quickEnquiryBtn.addEventListener('click', () => {
    quickEnquiryBtn.textContent = 'Message Sent ✦';
    quickEnquiryBtn.style.background = 'var(--gold)';
    quickEnquiryBtn.style.color = 'var(--obsidian)';
    setTimeout(() => {
      quickEnquiryBtn.textContent = 'Send Message';
      quickEnquiryBtn.style.background = 'transparent';
      quickEnquiryBtn.style.color = 'var(--gold)';
    }, 2500);
  });
}

console.log('%cAURUM Fine Dining', 'color:#C9A84C;font-family:serif;font-size:20px;font-weight:bold;');
console.log('%cDeveloped with ♥ — Built for Fiverr/Upwork portfolio', 'color:#9a8f82;font-size:12px;');
