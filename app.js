/* ================================================
   La Table — Restaurant ERP
   app.js — Complete Application Logic
   ================================================ */

'use strict';

/* ══════════════════════════════════════════════
   CONSTANTS & DATA
══════════════════════════════════════════════ */

const TABLES = [
  { id: 'N01', name: 'Table 1', type: 'normal', capacity: 2, icon: '🪑' },
  { id: 'N02', name: 'Table 2', type: 'normal', capacity: 4, icon: '🪑' },
  { id: 'N03', name: 'Table 3', type: 'normal', capacity: 4, icon: '🪑' },
  { id: 'N04', name: 'Table 4', type: 'normal', capacity: 6, icon: '🪑' },
  { id: 'N05', name: 'Table 5', type: 'normal', capacity: 8, icon: '🪑' },
  { id: 'H01', name: 'High Chair 1', type: 'highchair', capacity: 2, icon: '🎠' },
  { id: 'H02', name: 'High Chair 2', type: 'highchair', capacity: 2, icon: '🎠' },
  { id: 'H03', name: 'High Chair 3', type: 'highchair', capacity: 4, icon: '🎠' },
  { id: 'B01', name: 'Bar Seat 1',   type: 'bar', capacity: 1, icon: '🍸' },
  { id: 'B02', name: 'Bar Seat 2',   type: 'bar', capacity: 1, icon: '🍸' },
  { id: 'B03', name: 'Bar Counter',  type: 'bar', capacity: 4, icon: '🍸' },
  { id: 'B04', name: 'Bar Lounge',   type: 'bar', capacity: 6, icon: '🍸' },
];

const TIME_SLOTS = [
  '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM',
  '1:00 PM',  '1:30 PM',
  '2:00 PM',  '2:30 PM',
  '3:00 PM',  '3:30 PM',
  '4:00 PM',  '4:30 PM',
  '5:00 PM',  '5:30 PM',
  '6:00 PM',  '6:30 PM',
  '7:00 PM',  '7:30 PM',
  '8:00 PM',  '8:30 PM',
  '9:00 PM',  '9:30 PM',
];

const MENU_ITEMS = [
  // Appetizers
  { id: 'A01', name: 'Bruschetta al Pomodoro', cat: 'Appetizers', price: 299, desc: 'Toasted bread with fresh tomatoes, basil & olive oil', emoji: '🍅' },
  { id: 'A02', name: 'Calamari Fritti',         cat: 'Appetizers', price: 449, desc: 'Crispy fried squid rings with marinara sauce', emoji: '🦑' },
  { id: 'A03', name: 'Burrata Caprese',          cat: 'Appetizers', price: 549, desc: 'Fresh burrata with heirloom tomatoes & basil oil', emoji: '🧀' },
  { id: 'A04', name: 'Tandoori Mushrooms',       cat: 'Appetizers', price: 349, desc: 'Spiced mushrooms with mint chutney', emoji: '🍄' },
  // Soups
  { id: 'S01', name: 'French Onion Soup',        cat: 'Soups', price: 349, desc: 'Caramelized onion broth with gruyere crouton', emoji: '🧅' },
  { id: 'S02', name: 'Roasted Tomato Bisque',    cat: 'Soups', price: 299, desc: 'Velvety roasted tomato with cream & herbs', emoji: '🍲' },
  { id: 'S03', name: 'Minestrone',               cat: 'Soups', price: 279, desc: 'Hearty Italian vegetable soup with pasta', emoji: '🥣' },
  { id: 'S04', name: 'Sweet Corn Soup',          cat: 'Soups', price: 249, desc: 'Creamy corn soup with a hint of butter', emoji: '🌽' },
  // Salads
  { id: 'SA01', name: 'Caesar Salad',            cat: 'Salads', price: 399, desc: 'Romaine, parmesan, croutons & caesar dressing', emoji: '🥗' },
  { id: 'SA02', name: 'Greek Salad',             cat: 'Salads', price: 379, desc: 'Olives, feta, cucumber, tomato, oregano vinaigrette', emoji: '🫙' },
  { id: 'SA03', name: 'Waldorf Salad',           cat: 'Salads', price: 429, desc: 'Apple, walnuts, celery & creamy mayo dressing', emoji: '🍏' },
  // Main Course
  { id: 'M01', name: 'Grilled Atlantic Salmon',  cat: 'Main Course', price: 899, desc: 'Pan-seared salmon with lemon butter & capers', emoji: '🐟' },
  { id: 'M02', name: 'Beef Tenderloin',          cat: 'Main Course', price: 1499, desc: '220g filet mignon with red wine reduction & truffle', emoji: '🥩' },
  { id: 'M03', name: 'Chicken Marsala',          cat: 'Main Course', price: 749, desc: 'Pan-fried chicken with marsala wine & mushrooms', emoji: '🍗' },
  { id: 'M04', name: 'Lobster Ravioli',          cat: 'Main Course', price: 1149, desc: 'Handmade ravioli with lobster in saffron cream sauce', emoji: '🦐' },
  { id: 'M05', name: 'Mushroom Risotto',         cat: 'Main Course', price: 649, desc: 'Creamy arborio rice with wild mushrooms & truffle', emoji: '🍚' },
  { id: 'M06', name: 'Rack of Lamb',             cat: 'Main Course', price: 1699, desc: 'French-cut rack with herb crust & mint jus', emoji: '🍖' },
  { id: 'M07', name: 'Dal Makhani',              cat: 'Main Course', price: 449, desc: 'Slow-cooked black lentils in rich tomato butter gravy', emoji: '🫕' },
  { id: 'M08', name: 'Butter Chicken',           cat: 'Main Course', price: 649, desc: 'Tender chicken in a rich, creamy tomato sauce', emoji: '🍛' },
  // Desserts
  { id: 'D01', name: 'Tiramisu',                 cat: 'Desserts', price: 349, desc: 'Classic Italian dessert with mascarpone & espresso', emoji: '☕' },
  { id: 'D02', name: 'Crème Brûlée',            cat: 'Desserts', price: 379, desc: 'Vanilla custard with caramelized sugar crust', emoji: '🍮' },
  { id: 'D03', name: 'Chocolate Lava Cake',      cat: 'Desserts', price: 399, desc: 'Warm chocolate cake with molten center & vanilla ice cream', emoji: '🍫' },
  { id: 'D04', name: 'Gulab Jamun',              cat: 'Desserts', price: 199, desc: 'Soft milk-solid dumplings in rose-flavored sugar syrup', emoji: '🍯' },
  { id: 'D05', name: 'Panna Cotta',              cat: 'Desserts', price: 299, desc: 'Set Italian cream with seasonal berry coulis', emoji: '🍮' },
  // Non-Alcoholic Drinks
  { id: 'DR01', name: 'Fresh Lemonade',          cat: 'Drinks', price: 149, desc: 'Mint & ginger lemonade, freshly squeezed', emoji: '🍋' },
  { id: 'DR02', name: 'Mango Lassi',             cat: 'Drinks', price: 179, desc: 'Thick yogurt-based mango smoothie', emoji: '🥭' },
  { id: 'DR03', name: 'Sparkling Water',         cat: 'Drinks', price: 129, desc: 'San Pellegrino sparkling mineral water 500ml', emoji: '💧' },
  { id: 'DR04', name: 'Specialty Coffee',        cat: 'Drinks', price: 199, desc: 'Espresso, cappuccino, or latte — your choice', emoji: '☕' },
  { id: 'DR05', name: 'Virgin Mojito',           cat: 'Drinks', price: 199, desc: 'Mint, lime, soda & a splash of grenadine', emoji: '🍹' },
  { id: 'DR06', name: 'House Red Wine',          cat: 'Drinks', price: 499, desc: 'Glass of premium Sula Cabernet Sauvignon', emoji: '🍷' },
  { id: 'DR07', name: 'House White Wine',        cat: 'Drinks', price: 449, desc: 'Glass of crisp Sula Chenin Blanc', emoji: '🥂' },
  { id: 'DR08', name: 'Classic Cocktail',        cat: 'Drinks', price: 599, desc: 'Negroni, Aperol Spritz, or Old Fashioned', emoji: '🍸' },
];

