// Minimal JS: mobile nav toggle and year injection
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('show');
    });
  }

  // Insert current year
  const y = new Date().getFullYear();
  document.querySelectorAll('#year, #year-footer').forEach(el => el.textContent = y);
});