/* =========================================
   1. VARIABEL GLOBAL
========================================= */
let isPlaying = false;
let audioObj = document.getElementById('bg-music');
let isAutoScrolling = false;
let autoScrollInterval;

/* =========================================
   2. BUKA UNDANGAN & MULAI ANIMASI (ZOOM IN)
========================================= */
function openInvitation() {
    const cover = document.getElementById('cover');
    const mainContent = document.getElementById('main-content');
    const bottomNav = document.getElementById('bottom-navbar');
    const musicIcon = document.getElementById('music-icon');
    const scrollBtn = document.getElementById('auto-scroll-btn');
    
    // Putar Musik Otomatis
    if (audioObj) {
        audioObj.play().then(() => {
            isPlaying = true;
            musicIcon.classList.add('action-active');
        }).catch(() => console.log("Autoplay dicegah browser"));
    }
    
    // Animasi Kebuka (Masuk ke dalam / Zoom in smooth)
    cover.style.transition = 'transform 1.5s cubic-bezier(0.77, 0, 0.175, 1), opacity 1.2s ease, filter 1.2s ease';
    cover.style.transform = 'scale(2.2) translateY(-10vh)'; 
    cover.style.opacity = '0';
    cover.style.filter = 'blur(15px)';
    
    setTimeout(() => {
        cover.style.display = 'none';
        mainContent.style.display = 'block';
        bottomNav.style.display = 'flex'; 
        scrollBtn.style.display = 'flex'; 
        
        startCountdown();
        window.scrollBy(0, 1); 
    }, 1200);
}

/* =========================================
   3. GULIR MULUS VIA MENU
========================================= */
function scrollToSection(sectionId, event) {
    if(event) event.preventDefault();
    if(isAutoScrolling) toggleAutoScroll(); 

    const targetSection = document.getElementById(sectionId);
    if(targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/* =========================================
   4. KONTROL TEMA, MUSIK, & AUTO SCROLL
========================================= */
function toggleTheme(event) {
    if(event) event.preventDefault();
    document.body.classList.toggle('dark-mode');
    const themeIcon = document.getElementById('theme-icon');
    
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.className = 'fa-solid fa-sun action-active'; 
    } else {
        themeIcon.className = 'far fa-moon'; 
    }
}

function toggleMusic(event) {
    if(event) event.preventDefault();
    const musicIcon = document.getElementById('music-icon');
    
    if (isPlaying) {
        audioObj.pause();
        musicIcon.className = 'fas fa-volume-mute'; 
        musicIcon.classList.remove('action-active');
    } else {
        audioObj.play();
        musicIcon.className = 'fas fa-music action-active'; 
    }
    isPlaying = !isPlaying;
}

function toggleAutoScroll(event) {
    if(event) event.preventDefault();
    const scrollIcon = document.getElementById('scroll-icon');

    if (isAutoScrolling) {
        clearInterval(autoScrollInterval);
        scrollIcon.className = 'fas fa-play';
        isAutoScrolling = false;
    } else {
        scrollIcon.className = 'fas fa-pause';
        isAutoScrolling = true;
        
        autoScrollInterval = setInterval(() => {
            window.scrollBy(0, 2); 
            
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 5) {
                clearInterval(autoScrollInterval);
                scrollIcon.className = 'fas fa-play';
                isAutoScrolling = false;
            }
        }, 15);
    }
}

window.addEventListener('wheel', () => { if(isAutoScrolling) toggleAutoScroll(); });
window.addEventListener('touchstart', () => { if(isAutoScrolling) toggleAutoScroll(); });

/* =========================================
   5. DETEKSI SCROLL UNTUK ANIMASI & MENU AKTIF
========================================= */
const morphObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.classList.remove('exiting');
        } else {
            // Memberikan animasi keluar khusus untuk kotak mempelai
            if (entry.target.classList.contains('morph-mempelai') && entry.target.classList.contains('visible')) {
                entry.target.classList.remove('visible');
                entry.target.classList.add('exiting');
            }
        }
    });
}, { threshold: 0.15 });

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            const navItems = document.querySelectorAll('.nav-item');
            
            navItems.forEach(nav => {
                if(!nav.classList.contains('action-btn')) { 
                    nav.classList.remove('active');
                    if (nav.getAttribute('href') === `#${id}`) {
                        nav.classList.add('active');
                    }
                }
            });
        }
    });
}, { threshold: 0.3 }); 

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.morph-element, .morph-mempelai').forEach((el) => morphObserver.observe(el));
    document.querySelectorAll('.scroll-section').forEach((sec) => navObserver.observe(sec));
});

