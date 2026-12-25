


const openingScreen = document.getElementById('openingScreen');
const openingBackdrop = document.getElementById('openingBackdrop');
const openingVideo = document.getElementById('openingVideo');
const openingStartBtn = document.getElementById('openingStartBtn');

if (openingScreen && openingVideo) {
  document.body.style.overflow = 'hidden';

  function closeOpening() {
    if (openingScreen.classList.contains('hide')) return;
    openingScreen.classList.add('hide');
    openingBackdrop?.classList.add('hide');
    openingStartBtn?.classList.add('hide');
    document.body.style.overflow = '';
    setTimeout(() => {
      openingScreen.remove();
      openingBackdrop?.remove();
      openingStartBtn?.remove();
    }, 800);
  }

  function startOpeningWithSound() {
    openingStartBtn?.classList.add('hide');
    openingVideo.muted = false;
    openingVideo.currentTime = 0;
    openingVideo.play().catch(() => {
      // Cadangan jika browser tetap menahan audio
      openingVideo.muted = true;
      openingVideo.play();
    });
    setTimeout(closeOpening, 4800);
  }

  openingStartBtn?.addEventListener('click', startOpeningWithSound);
  openingVideo.addEventListener('ended', closeOpening);
}









    
    (function () {
      // =========================================================================
      // 1. TEMPAT GANTI GAMBAR BACKGROUND AWAL (HERO) YANG BISA DIUBAH-UBAH
      //    Isi array di bawah dengan path/URL gambar Anda sendiri di VS Code,
      //    contoh: ['img/bg-1.jpg', 'img/bg-2.jpg', 'img/bg-3.jpg']
      //    Jika diisi lebih dari 1 gambar, background akan berganti otomatis!
      // =========================================================================
      const HERO_IMAGES = [
        // 'img/bg-awal-1.jpg',
        // 'img/bg-awal-2.jpg'
      ];

      const heroEl = document.getElementById('beranda');
      if (HERO_IMAGES.length > 0) {
        let heroIdx = 0;
        const setHeroBg = (url) => {
          heroEl.style.backgroundImage = `url('${url}')`;
        };
        setHeroBg(HERO_IMAGES[0]);
        if (HERO_IMAGES.length > 1) {
          setInterval(() => {
            heroIdx = (heroIdx + 1) % HERO_IMAGES.length;
            setHeroBg(HERO_IMAGES[heroIdx]);
          }, 6000);
        }
      }

      // =========================================================================
      // 2. LIGHT MODE & DARK MODE OTOMATIS BERGANTI SAAT DIKLIK
      // =========================================================================
      const htmlEl = document.documentElement;
      const themeToggle = document.getElementById('themeToggle');
      const themeActiveIcon = document.getElementById('themeActiveIcon');
      const SUN_ICON = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
      const MOON_ICON = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';

      function applyTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        document.body.setAttribute('data-theme', theme);
        if (theme === 'dark') {
          themeActiveIcon.innerHTML = SUN_ICON;
          themeToggle.title = 'Ubah ke Light Mode';
        } else {
          themeActiveIcon.innerHTML = MOON_ICON;
          themeToggle.title = 'Ubah ke Dark Mode';
        }
        try {
          localStorage.setItem('portfolio-theme', theme);
        } catch (e) {}
      }

      try {
        const savedTheme = localStorage.getItem('portfolio-theme');
        applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
      } catch (e) {
        applyTheme('light');
      }

      themeToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });

      // =========================================================================
      // 2B. SLIDESHOW FOTO BACKGROUND OTOMATIS (TAMPILAN AWAL)
      // =========================================================================
      const slides = Array.from(document.querySelectorAll('.hero-slide'));
      const dots = Array.from(document.querySelectorAll('.hero-dot'));
      let currentSlide = 0;
      let slideTimer = null;

      function goToSlide(index) {
        if (!slides.length) return;
        const prevIdx = currentSlide;
        currentSlide = (index + slides.length) % slides.length;
        slides.forEach((sl, i) => {
          sl.classList.remove('active', 'prev');
          if (i === prevIdx && i !== currentSlide) sl.classList.add('prev');
        });
        slides[currentSlide].classList.add('active');
        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
      }

      function startSlideshow() {
        clearInterval(slideTimer);
        slideTimer = setInterval(() => {
          goToSlide(currentSlide + 1);
        }, 4000);
      }

      if (slides.length > 1) {
        startSlideshow();
        dots.forEach((dot) => {
          dot.addEventListener('click', () => {
            goToSlide(Number(dot.dataset.slide));
            startSlideshow();
          });
        });
      }

      // =========================================================================
      // 3. POPUP KONTAK MENGAMBANG (POJOK KIRI BAWAH)
      // =========================================================================
      const contactToggle = document.getElementById('contactToggle');
      const contactPopup = document.getElementById('contactPopup');

      contactToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        contactPopup.classList.toggle('open');
      });

      document.addEventListener('click', (e) => {
        if (!contactPopup.contains(e.target) && e.target !== contactToggle) {
          contactPopup.classList.remove('open');
        }
      });

      // =========================================================================
      // 4. MUSIK OTOMATIS TERPUTAR SAAT DIKLIK (MP3 ATAU AMBIENT WEB AUDIO)
      // =========================================================================
      const bgMusic = document.getElementById('bgMusic');
      const musicToggle = document.getElementById('musicToggle');
      let isPlaying = false;
      let audioCtx = null;
      let synthTimer = null;
      let chordStep = 0;
      const ambientChords = [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 349.23], // Fmaj7
        [196.00, 246.94, 293.66, 392.00]  // G6
      ];

      function updateMusicUI(playing) {
        isPlaying = playing;
        musicToggle.classList.toggle('music-playing', playing);
        musicToggle.title = playing ? 'Jeda Musik' : 'Putar Musik';
      }

      function playSynthStep() {
        if (!isPlaying || !audioCtx) return;
        const now = audioCtx.currentTime;
        const chord = ambientChords[chordStep % ambientChords.length];
        chord.forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = i % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.08);
          gain.gain.setValueAtTime(0.0001, now + i * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.035, now + i * 0.08 + 0.35);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 2.4);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + i * 0.08);
          osc.stop(now + i * 0.08 + 2.5);
        });
        chordStep += 1;
      }

      function startSynth() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtx) audioCtx = new AudioCtx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        updateMusicUI(true);
        playSynthStep();
        clearInterval(synthTimer);
        synthTimer = setInterval(playSynthStep, 2200);
      }

      function stopSynth() {
        updateMusicUI(false);
        clearInterval(synthTimer);
        synthTimer = null;
        if (audioCtx && audioCtx.state === 'running') {
          audioCtx.suspend();
        }
      }

      function hasCustomAudio() {
        const sourceEl = bgMusic.querySelector('source');
        return Boolean(sourceEl && sourceEl.getAttribute('src'));
      }

      function startMusic() {
        if (hasCustomAudio()) {
          bgMusic.play().then(() => updateMusicUI(true)).catch(() => {});
        } else {
          startSynth();
        }
      }

      function pauseMusic() {
        if (hasCustomAudio()) {
          bgMusic.pause();
          updateMusicUI(false);
        } else {
          stopSynth();
        }
      }

      // Otomatis terputar pada klik pertama di halaman
      function onFirstClick(e) {
        if (e.target && e.target.closest('#musicToggle')) return;
        if (!isPlaying) startMusic();
      }
      document.addEventListener('click', onFirstClick, { once: true });

      musicToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isPlaying) {
          pauseMusic();
        } else {
          startMusic();
        }
      });

      // =========================================================================
      // 5. ANIMASI TIMBUL SAAT SCROLL (INTERSECTION OBSERVER)
      // =========================================================================