const DECORATION_PACKAGES = [
  { id: 'none',        name: 'None',             price: 0,    emoji: '🪴', desc: 'Standard table setup, no extras.' },
  { id: 'birthday',   name: 'Birthday',          price: 1499, emoji: '🎂', desc: 'Balloons, banner, sparkler candles & a small cake.' },
  { id: 'anniversary',name: 'Anniversary',       price: 2499, emoji: '🌹', desc: 'Rose petals, pillar candles, champagne setup & fairy lights.' },
  { id: 'proposal',   name: 'Proposal',          price: 3499, emoji: '💍', desc: 'Rose arch, petals, champagne, ring presentation box.' },
  { id: 'babyshower', name: 'Baby Shower',       price: 1999, emoji: '🍼', desc: 'Pastel balloons, stork banner, custom centrepiece.' },
  { id: 'graduation', name: 'Graduation',        price: 1499, emoji: '🎓', desc: 'Congratulations banner, gold balloons, special dessert.' },
  { id: 'corporate',  name: 'Corporate',         price: 999,  emoji: '💼', desc: 'Name cards, branded stand, professional linen setup.' },
  { id: 'festive',    name: 'Festive Glow',      price: 1799, emoji: '✨', desc: 'String lights, marigold centrepieces, diyas & rangoli.' },
];

const MENU_CATEGORIES = ['All', 'Appetizers', 'Soups', 'Salads', 'Main Course', 'Desserts', 'Drinks'];

/* ══════════════════════════════════════════════
   APP STATE
══════════════════════════════════════════════ */
const DB = {
  reservations: [],
  orders: [],
  bills: [],
};

function loadDB() {
  try {
    DB.reservations = JSON.parse(localStorage.getItem('lt_reservations') || '[]');
    DB.orders       = JSON.parse(localStorage.getItem('lt_orders')       || '[]');
    DB.bills        = JSON.parse(localStorage.getItem('lt_bills')        || '[]');
  } catch (e) {
    DB.reservations = [];
    DB.orders       = [];
    DB.bills        = [];
  }
}

function saveDB() {
  localStorage.setItem('lt_reservations', JSON.stringify(DB.reservations));
  localStorage.setItem('lt_orders',       JSON.stringify(DB.orders));
  localStorage.setItem('lt_bills',        JSON.stringify(DB.bills));
}

function genId(prefix) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
}

/* ══════════════════════════════════════════════
   UI STATE
══════════════════════════════════════════════ */
let currentPage = 'dashboard';
let currentStep = 0;
let selectedTableId  = null;
let selectedTimeSlot = null;
let selectedDecId    = 'none';
let orderCart        = []; // { menuItem, qty }
let currentMenuCat   = 'All';
let currentOrderMenuCat = 'All';
let currentEditResId = null; // for potential future edit

/* ══════════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════════ */
const PAGE_META = {
  dashboard:    { title: 'Dashboard',        subtitle: 'Welcome back, Manager' },
  reservations: { title: 'Reservations',     subtitle: 'Manage all dining reservations' },
  menu:         { title: 'Menu',             subtitle: 'Full dining menu by category' },
  orders:       { title: 'Orders',           subtitle: 'Place and manage food orders' },
  bills:        { title: 'Bills & Invoices', subtitle: 'Generate and review bills' },
};

function navigate(page) {
  if (currentPage === page) return;

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  document.getElementById(`page-${page}`).classList.add('active');
  document.getElementById(`nav-${page}`).classList.add('active');

  const meta = PAGE_META[page] || {};
  document.getElementById('topbar-title').textContent    = meta.title    || page;
  document.getElementById('topbar-subtitle').textContent = meta.subtitle || '';

  const actionBtn = document.getElementById('topbar-action-btn');
  if (page === 'reservations' || page === 'dashboard') {
    actionBtn.style.display = '';
  } else {
    actionBtn.style.display = 'none';
  }

  currentPage = page;

  switch (page) {
    case 'dashboard':    renderDashboard();    break;
    case 'reservations': renderReservations(); break;
    case 'menu':         renderMenuPage();     break;
    case 'orders':       renderOrdersPage();   break;
    case 'bills':        renderBillsPage();    break;
  }
}

function handleTopbarAction() {
  openNewReservationModal();
}

/* ══════════════════════════════════════════════
   TOPBAR DATE
══════════════════════════════════════════════ */
function updateClock() {
  const now = new Date();
  const opts = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  document.getElementById('topbar-date').textContent = now.toLocaleDateString('en-IN', opts);
}

