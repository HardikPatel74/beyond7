/* ========================================
   BEYOND 7 — Booking Page Logic
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { Storage } = window.Beyond7;
  const form = document.getElementById('bookingForm');
  const modal = document.getElementById('bookingModal');
  const modalOverlay = document.querySelector('.booking-modal-overlay');

  // Set min date to today
  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // Form validation
  function validateField(input) {
    const group = input.closest('.form-group');
    const error = group.querySelector('.form-error');
    let valid = true;

    if (input.required && !input.value.trim()) {
      valid = false;
      if (error) error.textContent = 'This field is required';
    } else if (input.type === 'email' && input.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        valid = false;
        if (error) error.textContent = 'Please enter a valid email';
      }
    } else if (input.type === 'tel' && input.value) {
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(input.value.replace(/\D/g, ''))) {
        valid = false;
        if (error) error.textContent = 'Please enter a valid 10-digit number';
      }
    }

    group.classList.toggle('error', !valid);
    return valid;
  }

  // Real-time validation
  form.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group.classList.contains('error')) {
        validateField(input);
      }
    });
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll('input[required], select[required]');
    let allValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) allValid = false;
    });

    if (!allValid) return;

    // Collect form data
    const formData = {
      id: Storage.generateId(),
      name: document.getElementById('bookingName').value,
      phone: document.getElementById('bookingPhone').value,
      email: document.getElementById('bookingEmail').value,
      date: document.getElementById('bookingDate').value,
      time: document.getElementById('bookingTime').value,
      guests: document.getElementById('bookingGuests').value,
      occasion: document.getElementById('bookingOccasion').value,
      requests: document.getElementById('bookingRequests').value,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    // Save to localStorage
    const bookings = Storage.get('bookings', []);
    bookings.push(formData);
    Storage.set('bookings', bookings);

    // Show confirmation modal
    showConfirmation(formData);
    form.reset();
  });

  function showConfirmation(data) {
    const detailsContainer = document.getElementById('bookingDetails');
    const dateFormatted = new Date(data.date).toLocaleDateString('en-IN', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    detailsContainer.innerHTML = `
      <div class="detail-row">
        <span class="detail-label">Name</span>
        <span class="detail-value">${data.name}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Date</span>
        <span class="detail-value">${dateFormatted}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Time</span>
        <span class="detail-value">${data.time}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Guests</span>
        <span class="detail-value">${data.guests} ${parseInt(data.guests) > 1 ? 'persons' : 'person'}</span>
      </div>
      ${data.occasion ? `
        <div class="detail-row">
          <span class="detail-label">Occasion</span>
          <span class="detail-value">${data.occasion}</span>
        </div>
      ` : ''}
    `;

    modalOverlay.classList.add('active');
    launchConfetti();
  }

  // Close modal
  document.getElementById('closeBookingModal').addEventListener('click', () => {
    modalOverlay.classList.remove('active');
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });

  // Confetti!
  function launchConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#c9a84c', '#e8d48b', '#f5f0e8', '#27ae60', '#e74c3c', '#3498db'];

    for (let i = 0; i < 60; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 2 + 's';
      confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
      confetti.style.width = (6 + Math.random() * 8) + 'px';
      confetti.style.height = (6 + Math.random() * 8) + 'px';
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
      container.appendChild(confetti);

      setTimeout(() => confetti.remove(), 4000);
    }
  }
});
