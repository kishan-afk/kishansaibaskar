// nav.js – handles mobile hamburger toggle

document.addEventListener('DOMContentLoaded', function() {
  // Set active link based on current page
  const currentPath = window.location.pathname.split('/').pop();
  document.querySelectorAll('nav .nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPath) a.classList.add('active');
  });
  const hamburger = document.querySelector('nav .hamburger');
  const navLinks = document.querySelector('nav .nav-links');
  if (!hamburger || !navLinks) return;
  hamburger.addEventListener('click', function() {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !expanded);
    navLinks.style.display = expanded ? 'none' : 'flex';
  });

  const hamburger = document.querySelector('nav .hamburger');
  const navLinks = document.querySelector('nav .nav-links');
  if (!hamburger || !navLinks) return;
  hamburger.addEventListener('click', function() {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !expanded);
    navLinks.style.display = expanded ? 'none' : 'flex';
  });
});
