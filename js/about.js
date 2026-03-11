/* ========================================
   BEYOND 7 — About Page Logic
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ── Parallax on story image ──
  const storyImage = document.querySelector('.story-image img');
  if (storyImage) {
    window.addEventListener('scroll', () => {
      const rect = storyImage.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (rect.top - window.innerHeight / 2) * 0.1;
        storyImage.style.transform = `translateY(${offset}px) scale(1.05)`;
      }
    });
  }

  // ── Counter animation for experience badge ──
  const numberEl = document.querySelector('.experience-badge .number');
  if (numberEl) {
    const target = parseInt(numberEl.dataset.count || numberEl.textContent);
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let current = 0;
        const timer = setInterval(() => {
          current++;
          numberEl.textContent = current;
          if (current >= target) clearInterval(timer);
        }, 100);
        observer.unobserve(numberEl);
      }
    }, { threshold: 0.5 });
    observer.observe(numberEl);
  }
});
