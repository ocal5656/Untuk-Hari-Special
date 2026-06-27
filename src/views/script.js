// script.js
const btn = document.getElementById('hamburger-btn');
const menu = document.getElementById('mobile-menu');

btn.addEventListener('click', () => {
  // Toggle max-height dari 0 ke ukuran yang cukup besar (96 = 24rem)
  menu.classList.toggle('max-h-0');
  menu.classList.toggle('max-h-96');
  
  // Toggle transparansi
  menu.classList.toggle('opacity-0');
  menu.classList.toggle('opacity-100');
  
  // Toggle margin-top supaya ada ruang sedikit saat menu terbuka di mobile
  menu.classList.toggle('mt-3');
});