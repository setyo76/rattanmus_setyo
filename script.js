// Menunggu hingga seluruh konten HTML dimuat sebelum menjalankan script
document.addEventListener('DOMContentLoaded', function() {

    // ===================================
    // 1. Fungsi Menu Hamburger Mobile
    // ===================================
    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.querySelector('.navbar');

    // Tambahkan event listener 'click' pada tombol hamburger
    menuToggle.addEventListener('click', function() {
        // Toggle kelas 'active' pada navbar
        navbar.classList.toggle('active');
        
        // Ganti ikon bars (hamburger) menjadi X (close) dan sebaliknya
        const icon = menuToggle.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // ==============================================================
    // 2. Fungsi Menutup Menu Mobile Saat Link di-klik
    // (Opsional, tapi meningkatkan User Experience)
    // ==============================================================
    const navLinks = document.querySelectorAll('.navbar ul li a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Cek apakah menu sedang terbuka
            if (navbar.classList.contains('active')) {
                navbar.classList.remove('active'); // Tutup menu
                // Kembalikan ikon hamburger
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });


    // ===================================
    // 3. Fungsi Animasi Fade-in saat Scroll
    // ===================================
    // Pilih semua section yang memiliki kelas .section-fade
    const sectionsToFade = document.querySelectorAll('.section-fade');

    // Hanya jalankan jika ada section yang perlu dianimasikan
    if (sectionsToFade.length > 0) {
        
        // Opsi untuk Intersection Observer
        const observerOptions = {
            root: null, // Menggunakan viewport sebagai root
            rootMargin: '0px',
            threshold: 0.1 // Animasi terpicu saat 10% section terlihat
        };

        // Callback function yang dijalankan saat observasi
        const observerCallback = (entries, observer) => {
            entries.forEach(entry => {
                // Jika section masuk ke dalam viewport
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible'); // Tambahkan kelas untuk memicu animasi CSS
                    observer.unobserve(entry.target); // Hentikan observasi setelah animasi berjalan
                }
            });
        };

        // Buat observer baru
        const intersectionObserver = new IntersectionObserver(observerCallback, observerOptions);

        // Terapkan observer ke setiap section
        sectionsToFade.forEach(section => {
            intersectionObserver.observe(section);
        });
    }

});