// ACAK POSISI CARD SETIAP KALI HALAMAN DI-REFRESH
const masonryGrid = document.getElementById('masonryGrid');
if (masonryGrid) {
  const cardItems = Array.from(masonryGrid.children);
  for (let i = cardItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cardItems[i], cardItems[j]] = [cardItems[j], cardItems[i]];
  }
  cardItems.forEach((card) => masonryGrid.appendChild(card));
}

      const cards = Array.from(document.querySelectorAll('.pin-card'));
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
              entry.target.style.transitionDelay = (idx % 4) * 70 + 'ms';
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      cards.forEach((card) => observer.observe(card));

      // =========================================================================
      // 6. FILTER KATEGORI PINTEREST
      // =========================================================================
      const filterBtns = document.querySelectorAll('.filter-btn');
      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          filterBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const filter = btn.dataset.filter;
          cards.forEach((card) => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('is-hidden', !match);
            if (match) {
              card.classList.add('is-visible');
            }
          });
        });
      });

      // =========================================================================
      // 7. LIGHTBOX (KLIK GAMBAR OTOMATIS MEMBESAR)
      // =========================================================================
      const lightbox = document.getElementById('lightbox');
      const lightboxImg = document.getElementById('lightboxImg');
      const lightboxCat = document.getElementById('lightboxCat');
      const lightboxTitle = document.getElementById('lightboxTitle');
      const lightboxDesc = document.getElementById('lightboxDesc');
      const lightboxClose = document.getElementById('lightboxClose');
      const prevBtn = document.getElementById('prevBtn');
      const nextBtn = document.getElementById('nextBtn');
      let activeIndex = 0;

      function openLightbox(index) {
        activeIndex = (index + cards.length) % cards.length;
        const card = cards[activeIndex];
        const img = card.querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCat.textContent = card.querySelector('.pin-category').textContent;
        lightboxTitle.textContent = card.querySelector('.pin-title').textContent;
        lightboxDesc.textContent = card.querySelector('.pin-desc').textContent;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      }

      function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
      }

      cards.forEach((card, idx) => {
        card.addEventListener('click', () => openLightbox(idx));
      });

      lightboxClose.addEventListener('click', closeLightbox);
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      prevBtn.addEventListener('click', () => openLightbox(activeIndex - 1));
      nextBtn.addEventListener('click', () => openLightbox(activeIndex + 1));

      document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') openLightbox(activeIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(activeIndex + 1);
      });
    })();

    // NOTIFIKASI UNDUH CV: MUNCUL DARI SAMPING KANAN ATAS SETIAP 15 DETIK