/* ══════════════════════════════════════════════
   TOAST NOTIFICATIONS
══════════════════════════════════════════════ */
function showToast(msg, type = 'success', duration = 3000) {
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const tc = document.getElementById('toast-container');
  const t  = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${icons[type] || '🔔'}</span><span>${msg}</span>`;
  tc.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.4s'; setTimeout(() => t.remove(), 400); }, duration);
}

/* ══════════════════════════════════════════════
   MODAL
══════════════════════════════════════════════ */
function openModal() {
  document.getElementById('modal-overlay').classList.remove('hidden');
}
function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  resetReservationForm();
}
function handleOverlayClick(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

/* ══════════════════════════════════════════════
   RESERVATION WIZARD
══════════════════════════════════════════════ */
function openNewReservationModal() {
  resetReservationForm();
  document.getElementById('modal-title').textContent = 'New Reservation';
  document.getElementById('step-indicator').style.display = 'flex';
  openModal();
}

function resetReservationForm() {
  currentStep      = 0;
  selectedTableId  = null;
  selectedTimeSlot = null;
  selectedDecId    = 'none';
  currentEditResId = null;

  // Reset inputs
  ['f-name', 'f-phone', 'f-email', 'f-notes'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  ['f-party', 'f-date', 'f-occasion'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const radios = document.querySelectorAll('input[name="table-type"]');
  if (radios[0]) radios[0].checked = true;

  showStep(0);
}

function showStep(step) {
  currentStep = step;

  // Hide all steps
  document.querySelectorAll('.form-step').forEach((el, i) => {
    el.classList.toggle('active', i === step);
  });

  // Update step indicators
  for (let i = 0; i < 4; i++) {
    const item = document.getElementById(`step-item-${i}`);
    if (!item) continue;
    item.classList.remove('active', 'done');
    if (i < step)       item.classList.add('done');
    else if (i === step) item.classList.add('active');
    // Update bubbles for done state
    const bubble = item.querySelector('.step-bubble');
    if (i < step) bubble.innerHTML = '✓';
    else          bubble.textContent = i + 1;
    // connector
    const line = document.getElementById(`step-line-${i}`);
    if (line) line.classList.toggle('done', i < step);
  }

  // Navigation buttons
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  btnPrev.style.display = step > 0 ? '' : 'none';

  if (step === 3) {
    // Review step — show confirm
    btnNext.innerHTML = '<i class="fa-solid fa-check"></i> Confirm Reservation';
    btnNext.className = 'btn btn-success';
    buildReviewStep();
  } else {
    btnNext.innerHTML = 'Next <i class="fa-solid fa-arrow-right"></i>';
    btnNext.className = 'btn btn-primary';
  }

  if (step === 1) {
    populateTimeslots();
    if (document.getElementById('f-date').value) updateAvailableTables();
  }
  if (step === 2) {
    populateDecorationOptions();
  }
}

function nextStep() {
  if (currentStep === 3) {
    confirmReservation();
    return;
  }
  if (!validateStep(currentStep)) return;
  showStep(currentStep + 1);
}
function prevStep() {
  if (currentStep > 0) showStep(currentStep - 1);
}

function validateStep(step) {
  if (step === 0) {
    const name  = document.getElementById('f-name').value.trim();
    const phone = document.getElementById('f-phone').value.trim();
    const party = document.getElementById('f-party').value;
    if (!name)  { showToast('Please enter the guest name.', 'error'); return false; }
    if (!phone) { showToast('Please enter the phone number.', 'error'); return false; }
    if (!party) { showToast('Please select party size.', 'error'); return false; }
  }
  if (step === 1) {
    const date = document.getElementById('f-date').value;
    if (!date)             { showToast('Please select a date.', 'error'); return false; }
    if (!selectedTimeSlot) { showToast('Please select a time slot.', 'error'); return false; }
    if (!selectedTableId)  { showToast('Please select a table.', 'error'); return false; }
  }
  return true;
}

/* ── Time Slots ─────────────────────────── */
function populateTimeslots() {
  const grid = document.getElementById('timeslot-grid');
  const date = document.getElementById('f-date').value;

  // Determine which slots are already booked for this date
  const bookedSlots = new Set();
  if (date) {
    DB.reservations
      .filter(r => r.date === date && r.status !== 'cancelled')
      .forEach(r => {
        // A table might allow multiple slots; we just flag slots with same tableId
      });
  }

  grid.innerHTML = TIME_SLOTS.map(slot => {
    const isSelected = slot === selectedTimeSlot;
    return `<button type="button" class="timeslot-btn ${isSelected ? 'selected' : ''}"
      onclick="selectTimeSlot('${slot}')">${slot}</button>`;
  }).join('');
}

function selectTimeSlot(slot) {
  selectedTimeSlot = slot;
  populateTimeslots();
  updateAvailableTables();
}

/* ── Available Tables ───────────────────── */
function updateAvailableTables() {
  const grid  = document.getElementById('avail-tables-grid');
  const date  = document.getElementById('f-date').value;
  const type  = document.querySelector('input[name="table-type"]:checked')?.value || 'normal';

  if (!date || !selectedTimeSlot) {
    grid.innerHTML = `<div class="text-muted text-sm" style="grid-column:1/-1;padding:8px">Choose a date and time slot first.</div>`;
    return;
  }

  // Find booked table IDs for this date + timeSlot
  const bookedIds = new Set(
    DB.reservations
      .filter(r => r.date === date && r.time === selectedTimeSlot && r.status !== 'cancelled')
      .map(r => r.tableId)
  );

  const partySize = parseInt(document.getElementById('f-party').value) || 1;
  const filtered = TABLES.filter(t => t.type === type && !bookedIds.has(t.id) && t.capacity >= partySize);

  if (!filtered.length) {
    grid.innerHTML = `<div class="text-muted text-sm" style="grid-column:1/-1;padding:8px">No tables available for this time slot and party size. Try a different slot or table type.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(t => `
    <button type="button" class="avail-table-btn ${selectedTableId === t.id ? 'selected' : ''}"
      onclick="selectTable('${t.id}')">
      <span class="atb-icon">${t.icon}</span>
      <span class="atb-name">${t.name}</span>
      <span class="atb-cap">Seats ${t.capacity}</span>
    </button>
  `).join('');
}

function selectTable(id) {
  selectedTableId = id;
  updateAvailableTables();
}

/* ── Decoration Options ─────────────────── */
function populateDecorationOptions() {
  const occ = document.getElementById('f-occasion').value;
  const sec = document.getElementById('decoration-section');

  if (!occ || occ === 'none') { sec.style.display = 'none'; return; }
  sec.style.display = '';

  const grid = document.getElementById('dec-grid');
  grid.innerHTML = DECORATION_PACKAGES.map(d => `
    <div class="dec-card ${selectedDecId === d.id ? 'selected' : ''}" onclick="selectDecoration('${d.id}')">
      <div class="dec-selected-mark">✓</div>
      <span class="dec-emoji">${d.emoji}</span>
      <div class="dec-name">${d.name}</div>
      <div class="dec-price">${d.price === 0 ? 'Free' : '₹' + d.price.toLocaleString('en-IN')}</div>
      <div class="dec-desc">${d.desc}</div>
    </div>
  `).join('');
}

function onOccasionChange() {
  selectedDecId = 'none';
  populateDecorationOptions();
}

