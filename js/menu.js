/* ========================================
   BEYOND 7 — Menu Page Logic
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { Storage } = window.Beyond7;
  const menuGrid = document.getElementById('menuGrid');
  const searchInput = document.getElementById('menuSearch');
  const tabs = document.querySelectorAll('.menu-tab');

  let currentCategory = 'all';
  let searchQuery = '';

  function getMenuItems() {
    return Storage.get('menu', []);
  }

  function renderMenu() {
    const items = getMenuItems();
    let filtered = items;

    // Filter by category
    if (currentCategory !== 'all') {
      filtered = filtered.filter(item => item.category === currentCategory);
    }

    // Filter by search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div class="no-results">
          <div class="icon">🔍</div>
          <h3>No dishes found</h3>
          <p>Try a different search or category</p>
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = filtered.map((item, i) => `
      <div class="menu-card" style="animation-delay: ${i * 0.05}s">
        <div class="menu-card-img">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="menu-card-body">
          <div class="menu-card-header">
            <h3>${item.name}</h3>
            <span class="menu-card-price">₹${item.price}</span>
          </div>
          <p>${item.description}</p>
          <div class="menu-card-tags">
            <span class="menu-tag ${item.type}">${item.type === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}</span>
            ${item.tags.includes('chef') ? '<span class="menu-tag chef">⭐ Chef\'s Pick</span>' : ''}
            ${item.tags.includes('spicy') ? '<span class="menu-tag spicy">🌶️ Spicy</span>' : ''}
          </div>
        </div>
      </div>
    `).join('');
  }

  // Tab click handler
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      renderMenu();
    });
  });

  // Search handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  // Initial render
  renderMenu();
});
