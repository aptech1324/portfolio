
/* =========================
   Smooth Scrolling
========================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* =========================
   Project Slider
========================= */
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const slider = document.getElementById('projectSlider');
const sliderContainer = document.querySelector('.slider-container');
const totalSlides = slides.length;

function changeSlide(direction) {
  if (!slides.length || !slider) return;

  slides[currentSlide].classList.remove('active');
  currentSlide += direction;

  if (currentSlide >= totalSlides) currentSlide = 0;
  if (currentSlide < 0) currentSlide = totalSlides - 1;

  slider.style.transform = `translateX(-${currentSlide * 100}%) scale(0.98)`;
  slides[currentSlide].classList.add('active');
}

// Init first slide
if (slides.length) slides[0].classList.add('active');

// Auto slide
// let autoSlide = setInterval(() => changeSlide(1), 6000);

// Pause on hover
if (sliderContainer) {
  sliderContainer.addEventListener('mouseenter', () => clearInterval(autoSlide));
  sliderContainer.addEventListener('mouseleave', () => {
    // autoSlide = setInterval(() => changeSlide(1), 6000);
  });
}

/* =========================
   Navbar Scroll + Progress
========================= */
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav');
  const progress = document.querySelector('.scroll-progress');

  if (nav) {
    if (window.scrollY > 100) {
      nav.style.background = 'rgba(15, 23, 42, 0.98)';
      nav.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)';
    } else {
      nav.style.background = 'rgba(15, 23, 42, 0.95)';
      nav.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
    }
  }

  if (progress) {
    const percent =
      (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    progress.style.width = percent + '%';
  }
});

/* =========================
   Hero Parallax Effect
========================= */
const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    hero.style.transform = `
      perspective(1000px)
      rotateX(${y * 5}deg)
      rotateY(${x * 5}deg)
      scale(1.02)
    `;
  });
}

/* =========================
   Intersection Animations
========================= */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

document.querySelectorAll('section').forEach(sec => observer.observe(sec));

/* =========================
   Contact Form Reset (FINAL FIX)
========================= */
const form = document.getElementById('contactForm');
if (form) {

  // Clear on normal load
  window.addEventListener('load', () => form.reset());

  // Clear on back button
  window.addEventListener('pageshow', e => {
    if (e.persisted) form.reset();
  });

  // Clear after submit
  form.addEventListener('submit', () => {
    setTimeout(() => form.reset(), 50);
  });
}

/* =========================
   Services Select Theme Color
========================= */
const serviceSelect = document.querySelector('#services'); // Make sure your select has id="services"
const themeColor = '#4f46e5'; // Replace this with your actual theme color

if (serviceSelect) {
  // Change border and text color when an option is selected
  serviceSelect.addEventListener('change', () => {
    serviceSelect.style.borderColor = themeColor;
    serviceSelect.style.color = themeColor;
  });

  // Optional: Set initial color for placeholder
  serviceSelect.style.color = '#888'; // Placeholder gray
  serviceSelect.addEventListener('focus', () => {
    serviceSelect.style.color = themeColor;
  });
  serviceSelect.addEventListener('blur', () => {
    if (!serviceSelect.value) serviceSelect.style.color = '#888';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const nameField = form.elements['fullname_x'];
  const emailField = form.elements['email_x'];
  const serviceField = form.elements['service_x'];
  const messageField = form.elements['message_x'];

  // Helper function to show error
  const showError = (field, message) => {
    const formGroup = field.closest('.form-group'); // find the parent div
    if (!formGroup) return;
    let errorSpan = formGroup.querySelector('.error-message');
    if (errorSpan) {
      errorSpan.textContent = message;
      errorSpan.style.display = 'block';
    }
  };

  // Helper function to clear error
  const clearError = (field) => {
    const formGroup = field.closest('.form-group');
    if (!formGroup) return;
    let errorSpan = formGroup.querySelector('.error-message');
    if (errorSpan) {
      errorSpan.style.display = 'none';
    }
  };

  // Validate on form submit
  form.addEventListener('submit', (e) => {
    let isValid = true;

    // Validate Name field
    if (!nameField.value.trim()) {
      showError(nameField, 'Please enter your name');
      isValid = false;
    } else {
      clearError(nameField);
    }

    // Validate Email field
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailField.value.trim()) {
      showError(emailField, 'Please enter your email address');
      isValid = false;
    } else if (!emailPattern.test(emailField.value)) {
      showError(emailField, 'Please enter a valid email address');
      isValid = false;
    } else {
      clearError(emailField);
    }

    // Validate Service field
    if (!serviceField.value) {
      showError(serviceField, 'Please select a service');
      isValid = false;
    } else {
      clearError(serviceField);
    }

    // Validate Message field
    if (!messageField.value.trim()) {
      showError(messageField, 'Please enter project details');
      isValid = false;
    } else {
      clearError(messageField);
    }

    // Prevent form submission if invalid
    if (!isValid) e.preventDefault();
  });

  // Clear error on focus
  [nameField, emailField, serviceField, messageField].forEach(field => {
    field.addEventListener('focus', () => clearError(field));
  });

  // Optional: change select text color when user selects an option
  const themeColor = '#fff'; // Your theme color
  serviceField.addEventListener('change', () => {
    serviceField.style.color = serviceField.value ? themeColor : '#888';
  });
});