function selectDecoration(id) {
  selectedDecId = id;
  document.querySelectorAll('.dec-card').forEach(c => c.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
}

/* ── Review Step ────────────────────────── */
function buildReviewStep() {
  const name    = document.getElementById('f-name').value.trim();
  const phone   = document.getElementById('f-phone').value.trim();
  const email   = document.getElementById('f-email').value.trim();
  const party   = document.getElementById('f-party').value;
  const date    = document.getElementById('f-date').value;
  const notes   = document.getElementById('f-notes').value.trim();
  const occ     = document.getElementById('f-occasion').value;
  const tableObj = TABLES.find(t => t.id === selectedTableId);
  const decObj   = DECORATION_PACKAGES.find(d => d.id === selectedDecId) || DECORATION_PACKAGES[0];
  const occLabel = document.getElementById('f-occasion').options[document.getElementById('f-occasion').selectedIndex].text;

  const fmtDate = date ? new Date(date + 'T12:00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '—';

  document.getElementById('review-content').innerHTML = `
    <div class="info-banner" style="margin-bottom:20px">
      <div class="info-banner-icon">🎉</div>
      <div>
        <h3>Almost done, review before confirming!</h3>
        <p>Double-check the details below before creating the reservation.</p>
      </div>
    </div>
    <div class="form-grid" style="gap:12px">
      <div class="card" style="padding:14px">
        <div class="text-xs fw-600 text-muted" style="margin-bottom:8px">GUEST DETAILS</div>
        <div style="font-size:17px;font-weight:700;font-family:var(--font-heading)">${name}</div>
        <div style="font-size:13px;color:var(--brown-400);margin-top:3px">${phone}</div>
        ${email ? `<div style="font-size:12.5px;color:var(--brown-300)">${email}</div>` : ''}
        <div style="margin-top:8px;font-size:13px;font-weight:600;color:var(--brown-500)">Party of ${party}</div>
      </div>
      <div class="card" style="padding:14px">
        <div class="text-xs fw-600 text-muted" style="margin-bottom:8px">SEATING</div>
        <div style="font-size:15px;font-weight:700">${tableObj ? tableObj.name : '—'}</div>
        <div style="font-size:13px;color:var(--brown-400)">${tableObj ? tableObj.icon + ' ' + (tableObj.type === 'highchair' ? 'High Chair' : tableObj.type.charAt(0).toUpperCase() + tableObj.type.slice(1)) : '—'}</div>
        <div style="font-size:13px;margin-top:6px;color:var(--brown-500)">${fmtDate}</div>
        <div style="font-size:14px;font-weight:600;color:var(--brown-700)">${selectedTimeSlot || '—'}</div>
      </div>
      <div class="card col-span-2" style="padding:14px">
        <div class="text-xs fw-600 text-muted" style="margin-bottom:8px">SPECIAL OCCASION & DECORATION</div>
        <div style="display:flex;align-items:center;gap:10px">
          <div style="font-size:24px">${decObj.emoji}</div>
          <div>
            <div style="font-size:14px;font-weight:700">${occLabel}</div>
            <div style="font-size:13px;color:var(--brown-400)">${decObj.name === 'None' ? 'No decoration package' : decObj.name + ' Package'}</div>
            <div style="font-size:13px;font-weight:700;color:var(--gold)">${decObj.price > 0 ? '₹' + decObj.price.toLocaleString('en-IN') : 'No extra charge'}</div>
          </div>
        </div>
      </div>
      ${notes ? `<div class="card col-span-2" style="padding:14px"><div class="text-xs fw-600 text-muted" style="margin-bottom:6px">SPECIAL REQUESTS</div><div style="font-size:13.5px;color:var(--brown-600)">${notes}</div></div>` : ''}
    </div>
  `;
}

/* ── Confirm Reservation ──────────────────── */
function confirmReservation() {
  const name    = document.getElementById('f-name').value.trim();
  const phone   = document.getElementById('f-phone').value.trim();
  const email   = document.getElementById('f-email').value.trim();
  const party   = parseInt(document.getElementById('f-party').value);
  const date    = document.getElementById('f-date').value;
  const occ     = document.getElementById('f-occasion').value;
  const notes   = document.getElementById('f-notes').value.trim();
  const decObj  = DECORATION_PACKAGES.find(d => d.id === selectedDecId) || DECORATION_PACKAGES[0];

  const res = {
    id:              genId('RES'),
    name,
    phone,
    email,
    partySize:       party,
    date,
    time:            selectedTimeSlot,
    tableId:         selectedTableId,
    occasion:        occ,
    decorationId:    selectedDecId,
    decorationName:  decObj.name,
    decorationCost:  decObj.price,
    notes,
    status:          'confirmed',
    createdAt:       new Date().toISOString(),
  };

  DB.reservations.push(res);
  saveDB();
  closeModal();
  showToast(`Reservation confirmed for ${name} at ${selectedTimeSlot}!`, 'success');
  renderDashboard();
  updateBadges();
}

/* ══════════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════════ */
function renderDashboard() {
  const today = getTodayStr();
  const todayRes = DB.reservations.filter(r => r.date === today && r.status !== 'cancelled');
  const activeOrders = DB.orders.filter(o => o.status === 'active');
  const todayBills = DB.bills.filter(b => b.date === today);
  const todayRevenue = todayBills.reduce((sum, b) => sum + b.total, 0);

  const availTables = TABLES.length - todayRes
    .filter(r => r.status !== 'cancelled')
    .reduce((acc, r) => { acc.add(r.tableId); return acc; }, new Set()).size;

  set('stat-total-res',      todayRes.length);
  set('stat-avail-tables',   availTables);
  set('stat-active-orders',  activeOrders.length);
  set('stat-revenue',        '₹' + todayRevenue.toLocaleString('en-IN'));
  set('stat-sub-res',        `${DB.reservations.filter(r => r.status === 'confirmed').length} confirmed total`);
  set('stat-sub-orders',     activeOrders.length ? `${activeOrders.length} in kitchen` : 'All clear');
  set('stat-sub-revenue',    todayBills.length ? `${todayBills.length} bills today` : 'No bills today');

  // Today's reservation list
  const tbody = document.getElementById('dash-today-list');
  if (!todayRes.length) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state" style="padding:28px"><div class="es-icon">📋</div><div class="es-title">No reservations today</div><div class="es-desc">Use the New Reservation button to add one.</div></div></td></tr>`;
  } else {
    tbody.innerHTML = todayRes.map(r => {
      const t = TABLES.find(t => t.id === r.tableId);
      return `<tr>
        <td class="text-xs text-muted">${r.id.substr(-8)}</td>
        <td><div style="font-weight:600">${r.name}</div><div class="text-xs text-muted">${r.phone}</div></td>
        <td>${r.time}</td>
        <td>${t ? t.icon + ' ' + t.name : r.tableId}</td>
        <td>${r.partySize} guests</td>
        <td>${r.occasion !== 'none' && r.occasion ? occasionLabel(r.occasion) : '—'}</td>
        <td><span class="badge badge-${r.status}">${r.status}</span></td>
        <td>
          <div class="flex gap-2">
            ${r.status === 'confirmed' ? `<button class="btn btn-sm btn-success" onclick="markCompleted('${r.id}')">Complete</button>` : ''}
            ${r.status !== 'cancelled' && r.status !== 'completed' ? `<button class="btn btn-sm btn-danger" onclick="cancelReservation('${r.id}')">Cancel</button>` : ''}
          </div>
        </td>
      </tr>`;
    }).join('');
  }

  // Floor plan
  renderFloorGrid('dash-floor-grid');

  // Recent bills
  const billsEl = document.getElementById('dash-recent-bills');
  if (!DB.bills.length) {
    billsEl.innerHTML = `<div class="empty-state" style="padding:20px"><div class="es-icon">🧾</div><div class="es-title">No bills yet</div></div>`;
  } else {
    const recent = DB.bills.slice(-5).reverse();
    billsEl.innerHTML = recent.map(b => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--beige-300)">
        <div>
          <div style="font-weight:600;font-size:14px">${b.guestName}</div>
          <div class="text-xs text-muted">${b.id.substr(-8)} &bull; ${formatDate(b.date)}</div>
        </div>
        <div style="font-weight:700;font-size:15px;color:var(--brown-400)">₹${b.total.toLocaleString('en-IN')}</div>
      </div>
    `).join('');
  }
}

function renderFloorGrid(containerId) {
  const today = getTodayStr();
  const bookedToday = new Set(
    DB.reservations.filter(r => r.date === today && r.status === 'confirmed').map(r => r.tableId)
  );
  const occupiedToday = new Set(
    DB.reservations.filter(r => r.date === today && r.status === 'completed').map(r => r.tableId)
  );

  const container = document.getElementById(containerId);
  container.innerHTML = TABLES.map(t => {
    let status = 'available';
    if (occupiedToday.has(t.id))  status = 'occupied';
    else if (bookedToday.has(t.id)) status = 'reserved';
    const label = status.charAt(0).toUpperCase() + status.slice(1);
    const typeLabel = t.type === 'highchair' ? 'High Chair' : t.type.charAt(0).toUpperCase() + t.type.slice(1);
    return `<div class="floor-table status-${status}">
      <div class="ft-icon">${t.icon}</div>
      <div class="ft-name">${t.name}</div>
      <div class="ft-cap">Seats ${t.capacity}</div>
      <div class="ft-type">${typeLabel}</div>
      <div class="ft-status">${label}</div>
    </div>`;
  }).join('');
}

/* ══════════════════════════════════════════════
   RESERVATIONS PAGE
══════════════════════════════════════════════ */
function renderReservations() {
  const tbody   = document.getElementById('reservations-tbody');
  const search  = (document.getElementById('res-search')?.value || '').toLowerCase();
  const fStatus = document.getElementById('res-filter-status')?.value || '';
  const fDate   = document.getElementById('res-filter-date')?.value || '';
  const today   = getTodayStr();
  const tomorrow = getDateStr(1);
  const weekEnd  = getDateStr(7);

  let res = [...DB.reservations].reverse();

  if (search) res = res.filter(r =>
    r.name.toLowerCase().includes(search) ||
    r.phone.includes(search) ||
    (r.email || '').toLowerCase().includes(search)
  );
  if (fStatus) res = res.filter(r => r.status === fStatus);
  if (fDate === 'today')    res = res.filter(r => r.date === today);
  if (fDate === 'tomorrow') res = res.filter(r => r.date === tomorrow);
  if (fDate === 'week')     res = res.filter(r => r.date >= today && r.date <= weekEnd);

  if (!res.length) {
    tbody.innerHTML = `<tr><td colspan="9"><div class="empty-state" style="padding:40px"><div class="es-icon">📅</div><div class="es-title">No reservations found</div><div class="es-desc">Try adjusting the filters or create a new reservation.</div></div></td></tr>`;
    return;
  }

  tbody.innerHTML = res.map(r => {
    const t = TABLES.find(t => t.id === r.tableId);
    const fmtDate = r.date ? new Date(r.date + 'T12:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' }) : '—';
    const dec = DECORATION_PACKAGES.find(d => d.id === r.decorationId);
    const occText = r.occasion && r.occasion !== 'none' ? occasionLabel(r.occasion) : '—';
    return `<tr>
      <td class="text-xs text-muted fw-600" style="font-family:monospace">${r.id.substr(-8)}</td>
      <td>
        <div style="font-weight:600">${r.name}</div>
        ${r.email ? `<div class="text-xs text-muted">${r.email}</div>` : ''}
      </td>
      <td>
        <div>${r.phone}</div>
      </td>
      <td>
        <div style="font-weight:500">${fmtDate}</div>
        <div class="text-sm" style="color:var(--brown-400)">${r.time}</div>
      </td>
      <td>${t ? t.icon + ' ' + t.name : r.tableId || '—'}</td>
      <td>${r.partySize} pax</td>
      <td>${occText}${dec && dec.id !== 'none' ? `<div class="text-xs text-muted">${dec.emoji} ${dec.name}</div>` : ''}</td>
      <td><span class="badge badge-${r.status}">${r.status}</span></td>
      <td>
        <div class="flex gap-2">
          <button class="btn btn-sm btn-secondary" onclick="viewReservation('${r.id}')">View</button>
          ${r.status === 'confirmed' ? `<button class="btn btn-sm btn-success" onclick="markCompleted('${r.id}')">✓</button>` : ''}
          ${r.status !== 'cancelled' && r.status !== 'completed' ? `<button class="btn btn-sm btn-danger" onclick="cancelReservation('${r.id}')">✕</button>` : ''}
        </div>
      </td>
    </tr>`;
  }).join('');
}

function viewReservation(id) {
  const r = DB.reservations.find(r => r.id === id);
  if (!r) return;
  const t   = TABLES.find(t => t.id === r.tableId);
  const dec = DECORATION_PACKAGES.find(d => d.id === r.decorationId) || DECORATION_PACKAGES[0];
  const fmtDate = r.date ? new Date(r.date + 'T12:00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '—';
  const orders = DB.orders.filter(o => o.reservationId === id);

  document.getElementById('modal-title').textContent = `Reservation — ${r.name}`;
  document.getElementById('step-indicator').style.display = 'none';
  document.getElementById('modal-body').innerHTML = `
    <div class="form-grid" style="gap:14px">
      <div class="card" style="padding:16px">
        <div class="text-xs fw-600 text-muted mb-4">GUEST</div>
        <div style="font-size:18px;font-weight:700;font-family:var(--font-heading)">${r.name}</div>
        <div style="font-size:13.5px;color:var(--brown-400);margin-top:3px">📞 ${r.phone}</div>
        ${r.email ? `<div style="font-size:12.5px;color:var(--brown-300)">✉️ ${r.email}</div>` : ''}
        <div style="margin-top:10px"><span class="badge badge-${r.status}">${r.status}</span></div>
      </div>
      <div class="card" style="padding:16px">
        <div class="text-xs fw-600 text-muted mb-4">SEATING</div>
        <div style="font-size:15px;font-weight:700">${t ? t.icon + ' ' + t.name : r.tableId}</div>
        <div style="font-size:13.5px;color:var(--brown-500);margin-top:4px">${fmtDate}</div>
        <div style="font-size:14px;font-weight:600;color:var(--brown-700)">${r.time}</div>
        <div style="font-size:13px;color:var(--brown-300);margin-top:4px">Party of ${r.partySize}</div>
      </div>
      <div class="card col-span-2" style="padding:16px">
        <div class="text-xs fw-600 text-muted mb-4">OCCASION & DECORATION</div>
        <div class="flex items-center gap-3">
          <div style="font-size:28px">${dec.emoji}</div>
          <div>
            <div style="font-weight:700">${r.occasion && r.occasion !== 'none' ? occasionLabel(r.occasion) : 'Regular Dining'}</div>
            <div style="font-size:13px;color:var(--brown-400)">${dec.name !== 'None' ? dec.name + ' Package — ' + (dec.price > 0 ? '₹' + dec.price.toLocaleString('en-IN') : 'Free') : 'No decoration package'}</div>
          </div>
        </div>
        ${r.notes ? `<div style="margin-top:12px;font-size:13px;color:var(--brown-500);background:var(--beige-200);padding:10px 12px;border-radius:var(--radius-md)">📝 ${r.notes}</div>` : ''}
      </div>
      ${orders.length ? `<div class="card col-span-2" style="padding:16px">
        <div class="text-xs fw-600 text-muted mb-4">ORDERS (${orders.length})</div>
        ${orders.map(o => `<div style="font-size:13px;padding:6px 0;border-bottom:1px solid var(--beige-300)">
          <span class="badge badge-${o.status}" style="margin-right:8px">${o.status}</span>
          ${o.items.map(i => `${i.name} ×${i.qty}`).join(', ')}
          <span style="float:right;font-weight:700;color:var(--brown-400)">₹${o.total.toLocaleString('en-IN')}</span>
        </div>`).join('')}
      </div>` : ''}
    </div>
  `;
  document.getElementById('modal-foot').innerHTML = `
    <button class="btn btn-secondary" onclick="closeModal()">Close</button>
    ${r.status === 'confirmed' ? `<button class="btn btn-primary" onclick="closeModal();navigate('orders')">+ Add Order</button>` : ''}
  `;
  openModal();
}

function cancelReservation(id) {
  const r = DB.reservations.find(r => r.id === id);
  if (!r) return;
  if (!confirm(`Cancel reservation for ${r.name}?`)) return;
  r.status = 'cancelled';
  saveDB();
  showToast('Reservation cancelled.', 'warning');
  renderDashboard();
  if (currentPage === 'reservations') renderReservations();
  updateBadges();
}

function markCompleted(id) {
  const r = DB.reservations.find(r => r.id === id);
  if (r) { r.status = 'completed'; saveDB(); }
  showToast('Reservation marked as completed!', 'success');
  renderDashboard();
  if (currentPage === 'reservations') renderReservations();
  updateBadges();
}

/* ══════════════════════════════════════════════
   MENU PAGE
══════════════════════════════════════════════ */
function renderMenuPage() {
  renderCategoryTabs('menu-tabs', currentMenuCat, (cat) => {
    currentMenuCat = cat;
    renderMenuItems();
  });
  renderMenuItems();
}

function renderMenuItems() {
  const query = (document.getElementById('menu-search')?.value || '').toLowerCase();
  let items = MENU_ITEMS;
  if (currentMenuCat !== 'All') items = items.filter(i => i.cat === currentMenuCat);
  if (query) items = items.filter(i => i.name.toLowerCase().includes(query) || i.desc.toLowerCase().includes(query));

  const grid = document.getElementById('menu-grid');
  if (!items.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;padding:40px"><div class="es-icon">🔍</div><div class="es-title">No items found</div></div>`;
    return;
  }
  grid.innerHTML = items.map(item => `
    <div class="menu-item-card">
      <div class="menu-emoji">${item.emoji}</div>
      <div class="menu-info">
        <div class="menu-name">${item.name}</div>
        <div class="menu-desc">${item.desc}</div>
        <div class="menu-price">₹${item.price.toLocaleString('en-IN')}</div>
      </div>
    </div>
  `).join('');
}

function renderCategoryTabs(containerId, activeCat, onSelect) {
  const container = document.getElementById(containerId);
  container.innerHTML = MENU_CATEGORIES.map(cat => `
    <button class="cat-tab ${activeCat === cat ? 'active' : ''}"
      onclick="(${onSelect.toString()})('${cat}');document.querySelectorAll('#${containerId} .cat-tab').forEach(b=>b.classList.remove('active'));this.classList.add('active')">${cat}</button>
  `).join('');
}

/* ══════════════════════════════════════════════
   ORDERS PAGE
══════════════════════════════════════════════ */
function renderOrdersPage() {
  // Populate reservation selector
  const select = document.getElementById('order-res-select');
  const eligible = DB.reservations.filter(r => r.status === 'confirmed' || r.status === 'completed');
  select.innerHTML = `<option value="">— Choose a reservation —</option>` +
    eligible.map(r => `<option value="${r.id}">${r.name} — ${r.date} ${r.time} (${r.id.substr(-6)})</option>`).join('');

  // Reset cart and views
  orderCart = [];
  currentOrderMenuCat = 'All';
  document.getElementById('orders-main-area').style.display = 'none';
  document.getElementById('orders-empty-state').style.display = 'block';
  document.getElementById('order-res-info').style.display = 'none';
  renderCart();
}

function onOrderResChange() {
  const id = document.getElementById('order-res-select').value;
  if (!id) {
    document.getElementById('orders-main-area').style.display = 'none';
    document.getElementById('orders-empty-state').style.display = 'block';
    document.getElementById('order-res-info').style.display = 'none';
    return;
  }
  const r = DB.reservations.find(r => r.id === id);
  if (!r) return;

  // Show info
  const t = TABLES.find(t => t.id === r.tableId);
  document.getElementById('order-res-info').style.display = 'flex';
  document.getElementById('order-res-info-content').innerHTML = `
    <div style="background:var(--beige-300);border-radius:var(--radius-md);padding:8px 14px;font-size:13px">
      <strong>${r.name}</strong> &bull; Party of ${r.partySize}
    </div>
    <div style="background:var(--beige-300);border-radius:var(--radius-md);padding:8px 14px;font-size:13px">
      🗓️ ${r.date} &bull; ${r.time}
    </div>
    <div style="background:var(--beige-300);border-radius:var(--radius-md);padding:8px 14px;font-size:13px">
      ${t ? t.icon + ' ' + t.name : '—'}
    </div>
  `;

  orderCart = [];
  currentOrderMenuCat = 'All';
  renderOrderMenu();
  renderCart();
  renderExistingOrders(id);

  document.getElementById('orders-main-area').style.display = 'block';
  document.getElementById('orders-empty-state').style.display = 'none';

  updateBadges();
}

function renderOrderMenu() {
  renderCategoryTabs('order-cat-tabs', currentOrderMenuCat, (cat) => {
    currentOrderMenuCat = cat;
    renderOrderMenuItems();
  });
  renderOrderMenuItems();
}

function renderOrderMenuItems() {
  let items = MENU_ITEMS;
  if (currentOrderMenuCat !== 'All') items = items.filter(i => i.cat === currentOrderMenuCat);
  const grid = document.getElementById('order-menu-grid');
  grid.innerHTML = items.map(item => {
    const inCart = orderCart.find(c => c.item.id === item.id);
    return `<div class="menu-item-card">
      <div class="menu-emoji">${item.emoji}</div>
      <div class="menu-info">
        <div class="menu-name">${item.name}</div>
        <div class="menu-desc">${item.desc}</div>
        <div class="menu-price">₹${item.price.toLocaleString('en-IN')}</div>
      </div>
      ${inCart
        ? `<button class="menu-add-btn" style="background:linear-gradient(135deg,#4CAF50,#388E3C)" onclick="addToCart('${item.id}')">+</button>`
        : `<button class="menu-add-btn" onclick="addToCart('${item.id}')">+</button>`
      }
    </div>`;
  }).join('');
}

function addToCart(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  const existing = orderCart.find(c => c.item.id === itemId);
  if (existing) existing.qty++;
  else orderCart.push({ item, qty: 1 });
  renderCart();
  renderOrderMenuItems(); // refresh to show green button
}

function removeFromCart(itemId) {
  orderCart = orderCart.filter(c => c.item.id !== itemId);
  renderCart();
  renderOrderMenuItems();
}

function changeQty(itemId, delta) {
  const entry = orderCart.find(c => c.item.id === itemId);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) removeFromCart(itemId);
  else { renderCart(); renderOrderMenuItems(); }
}

