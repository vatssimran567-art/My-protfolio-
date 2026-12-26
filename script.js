// Mobile navigation and accessible menu state.
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  navLinks.classList.remove('is-open');
}

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
  navLinks.classList.toggle('is-open', !isExpanded);
});

navLinks.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

// Reveal sections as they enter the viewport; leave them visible without observer support.
document.documentElement.classList.add('js-ready');
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Highlight the current section in the desktop navigation.
const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const pageSections = document.querySelectorAll('main section[id]');

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  pageSections.forEach((section) => sectionObserver.observe(section));
}

// Static hosting has no form endpoint, so prepare a message in the visitor's email app.
const contactForm = document.querySelector('#contact-form');
const emailField = document.querySelector('#email');
const formStatus = document.querySelector('#form-status');

emailField.addEventListener('input', () => {
  emailField.setCustomValidity('');
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const formData = new FormData(contactForm);
  const senderName = formData.get('name').trim();
  const senderEmail = formData.get('email').trim();
  const senderSubject = formData.get('subject').trim();
  const message = formData.get('message').trim();
  const subject = encodeURIComponent(senderSubject);
  const body = encodeURIComponent(`${message}\n\nFrom: ${senderName}\nEmail: ${senderEmail}`);

  formStatus.textContent = 'Opening your email app with this message...';
  window.location.href = `mailto:vatssimran567@gmail.com?subject=${subject}&body=${body}`;
});

// Keep the footer year current without editing the page each January.
document.querySelector('#current-year').textContent = new Date().getFullYear();
