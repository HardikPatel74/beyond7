/* ========================================
   BEYOND 7 — Common Utilities
   ======================================== */

// ── Page Loader ──
document.addEventListener('DOMContentLoaded', () => {
  const loader = document.querySelector('.page-loader');
  if (loader) {
    setTimeout(() => loader.classList.add('loaded'), 800);
  }
});

// ── Navbar Scroll Effect ──
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ── Hamburger Menu ──
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

// ── Active Navigation Link ──
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ── Scroll Reveal Animation ──
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ── Smooth section scrolling ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── LocalStorage Helpers ──
const Storage = {
  get(key, defaultVal = []) {
    try {
      const data = localStorage.getItem(`beyond7_${key}`);
      return data ? JSON.parse(data) : defaultVal;
    } catch {
      return defaultVal;
    }
  },
  set(key, value) {
    localStorage.setItem(`beyond7_${key}`, JSON.stringify(value));
  },
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
};

// ── Default Menu Data ──
const DEFAULT_MENU = [
  {
    id: '1', name: 'Truffle Mushroom Risotto', category: 'mains',
    description: 'Creamy arborio rice with wild mushrooms, truffle oil & parmesan',
    price: 650, image: 'images/dish.png', type: 'veg', tags: ['chef']
  },
  {
    id: '2', name: 'Grilled Lamb Chops', category: 'mains',
    description: 'New Zealand lamb chops with rosemary jus & roasted vegetables',
    price: 1100, image: 'images/dish.png', type: 'non-veg', tags: ['chef']
  },
  {
    id: '3', name: 'Paneer Tikka Platter', category: 'starters',
    description: 'Chargrilled cottage cheese with mint chutney & pickled onions',
    price: 420, image: 'images/dish.png', type: 'veg', tags: []
  },
  {
    id: '4', name: 'Prawn Tempura', category: 'starters',
    description: 'Crispy battered prawns with wasabi mayo & sweet chili',
    price: 580, image: 'images/dish.png', type: 'non-veg', tags: ['spicy']
  },
  {
    id: '5', name: 'Chicken Tikka Tacos', category: 'starters',
    description: 'Soft shell tacos with tandoori chicken, slaw & sriracha aioli',
    price: 480, image: 'images/dish.png', type: 'non-veg', tags: ['spicy']
  },
  {
    id: '6', name: 'Beyond Butter Chicken', category: 'mains',
    description: 'Our signature butter chicken with saffron rice & garlic naan',
    price: 550, image: 'images/dish.png', type: 'non-veg', tags: ['chef']
  },
  {
    id: '7', name: 'Margherita Artisan Pizza', category: 'mains',
    description: 'Wood-fired pizza with San Marzano tomatoes & buffalo mozzarella',
    price: 490, image: 'images/dish.png', type: 'veg', tags: []
  },
  {
    id: '8', name: 'Chocolate Lava Cake', category: 'desserts',
    description: 'Warm Belgian chocolate fondant with vanilla bean ice cream',
    price: 380, image: 'images/dish.png', type: 'veg', tags: ['chef']
  },
  {
    id: '9', name: 'Tiramisu', category: 'desserts',
    description: 'Classic Italian dessert with espresso-soaked ladyfingers & mascarpone',
    price: 350, image: 'images/dish.png', type: 'veg', tags: []
  },
  {
    id: '10', name: 'Mango Cheesecake', category: 'desserts',
    description: 'Alphonso mango cheesecake on a biscoff crust with passion fruit coulis',
    price: 320, image: 'images/dish.png', type: 'veg', tags: []
  },
  {
    id: '11', name: 'Espresso Martini', category: 'cocktails',
    description: 'Vodka, fresh espresso, Kahlua & vanilla syrup — shaken to perfection',
    price: 520, image: 'images/coffee.png', type: 'veg', tags: ['chef']
  },
  {
    id: '12', name: 'Gold Rush Old Fashioned', category: 'cocktails',
    description: 'Bourbon, honey syrup, Angostura bitters & gold leaf garnish',
    price: 580, image: 'images/coffee.png', type: 'veg', tags: []
  },
  {
    id: '13', name: 'Signature Latte', category: 'beverages',
    description: 'Beyond 7 special blend latte with oat milk & caramel drizzle',
    price: 280, image: 'images/coffee.png', type: 'veg', tags: ['chef']
  },
  {
    id: '14', name: 'Matcha Ceremonial', category: 'beverages',
    description: 'Japanese ceremonial grade matcha with steamed oat milk',
    price: 320, image: 'images/coffee.png', type: 'veg', tags: []
  },
  {
    id: '15', name: 'Berry Smoothie Bowl', category: 'beverages',
    description: 'Acai, mixed berries & banana topped with granola & coconut',
    price: 350, image: 'images/coffee.png', type: 'veg', tags: []
  },
  {
    id: '16', name: 'Dim Sum Basket', category: 'starters',
    description: 'Assorted steamed dumplings with truffle soy & chili oil',
    price: 520, image: 'images/dish.png', type: 'non-veg', tags: []
  },
  {
    id: '17', name: 'Saffron Panna Cotta', category: 'desserts',
    description: 'Delicate saffron cream with rose water & pistachio crumble',
    price: 340, image: 'images/dish.png', type: 'veg', tags: []
  },
  {
    id: '18', name: 'Mojito Classico', category: 'cocktails',
    description: 'White rum, fresh mint, lime, sugar & sparkling water',
    price: 450, image: 'images/coffee.png', type: 'veg', tags: []
  },
];

// Initialize menu data if not present
if (!localStorage.getItem('beyond7_menu')) {
  Storage.set('menu', DEFAULT_MENU);
}

// Export for use in other modules
window.Beyond7 = { Storage, DEFAULT_MENU };