function clearCart() {
  if (orderCart.length === 0) return;
  if (!confirm('Clear the current order?')) return;
  orderCart = [];
  renderCart();
  renderOrderMenuItems();
}

function renderCart() {
  const listEl = document.getElementById('cart-items-list');
  if (!orderCart.length) {
    listEl.innerHTML = `<div class="cart-empty"><div class="ce-icon">🍽️</div><div>Add items from the menu</div></div>`;
    set('cart-subtotal', '₹0.00');
    set('cart-tax',      '₹0.00');
    set('cart-total',    '₹0.00');
    return;
  }

  listEl.innerHTML = orderCart.map(c => `
    <div class="cart-item">
      <div class="ci-name">${c.item.emoji} ${c.item.name}</div>
      <div class="ci-qty">
        <button class="qty-btn" onclick="changeQty('${c.item.id}',-1)">−</button>
        <span class="qty-val">${c.qty}</span>
        <button class="qty-btn" onclick="changeQty('${c.item.id}',1)">+</button>
      </div>
      <div class="ci-price">₹${(c.item.price * c.qty).toLocaleString('en-IN')}</div>
      <div class="ci-remove" onclick="removeFromCart('${c.item.id}')">✕</div>
    </div>
  `).join('');

  const subtotal = orderCart.reduce((s, c) => s + c.item.price * c.qty, 0);
  const tax      = Math.round(subtotal * 0.05);
  const total    = subtotal + tax;

  set('cart-subtotal', `₹${subtotal.toLocaleString('en-IN')}`);
  set('cart-tax',      `₹${tax.toLocaleString('en-IN')}`);
  set('cart-total',    `₹${total.toLocaleString('en-IN')}`);
}

