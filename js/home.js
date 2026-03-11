/* ========================================
   BEYOND 7 — Home Page Logic
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ── Counter Animation ──
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = Math.ceil(current);
          }
        }, 30);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // ── Parallax effect on hero ──
  const hero = document.querySelector('.hero-bg img');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        hero.style.transform = `scale(${1.05 + scrolled * 0.0003}) translateY(${scrolled * 0.3}px)`;
      }
    });
  }

  // ── Testimonials auto-rotate (optional highlight) ──
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  if (testimonialCards.length > 0) {
    let activeIndex = 0;
    setInterval(() => {
      testimonialCards.forEach(c => c.style.borderColor = 'rgba(201, 168, 76, 0.08)');
      testimonialCards[activeIndex].style.borderColor = 'rgba(201, 168, 76, 0.35)';
      activeIndex = (activeIndex + 1) % testimonialCards.length;
    }, 3000);
  }
});
