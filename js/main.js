// ===== Eliá & Thymari — interactions =====

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

// Close mobile nav after tapping a link
links.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// Reservation form (front-end demo — no backend)
const form = document.getElementById('reserve-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const date = document.getElementById('date').value;

  if (!name || !date) {
    status.style.color = '#c1592f';
    status.textContent = 'Please add your name and a date so we can hold your table.';
    return;
  }

  status.style.color = '';
  status.textContent = `Efharistó, ${name}! We'll confirm your table by email shortly.`;
  form.reset();
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