function placeOrder() {
  const resId = document.getElementById('order-res-select').value;
  if (!resId) { showToast('Select a reservation first.', 'error'); return; }
  if (!orderCart.length) { showToast('Add at least one item to the order.', 'error'); return; }

  const subtotal = orderCart.reduce((s, c) => s + c.item.price * c.qty, 0);
  const tax      = Math.round(subtotal * 0.05);
  const total    = subtotal + tax;
  const notes    = document.getElementById('order-notes').value.trim();

  const order = {
    id:            genId('ORD'),
    reservationId: resId,
    items:         orderCart.map(c => ({ id: c.item.id, name: c.item.name, emoji: c.item.emoji, price: c.item.price, qty: c.qty })),
    subtotal,
    tax,
    total,
    notes,
    status:        'active',
    createdAt:     new Date().toISOString(),
  };

  DB.orders.push(order);
  saveDB();
  orderCart = [];
  renderCart();
  renderOrderMenuItems();
  renderExistingOrders(resId);
  showToast('Order placed successfully! 🍽️', 'success');
  updateBadges();
}

function renderExistingOrders(resId) {
  const orders = DB.orders.filter(o => o.reservationId === resId);
  const sec     = document.getElementById('existing-orders-section');
  const listEl  = document.getElementById('existing-orders-list');
  if (!orders.length) { sec.style.display = 'none'; return; }

  sec.style.display = 'block';
  listEl.innerHTML = orders.map(o => `
    <div class="card" style="margin-bottom:12px;overflow:hidden">
      <div class="card-header" style="padding:14px 18px">
        <div>
          <div style="font-size:13px;font-weight:700;font-family:monospace;color:var(--brown-300)">${o.id.substr(-10)}</div>
          <div style="font-size:12px;color:var(--brown-300)">${formatDateTime(o.createdAt)}</div>
        </div>
        <div class="flex items-center gap-3">
          <span class="badge badge-${o.status === 'active' ? 'active' : 'completed'}">${o.status}</span>
          ${o.status === 'active' ? `<button class="btn btn-sm btn-success" onclick="closeOrder('${o.id}')">Mark Served</button>` : ''}
          <div style="font-weight:700;font-size:15px;color:var(--brown-400)">₹${o.total.toLocaleString('en-IN')}</div>
        </div>
      </div>
      <div style="padding:14px 18px">
        <div class="flex" style="flex-wrap:wrap;gap:8px">
          ${o.items.map(i => `<span style="background:var(--beige-300);padding:4px 10px;border-radius:var(--radius-full);font-size:12.5px">${i.emoji} ${i.name} ×${i.qty}</span>`).join('')}
        </div>
        ${o.notes ? `<div style="font-size:12.5px;color:var(--brown-400);margin-top:8px">📝 ${o.notes}</div>` : ''}
      </div>
    </div>
  `).join('');
}

