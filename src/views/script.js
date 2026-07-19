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

document.addEventListener("DOMContentLoaded", function() {
  const openModalBtn = document.getElementById('open-modal-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modal = document.getElementById('love-modal');
  const modalContent = document.getElementById('modal-content');

  // Fungsi untuk membuka modal
  openModalBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Tampilkan elemen terlebih dahulu (hapus display: none)
    modal.classList.remove('hidden');
    
    // Beri jeda sangat kecil agar transisi CSS bisa terbaca browser
    setTimeout(() => {
      modal.classList.remove('opacity-0');
      modalContent.classList.remove('scale-90');
      modalContent.classList.add('scale-100');
    }, 10);
  });

  // Fungsi untuk menutup modal
  closeModalBtn.addEventListener('click', () => {
    // Jalankan animasi menutup (fade out & scale down)
    modal.classList.add('opacity-0');
    modalContent.classList.remove('scale-100');
    modalContent.classList.add('scale-90');
    
    // Sembunyikan elemen setelah animasi selesai (300ms sesuai durasi tailwind)
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 300);
  });
});