const cvToast = document.getElementById('cvToast');
const cvToastLink = document.getElementById('cvToastLink');
const cvToastClose = document.getElementById('cvToastClose');

if (cvToast && cvToastLink) {
  // Sinkronkan otomatis tombol dengan lokasi file CV di data-src="..."
  const cvPath = cvToast.getAttribute('data-src');
  if (cvPath) {
    cvToastLink.setAttribute('href', cvPath);
  }

  let hideTimer;

  function showCvToast() {
    const lightboxOpen = document.getElementById('lightbox')?.classList.contains('open');
    if (lightboxOpen) return;

    cvToast.classList.add('show');
    clearTimeout(hideTimer);
    // Otomatis masuk kembali setelah 6 detik agar tidak mengganggu
    hideTimer = setTimeout(() => {
      cvToast.classList.remove('show');
    }, 6000);
  }

  cvToastClose?.addEventListener('click', () => {
    clearTimeout(hideTimer);
    cvToast.classList.remove('show');
  });

  // Muncul setiap 15 detik (15000 ms)
  setInterval(showCvToast, 15000);
}

// INFINITE SCROLL (GALERI SEOLAH TIDAK PERNAH HABIS)
(function () {
  const grid = document.getElementById('masonryGrid');
  if (!grid) return;

  // Simpan kartu asli yang sudah ada
  const originalCards = Array.from(grid.querySelectorAll('.pin-card'));
  if (originalCards.length === 0) return;

  const BATCH_SIZE = 10; // Jumlah gambar yang ditambah tiap mendekati bawah
  const MAX_CARDS = 200; // Batas aman supaya browser HP/laptop tidak lag
  let isLoading = false;

  function getActiveFilter() {
    const activeBtn = document.querySelector('.filter-btn.active');
    return activeBtn ? activeBtn.dataset.filter : 'all';
  }

  function addMoreCards() {
    if (isLoading || grid.children.length >= MAX_CARDS) return;
    isLoading = true;

    const activeFilter = getActiveFilter();
    const shuffled = [...originalCards].sort(() => Math.random() - 0.5);
    const batch = shuffled.slice(0, BATCH_SIZE);

    batch.forEach((origCard, idx) => {
      const clone = origCard.cloneNode(true);
      const match = activeFilter === 'all' || clone.dataset.category === activeFilter;

      clone.classList.remove('is-visible');
      clone.classList.toggle('is-hidden', !match);
      clone.style.transitionDelay = `${(idx % 4) * 70}ms`;

      // Saat gambar tambahan diklik, otomatis membuka popup Lightbox kartu aslinya
      clone.addEventListener('click', () => {
        origCard.click();
      });

      grid.appendChild(clone);

      // Picu animasi timbul
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          clone.classList.add('is-visible');
        });
      });
    });

    setTimeout(() => {
      isLoading = false;
    }, 300);
  }

  window.addEventListener('scroll', () => {
    const scrollPos = window.innerHeight + window.scrollY;
    const triggerPos = document.documentElement.scrollHeight - 400;
    if (scrollPos >= triggerPos) {
      addMoreCards();
    }
  });
})();