function closeOrder(orderId) {
  const o = DB.orders.find(o => o.id === orderId);
  if (o) { o.status = 'served'; saveDB(); }
  const resId = document.getElementById('order-res-select').value;
  renderExistingOrders(resId);
  showToast('Order marked as served!', 'success');
  updateBadges();
}

/* ══════════════════════════════════════════════
   BILLS PAGE
══════════════════════════════════════════════ */
function renderBillsPage() {
  // Populate eligible reservations
  const select = document.getElementById('bill-res-select');
  const eligible = DB.reservations.filter(r => r.status === 'confirmed' || r.status === 'completed');
  select.innerHTML = `<option value="">— Choose a reservation —</option>` +
    eligible.map(r => {
      const hasBill = DB.bills.find(b => b.reservationId === r.id);
      return `<option value="${r.id}">${r.name} — ${r.date} ${r.time}${hasBill ? ' (Bill Generated)' : ''}</option>`;
    }).join('');

  renderBillsList();
}

function onBillResChange() {
  const id = document.getElementById('bill-res-select').value;
  const summaryEl = document.getElementById('bill-res-summary');
  const genBtn    = document.getElementById('gen-bill-btn');

  if (!id) {
    summaryEl.style.display = 'none';
    genBtn.style.display    = 'none';
    return;
  }

  const r = DB.reservations.find(r => r.id === id);
  if (!r) return;

  const t       = TABLES.find(t => t.id === r.tableId);
  const orders  = DB.orders.filter(o => o.reservationId === id);
  const dec     = DECORATION_PACKAGES.find(d => d.id === r.decorationId) || DECORATION_PACKAGES[0];
  const existBill = DB.bills.find(b => b.reservationId === id);

  const orderSubtotal = orders.reduce((s, o) => s + o.subtotal, 0);
  const orderTax      = orders.reduce((s, o) => s + o.tax, 0);
  const decCost       = r.decorationCost || 0;
  const grandTotal    = orderSubtotal + orderTax + decCost;

  summaryEl.style.display = 'block';
  summaryEl.innerHTML = `
    <div style="background:var(--beige-200);border-radius:var(--radius-md);padding:14px;font-size:13.5px">
      <div class="flex justify-between mb-4"><span style="color:var(--brown-300)">Guest</span><strong>${r.name}</strong></div>
      <div class="flex justify-between mb-4"><span style="color:var(--brown-300)">Table</span><span>${t ? t.name : r.tableId}</span></div>
      <div class="flex justify-between mb-4"><span style="color:var(--brown-300)">Orders</span><span>${orders.length} ${orders.length !== 1 ? 'orders' : 'order'} placed</span></div>
      <div class="flex justify-between mb-4"><span style="color:var(--brown-300)">Food Total</span><span>₹${orderSubtotal.toLocaleString('en-IN')}</span></div>
      <div class="flex justify-between mb-4"><span style="color:var(--brown-300)">GST (5%)</span><span>₹${orderTax.toLocaleString('en-IN')}</span></div>
      ${decCost > 0 ? `<div class="flex justify-between mb-4"><span style="color:var(--brown-300)">Decoration (${dec.name})</span><span>₹${decCost.toLocaleString('en-IN')}</span></div>` : ''}
      <hr class="bill-dashed" style="margin:10px 0"/>
      <div class="flex justify-between" style="font-size:16px;font-weight:700;font-family:var(--font-heading)"><span>Total</span><span style="color:var(--brown-500)">₹${grandTotal.toLocaleString('en-IN')}</span></div>
    </div>
    ${existBill ? `<div class="badge badge-completed" style="margin-top:10px;display:inline-flex">✓ Bill already generated</div>` : ''}
  `;

  genBtn.style.display = 'flex';
  genBtn.textContent   = existBill ? '🔄 Re-Generate Bill' : '📄 Generate Bill';
}

function generateBill() {
  const id = document.getElementById('bill-res-select').value;
  if (!id) { showToast('Select a reservation first.', 'error'); return; }

  const r     = DB.reservations.find(r => r.id === id);
  if (!r) return;

  const t      = TABLES.find(t => t.id === r.tableId);
  const orders = DB.orders.filter(o => o.reservationId === id);
  const dec    = DECORATION_PACKAGES.find(d => d.id === r.decorationId) || DECORATION_PACKAGES[0];

  const orderSubtotal = orders.reduce((s, o) => s + o.subtotal, 0);
  const orderTax      = orders.reduce((s, o) => s + o.tax, 0);
  const decCost       = r.decorationCost || 0;
  const grandTotal    = orderSubtotal + orderTax + decCost;

  // Remove existing bill for this reservation then add new
  DB.bills = DB.bills.filter(b => b.reservationId !== id);

  const bill = {
    id:             genId('BILL'),
    reservationId:  id,
    guestName:      r.name,
    guestPhone:     r.phone,
    guestEmail:     r.email,
    date:           getTodayStr(),
    tableId:        r.tableId,
    tableName:      t ? t.name : r.tableId,
    partySize:      r.partySize,
    orders,
    orderSubtotal,
    orderTax,
    decorationName: dec.name,
    decorationCost: decCost,
    total:          grandTotal,
    paid:           false,
    createdAt:      new Date().toISOString(),
  };

  DB.bills.push(bill);
  saveDB();
  showToast('Bill generated!', 'success');
  renderBillsList();
  showBillPreview(bill.id);
  renderDashboard();
}

