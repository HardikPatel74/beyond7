/* ========================================
   BEYOND 7 — Admin Dashboard Logic
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { Storage } = window.Beyond7;

  // ── Login Gate ──
  const loginPage = document.getElementById('adminLogin');
  const dashboard = document.getElementById('adminDashboard');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  const ADMIN_PASSWORD = 'beyond7admin';

  // Check if already logged in
  if (sessionStorage.getItem('beyond7_admin_auth') === 'true') {
    showDashboard();
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = document.getElementById('adminPassword').value;
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('beyond7_admin_auth', 'true');
      showDashboard();
    } else {
      loginError.style.display = 'block';
      loginError.textContent = 'Invalid password. Please try again.';
    }
  });

  function showDashboard() {
    loginPage.style.display = 'none';
    dashboard.classList.add('active');
    loadDashboard();
  }

  // ── Sidebar Navigation ──
  const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
  const panels = document.querySelectorAll('.admin-panel');

  sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.dataset.panel;
      sidebarLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      panels.forEach(p => p.classList.remove('active'));
      document.getElementById(target).classList.add('active');

      if (target === 'dashboardPanel') loadDashboard();
      if (target === 'menuPanel') loadMenuPanel();
      if (target === 'bookingsPanel') loadBookingsPanel();
      if (target === 'settingsPanel') loadSettingsPanel();
    });
  });

  // ── Logout ──
  document.getElementById('logoutBtn').addEventListener('click', (e) => {
    e.preventDefault();
    sessionStorage.removeItem('beyond7_admin_auth');
    dashboard.classList.remove('active');
    loginPage.style.display = 'flex';
  });

  // ── Dashboard Overview ──
  function loadDashboard() {
    const menu = Storage.get('menu', []);
    const bookings = Storage.get('bookings', []);
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = bookings.filter(b => b.date === today);
    const pendingBookings = bookings.filter(b => b.status === 'pending');

    document.getElementById('statMenuItems').textContent = menu.length;
    document.getElementById('statTotalBookings').textContent = bookings.length;
    document.getElementById('statTodayBookings').textContent = todayBookings.length;
    document.getElementById('statPending').textContent = pendingBookings.length;

    // Update date
    document.getElementById('adminDate').textContent = new Date().toLocaleDateString('en-IN', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    // Recent bookings
    const recentTable = document.getElementById('recentBookingsBody');
    const recent = bookings.slice(-5).reverse();
    recentTable.innerHTML = recent.map(b => `
      <tr>
        <td>${b.name}</td>
        <td>${new Date(b.date).toLocaleDateString('en-IN', {month: 'short', day: 'numeric'})}</td>
        <td>${b.time}</td>
        <td>${b.guests}</td>
        <td><span class="status-badge ${b.status}">${b.status}</span></td>
      </tr>
    `).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:40px;">No bookings yet</td></tr>';
  }

  // ── Menu Management ──
  let editingMenuId = null;
  const menuModal = document.getElementById('menuModal');
  const menuModalOverlay = document.querySelector('.admin-modal-overlay');
  const menuForm = document.getElementById('menuItemForm');

  function loadMenuPanel() {
    const menu = Storage.get('menu', []);
    const tbody = document.getElementById('menuTableBody');
    tbody.innerHTML = menu.map(item => `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td style="text-transform:capitalize">${item.category}</td>
        <td>₹${item.price}</td>
        <td><span class="menu-tag ${item.type}">${item.type === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}</span></td>
        <td>
          <div class="action-btns">
            <button class="action-btn edit" onclick="editMenuItem('${item.id}')">Edit</button>
            <button class="action-btn delete" onclick="deleteMenuItem('${item.id}')">Delete</button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  // Add new item
  document.getElementById('addMenuBtn').addEventListener('click', () => {
    editingMenuId = null;
    menuForm.reset();
    document.querySelector('#menuModal h3').textContent = 'Add Menu Item';
    menuModalOverlay.classList.add('active');
  });

  // Edit item
  window.editMenuItem = (id) => {
    const menu = Storage.get('menu', []);
    const item = menu.find(m => m.id === id);
    if (!item) return;

    editingMenuId = id;
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemCategory').value = item.category;
    document.getElementById('itemPrice').value = item.price;
    document.getElementById('itemDescription').value = item.description;
    document.getElementById('itemType').value = item.type;
    document.querySelector('#menuModal h3').textContent = 'Edit Menu Item';
    menuModalOverlay.classList.add('active');
  };

  // Delete item
  window.deleteMenuItem = (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    let menu = Storage.get('menu', []);
    menu = menu.filter(m => m.id !== id);
    Storage.set('menu', menu);
    loadMenuPanel();
  };

  // Save item
  menuForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const menu = Storage.get('menu', []);
    const itemData = {
      id: editingMenuId || Storage.generateId(),
      name: document.getElementById('itemName').value,
      category: document.getElementById('itemCategory').value,
      price: parseInt(document.getElementById('itemPrice').value),
      description: document.getElementById('itemDescription').value,
      type: document.getElementById('itemType').value,
      image: document.getElementById('itemType').value === 'veg' ? 'images/dish.png' : 'images/dish.png',
      tags: []
    };

    if (editingMenuId) {
      const index = menu.findIndex(m => m.id === editingMenuId);
      if (index > -1) menu[index] = { ...menu[index], ...itemData };
    } else {
      menu.push(itemData);
    }

    Storage.set('menu', menu);
    menuModalOverlay.classList.remove('active');
    loadMenuPanel();
    loadDashboard();
  });

  // Close modal
  document.getElementById('closeMenuModal').addEventListener('click', () => {
    menuModalOverlay.classList.remove('active');
  });

  // ── Bookings Management ──
  function loadBookingsPanel() {
    const bookings = Storage.get('bookings', []);
    const tbody = document.getElementById('bookingsTableBody');
    tbody.innerHTML = bookings.map(b => `
      <tr>
        <td><strong>${b.name}</strong><br><small style="color:var(--text-muted)">${b.email || ''}</small></td>
        <td>${new Date(b.date).toLocaleDateString('en-IN', {weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'})}</td>
        <td>${b.time}</td>
        <td>${b.guests}</td>
        <td>${b.occasion || '—'}</td>
        <td><span class="status-badge ${b.status}">${b.status}</span></td>
        <td>
          <div class="action-btns">
            ${b.status === 'pending' ? `
              <button class="action-btn approve" onclick="updateBookingStatus('${b.id}', 'confirmed')">Confirm</button>
              <button class="action-btn reject" onclick="updateBookingStatus('${b.id}', 'cancelled')">Cancel</button>
            ` : `
              <button class="action-btn delete" onclick="deleteBooking('${b.id}')">Delete</button>
            `}
          </div>
        </td>
      </tr>
    `).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:40px;">No bookings yet</td></tr>';
  }

  window.updateBookingStatus = (id, status) => {
    const bookings = Storage.get('bookings', []);
    const booking = bookings.find(b => b.id === id);
    if (booking) {
      booking.status = status;
      Storage.set('bookings', bookings);
      loadBookingsPanel();
      loadDashboard();
    }
  };

  window.deleteBooking = (id) => {
    if (!confirm('Delete this booking?')) return;
    let bookings = Storage.get('bookings', []);
    bookings = bookings.filter(b => b.id !== id);
    Storage.set('bookings', bookings);
    loadBookingsPanel();
    loadDashboard();
  };

  // ── Settings Panel ──
  function loadSettingsPanel() {
    const settings = Storage.get('settings', {
      cafeName: 'Beyond 7',
      phone: '+91 98765 43210',
      email: 'hello@beyond7.cafe',
      address: 'Race Course Road, Vadodara, Gujarat 390007',
      openingHours: 'Mon-Sun: 10:00 AM - 12:00 AM',
      description: 'A luxury cafe experience in the heart of Vadodara'
    });

    document.getElementById('settingName').value = settings.cafeName;
    document.getElementById('settingPhone').value = settings.phone;
    document.getElementById('settingEmail').value = settings.email;
    document.getElementById('settingAddress').value = settings.address;
    document.getElementById('settingHours').value = settings.openingHours;
    document.getElementById('settingDesc').value = settings.description;
  }

  document.getElementById('settingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const settings = {
      cafeName: document.getElementById('settingName').value,
      phone: document.getElementById('settingPhone').value,
      email: document.getElementById('settingEmail').value,
      address: document.getElementById('settingAddress').value,
      openingHours: document.getElementById('settingHours').value,
      description: document.getElementById('settingDesc').value
    };
    Storage.set('settings', settings);
    alert('Settings saved successfully!');
  });
});
