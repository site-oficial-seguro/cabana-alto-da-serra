// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuToggle.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Optional: unobserve after animation
      // observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});

// Booking form → WhatsApp
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const checkin = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  const guests = document.getElementById('guests').value;
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;

  // Format dates
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
  };

  const message = `Olá! Gostaria de solicitar uma reserva na *Cabana Alto da Serra*.

👤 *Nome:* ${name}
📅 *Check-in:* ${formatDate(checkin)}
📅 *Check-out:* ${formatDate(checkout)}
👥 *Hóspedes:* ${guests}
📱 *WhatsApp:* ${phone}

Aguardo o retorno. Obrigado!`;

  const encoded = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/5542998319895?text=${encoded}`;

  window.open(whatsappUrl, '_blank');
});

// Initialize Flatpickr for dates
const checkinPicker = flatpickr("#checkin", {
  locale: "pt",
  minDate: "today",
  dateFormat: "Y-m-d",
  altInput: true,
  altFormat: "d/m/Y",
  onChange: function(selectedDates, dateStr, instance) {
    if (selectedDates.length > 0) {
      checkoutPicker.set('minDate', selectedDates[0]);
    }
  }
});

const checkoutPicker = flatpickr("#checkout", {
  locale: "pt",
  minDate: "today",
  dateFormat: "Y-m-d",
  altInput: true,
  altFormat: "d/m/Y"
});

// Smooth parallax-like effect on hero (subtle)
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroImg = document.querySelector('.hero-img');
  if (heroImg && scrolled < window.innerHeight) {
    heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.15}px)`;
  }
});

// Lightbox for Gallery
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

document.querySelectorAll('.gallery-item img').forEach(img => {
  img.addEventListener('click', () => {
    lightbox.classList.add('show');
    lightboxImg.src = img.src;
  });
});

lightboxClose.addEventListener('click', () => {
  lightbox.classList.remove('show');
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('show');
  }
});