function showBillPreview(billId) {
  const bill = DB.bills.find(b => b.id === billId);
  if (!bill) return;

  const previewEl = document.getElementById('bill-preview-area');
  const allItems  = bill.orders.flatMap(o => o.items);

  // Consolidate duplicate items
  const itemMap = {};
  allItems.forEach(item => {
    if (!itemMap[item.id]) itemMap[item.id] = { ...item, qty: 0 };
    itemMap[item.id].qty += item.qty;
  });
  const consolidated = Object.values(itemMap);

  const now = new Date();
  const fmtDate = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const fmtTime = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  previewEl.innerHTML = `
    <div class="bill-wrapper">
      <div class="bill-receipt">
        <div class="bill-header-bg">
          <div class="bill-restaurant">La Table</div>
          <div class="bill-tagline">Fine Dining Experience</div>
          <div class="bill-receipt-marker">TAX INVOICE</div>
        </div>
        <div class="bill-body">
          <div class="bill-info-grid">
            <span class="bil">Bill #</span>     <span class="biv" style="font-family:monospace">${bill.id.substr(-10)}</span>
            <span class="bil">Guest</span>      <span class="biv">${bill.guestName}</span>
            <span class="bil">Phone</span>      <span class="biv">${bill.guestPhone}</span>
            <span class="bil">Table</span>      <span class="biv">${bill.tableName}</span>
            <span class="bil">Party Size</span> <span class="biv">${bill.partySize} guests</span>
            <span class="bil">Date</span>       <span class="biv">${fmtDate} ${fmtTime}</span>
          </div>
          <hr class="bill-dashed" />
          <table class="bill-items-table">
            <thead>
              <tr>
                <th style="text-align:left">Item</th>
                <th class="bit-qty">Qty</th>
                <th class="bit-price" style="text-align:right">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${consolidated.map(i => `
                <tr>
                  <td class="bit-item">${i.emoji} ${i.name}</td>
                  <td class="bit-qty">${i.qty}</td>
                  <td class="bit-price" style="text-align:right">₹${(i.price * i.qty).toLocaleString('en-IN')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div class="bill-totals">
          <div class="bt-row"><span>Food Subtotal</span><span>₹${bill.orderSubtotal.toLocaleString('en-IN')}</span></div>
          <div class="bt-row"><span>GST (5%)</span><span>₹${bill.orderTax.toLocaleString('en-IN')}</span></div>
          ${bill.decorationCost > 0 ? `<div class="bt-row"><span>${bill.decorationName} Decoration</span><span>₹${bill.decorationCost.toLocaleString('en-IN')}</span></div>` : ''}
          <div class="bt-row total"><span>GRAND TOTAL</span><span>₹${bill.total.toLocaleString('en-IN')}</span></div>
          <div class="bill-stamp">Thank you for dining with us • La Table, Fine Dining</div>
          <div class="flex gap-2 mt-4" style="justify-content:center">
            <button class="btn btn-primary" onclick="window.print()">🖨️ Print Bill</button>
            ${!bill.paid ? `<button class="btn btn-success" onclick="markBillPaid('${bill.id}')">✓ Mark as Paid</button>` : `<span class="badge badge-paid" style="padding:10px 16px">✓ Paid</span>`}
          </div>
        </div>
      </div>
    </div>
  `;
}

function markBillPaid(billId) {
  const b = DB.bills.find(b => b.id === billId);
  if (b) { b.paid = true; saveDB(); }
  showToast('Payment recorded! 💳', 'success');
  showBillPreview(billId);
  renderBillsList();
}

function renderBillsList() {
  const tbody = document.getElementById('bills-list-tbody');
  if (!DB.bills.length) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state" style="padding:24px"><div class="es-icon">🧾</div><div class="es-title">No bills yet</div></div></td></tr>`;
    return;
  }
  tbody.innerHTML = [...DB.bills].reverse().map(b => `
    <tr>
      <td class="text-xs fw-600" style="font-family:monospace">${b.id.substr(-8)}</td>
      <td style="font-weight:500">${b.guestName}</td>
      <td class="text-sm text-muted">${formatDate(b.date)}</td>
      <td style="font-weight:700;color:var(--brown-400)">₹${b.total.toLocaleString('en-IN')}</td>
      <td><span class="badge ${b.paid ? 'badge-paid' : 'badge-unpaid'}">${b.paid ? 'Paid' : 'Unpaid'}</span></td>
      <td><button class="btn btn-sm btn-secondary" onclick="showBillPreview('${b.id}')">View</button></td>
    </tr>
  `).join('');
}

/* ══════════════════════════════════════════════
   BADGES
══════════════════════════════════════════════ */
function updateBadges() {
  const today = getTodayStr();
  const todayCount = DB.reservations.filter(r => r.date === today && r.status !== 'cancelled').length;
  const resBadge = document.getElementById('badge-reservations');
  resBadge.textContent = todayCount;
  resBadge.style.display = todayCount > 0 ? '' : 'none';

  const activeOrders = DB.orders.filter(o => o.status === 'active').length;
  const ordBadge = document.getElementById('badge-orders');
  ordBadge.textContent = activeOrders;
  ordBadge.style.display = activeOrders > 0 ? '' : 'none';
}

/* ══════════════════════════════════════════════
   UTIL
══════════════════════════════════════════════ */
function set(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function getTodayStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}

function getDateStr(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatDateTime(isoStr) {
  if (!isoStr) return '—';
  const d = new Date(isoStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + ' ' +
         d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function occasionLabel(occ) {
  const map = {
    birthday:    '🎂 Birthday',
    anniversary: '🌹 Anniversary',
    proposal:    '💍 Proposal',
    babyshower:  '🍼 Baby Shower',
    graduation:  '🎓 Graduation',
    corporate:   '💼 Corporate',
    other:       '✨ Celebration',
    none:        '',
  };
  return map[occ] || occ;
}

/* ══════════════════════════════════════════════
   INIT
══════════════════════════════════════════════ */
function init() {
  loadDB();
  updateClock();
  setInterval(updateClock, 60000);

  // Set min date for reservation to today
  const today = getTodayStr();
  const dateInput = document.getElementById('f-date');
  if (dateInput) dateInput.min = today;

  renderDashboard();
  renderMenuPage();
  updateBadges();

  // Seed demo data if empty
  if (DB.reservations.length === 0) {
    seedDemoData();
  }
}

function seedDemoData() {
  const today = getTodayStr();
  const demos = [
    {
      id: genId('RES'), name: 'Priya Sharma', phone: '+91 98765 43210', email: 'priya@email.com',
      partySize: 4, date: today, time: '7:00 PM', tableId: 'N02',
      occasion: 'anniversary', decorationId: 'anniversary', decorationName: 'Anniversary', decorationCost: 2499,
      notes: 'Window table preferred, champagne on arrival please.', status: 'confirmed',
      createdAt: new Date().toISOString(),
    },
    {
      id: genId('RES'), name: 'Rahul Mehta', phone: '+91 87654 32109', email: '',
      partySize: 2, date: today, time: '8:00 PM', tableId: 'N01',
      occasion: 'none', decorationId: 'none', decorationName: 'None', decorationCost: 0,
      notes: '', status: 'confirmed',
      createdAt: new Date().toISOString(),
    },
    {
      id: genId('RES'), name: 'Kavita & Family', phone: '+91 76543 21098', email: 'kavita@email.com',
      partySize: 6, date: today, time: '12:00 PM', tableId: 'N04',
      occasion: 'birthday', decorationId: 'birthday', decorationName: 'Birthday', decorationCost: 1499,
      notes: 'Vegetarian menu preferred.', status: 'completed',
      createdAt: new Date().toISOString(),
    },
  ];

  // Seed a sample order for the completed reservation
  const orderDemo = {
    id: genId('ORD'), reservationId: demos[2].id,
    items: [
      { id: 'M07', name: 'Dal Makhani', emoji: '🫕', price: 449, qty: 2 },
      { id: 'SA01', name: 'Caesar Salad', emoji: '🥗', price: 399, qty: 1 },
      { id: 'D03', name: 'Chocolate Lava Cake', emoji: '🍫', price: 399, qty: 3 },
      { id: 'DR01', name: 'Fresh Lemonade', emoji: '🍋', price: 149, qty: 4 },
    ],
    subtotal: 449*2 + 399 + 399*3 + 149*4,
    tax: Math.round((449*2 + 399 + 399*3 + 149*4) * 0.05),
    total: 0,
    notes: 'No nuts in any dish.',
    status: 'served',
    createdAt: new Date().toISOString(),
  };
  orderDemo.total = orderDemo.subtotal + orderDemo.tax;

  DB.reservations.push(...demos);
  DB.orders.push(orderDemo);
  saveDB();
  renderDashboard();
  updateBadges();
}

window.addEventListener('DOMContentLoaded', init);
