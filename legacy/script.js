// Simple script to keep the footer year in sync
document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.querySelector('footer p');
  if (yearSpan) {
    const currentYear = new Date().getFullYear();
    yearSpan.textContent = `&copy; ${currentYear} Cozy Cafe. All rights reserved.`;
  }
});