/* =========================================
   6. HITUNG MUNDUR & BUKU TAMU GOOGLE SHEETS
========================================= */
function startCountdown() {
    const countDownDate = new Date("Jun 02, 2026 09:00:00").getTime();
    setInterval(function() {
        const distance = countDownDate - new Date().getTime();
        if (distance < 0) return;
        
        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("hari").innerText = d < 10 ? '0' + d : d;
        document.getElementById("jam").innerText = h < 10 ? '0' + h : h;
        document.getElementById("menit").innerText = m < 10 ? '0' + m : m;
        document.getElementById("detik").innerText = s < 10 ? '0' + s : s;
    }, 1000);
}

/* =========================================
   TOAST NOTIFICATION & COPY REKENING
========================================= */
// Fungsi untuk membuat dan memunculkan toast estetik
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    // Membuat elemen div baru untuk toast
    const toast = document.createElement('div');
    toast.className = 'toast-kaca';
    
    // Memasukkan ikon centang dan teks pesan
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;

    // Menampilkan ke layar
    container.appendChild(toast);

    // Menghapus elemen dari HTML setelah animasi selesai (3 detik)
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// UPDATE: Fungsi Copy Rekening tanpa alert kaku
function copyRekening() {
    const norek = document.getElementById("norek").innerText;
    
    navigator.clipboard.writeText(norek).then(() => { 
        // Memanggil toast kaca alih-alih alert bawaan
        showToast("Nomor Rekening berhasil disalin!"); 
    }).catch(err => {
        // Jika terjadi error saat menyalin
        showToast("Gagal menyalin rekening.");
    });
}
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('rsvp-form');
    const wishesBox = document.getElementById('wishes-box');
    
    // GANTI URL DI BAWAH INI DENGAN URL WEB APP GOOGLE SCRIPT ANDA
    const scriptURL = 'https://script.google.com/macros/s/AKfycbzkKegRKk8lNRjYoMsID2f5vzE5XOC_eDaYo-zkMele_L4IdQ6tAnUudejwVMumtqvR/exec';

    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault(); 
            const btnSubmit = form.querySelector('button');
            const originalText = btnSubmit.innerHTML;
            
            btnSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
            btnSubmit.disabled = true;

            const inputNama = form.nama.value;
            const inputKehadiran = form.kehadiran.value;
            const inputPesan = form.pesan.value;
            
            const badgeClass = inputKehadiran === 'Hadir' ? 'badge-color' : 'badge-red';

            const newWish = document.createElement('div');
            newWish.classList.add('wish-card');
            newWish.innerHTML = `
                <h4>${inputNama} <span class="badge ${badgeClass}">${inputKehadiran}</span></h4>
                <p class="wish-text">${inputPesan}</p>
            `;

            const formData = new FormData(form);

            // 3. Kirim data ke Google Spreadsheet di background
            fetch(scriptURL, { method: 'POST', body: formData })
                .then(response => {
                    // Jika berhasil masuk Spreadsheet, tampilkan di UI dan reset form
                    wishesBox.prepend(newWish); 
                    form.reset();
                    btnSubmit.innerHTML = originalText;
                    btnSubmit.disabled = false;
                    
                    // ==========================================
                    // TAMBAHAN: Toast Notification Pesan Sukses
                    // ==========================================
                    showToast("Pesan Anda sudah terkirim! Terima kasih."); 
                })
                .catch(error => {
                    console.error('Error!', error.message);
                    
                    // ==========================================
                    // UPDATE: Ganti alert error kaku dengan Toast
                    // ==========================================
                    showToast("Maaf, pesan gagal dikirim. Silakan coba lagi.");
                    
                    btnSubmit.innerHTML = originalText;
                    btnSubmit.disabled = false;
                });
        });
    }
});
/* =========================================
   7. DETEKSI NAMA TAMU DARI URL
========================================= */
document.addEventListener('DOMContentLoaded', () => {
    // Mengambil URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    // Mencari nilai dari '?to='
    const namaTamu = urlParams.get('to');
    
    // Menemukan elemen HTML tempat nama tamu ditampilkan
    const elemenNamaTamu = document.getElementById('nama-tamu');

    if (namaTamu && elemenNamaTamu) {
        // Jika ada nama di URL, tampilkan namanya
        elemenNamaTamu.innerText = namaTamu;
    } else if (elemenNamaTamu) {
        // Jika link disebar tanpa nama, berikan nilai default
        elemenNamaTamu.innerText = "Tamu Undangan";
    }
});