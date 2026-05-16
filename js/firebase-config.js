/* ═══════════════════════════════════════════════════
   AURUM Fine Dining — Firebase Configuration
   ─────────────────────────────────────────────────
   SETUP INSTRUCTIONS:
   1. Go to https://console.firebase.google.com
   2. Create a new project → "aurum-restaurant"
   3. Add a Web App → copy your config below
   4. Enable Firestore Database (Start in test mode)
   5. Enable Authentication if needed
   6. Replace placeholder values below
   ═══════════════════════════════════════════════════ */

// ── Replace with your actual Firebase project config ──
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID",
};

/* ── HOW TO USE IN main.js ──────────────────────────

  // 1. Add these script tags to index.html (before main.js):
  //    <script src="https://www.gstatic.com/firebasejs/10.x.x/firebase-app-compat.js"></script>
  //    <script src="https://www.gstatic.com/firebasejs/10.x.x/firebase-firestore-compat.js"></script>
  //    <script src="js/firebase-config.js"></script>

  // 2. Initialise Firebase
  firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore();

  // 3. Save a reservation
  async function saveReservation(formData) {
    try {
      await db.collection('reservations').add({
        firstName: formData.firstName,
        lastName:  formData.lastName,
        email:     formData.email,
        phone:     formData.phone,
        date:      formData.date,
        time:      formData.time,
        guests:    formData.guests,
        experience: formData.experience,
        requests:  formData.requests,
        status:    'pending',
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      });
      return { success: true };
    } catch (err) {
      console.error('Reservation error:', err);
      return { success: false, error: err.message };
    }
  }

  // 4. Fetch tonight's reservations (Admin Dashboard)
  async function fetchTonightReservations() {
    const today = new Date().toISOString().split('T')[0];
    const snap  = await db.collection('reservations')
      .where('date', '==', today)
      .orderBy('time')
      .get();

    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  // 5. Real-time listener for Admin Dashboard
  db.collection('reservations').onSnapshot(snapshot => {
    snapshot.docChanges().forEach(change => {
      if (change.type === 'added') {
        console.log('New reservation:', change.doc.data());
        // Update admin dashboard UI
      }
    });
  });

  // 6. Dynamic Menu from Firestore
  async function loadMenu(category) {
    const snap = await db.collection('menu')
      .where('category', '==', category)
      .orderBy('order')
      .get();
    return snap.docs.map(doc => doc.data());
  }

────────────────────────────────────────────────── */

// ── FIRESTORE COLLECTIONS STRUCTURE ──────────────
//
//  reservations/
//    {docId}/
//      firstName:  "James"
//      lastName:   "Holloway"
//      email:      "j@example.com"
//      phone:      "+1 212 000 0000"
//      date:       "2025-06-15"
//      time:       "7:30 PM"
//      guests:     4
//      experience: "Tasting Menu"
//      requests:   "Nut allergy"
//      status:     "pending" | "confirmed" | "cancelled"
//      createdAt:  Timestamp
//
//  menu/
//    {docId}/
//      name:     "A5 Wagyu Tenderloin"
//      desc:     "Black truffle jus..."
//      price:    185
//      category: "mains"
//      badge:    "Chef's Pick"
//      image:    "https://..."
//      order:    1
//      active:   true
//
//  orders/
//    {docId}/
//      items:    [{name, price, qty}]
//      total:    245
//      table:    "Table 7"
//      status:   "pending" | "preparing" | "served"
//      createdAt: Timestamp
//
// ─────────────────────────────────────────────────
