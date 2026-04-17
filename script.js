// ==========================================
// DOM POPULATION
// ==========================================


document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
});

function populateData() {
    // Helper functions to prevent crashes if HTML elements are deleted
    const setElemText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    };
    const setElemSrc = (id, src) => {
        const el = document.getElementById(id);
        if (el) el.src = src;
    };
    const setElemBg = (id, url) => {
        const el = document.getElementById(id);
        if (el) el.style.backgroundImage = `url('${url}')`;
    };

    // Hero
    setElemText('hero-bride-name', weddingData.brideName);
    setElemText('hero-groom-name', weddingData.groomName);
    setElemBg('hero', weddingData.heroImage);

    // Couple
    setElemText('couple-quote', weddingData.quote);
    setElemSrc('bride-img', weddingData.brideImage);
    setElemText('bride-name-display', weddingData.brideName);
    setElemSrc('groom-img', weddingData.groomImage);
    setElemText('groom-name-display', weddingData.groomName);

    // Event
    setElemText('event-date', weddingData.displayDate);
    setElemText('event-time', weddingData.time);
    setElemText('event-location', weddingData.location);

    // Footer
    const bNameEl = document.querySelector('.footer-names .b-name');
    if (bNameEl) bNameEl.textContent = weddingData.brideName;

    const gNameEl = document.querySelector('.footer-names .g-name');
    if (gNameEl) gNameEl.textContent = weddingData.groomName;

    setElemText('current-year', new Date().getFullYear());

    // Gallery
    const galleryContainer = document.getElementById('gallery-container');
    weddingData.images.forEach(imgSrc => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${imgSrc}" alt="Wedding Moment" loading="lazy">
            <div class="gallery-overlay">
                <i class="fa-solid fa-magnifying-glass-plus"></i>
            </div>
        `;
        item.addEventListener('click', () => openLightbox(imgSrc));
        galleryContainer.appendChild(item);
    });

    // Story
    if (weddingData.showStory && weddingData.ourStory.length > 0) {
        document.getElementById('story-section').classList.remove('hidden');
        const storyContainer = document.getElementById('story-container');
        weddingData.ourStory.forEach(story => {
            storyContainer.innerHTML += `
                <div class="timeline-item reveal">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content glass-panel">
                        <span class="timeline-date">${story.date}</span>
                        <h3 class="timeline-title">${story.title}</h3>
                        <p>${story.description}</p>
                    </div>
                </div>
            `;
        });
    }

    // Map
    if (weddingData.showMap) {
        document.getElementById('map-section').classList.remove('hidden');
        document.getElementById('map-container').innerHTML = `<iframe src="${weddingData.mapIframeUrl}" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
    }

    // Notices
    if (weddingData.showNotices && weddingData.notices.length > 0) {
        document.getElementById('notices-section').classList.remove('hidden');
        const noticesContainer = document.getElementById('notices-container');
        weddingData.notices.forEach(notice => {
            noticesContainer.innerHTML += `
                <div class="notice-card glass-panel reveal">
                    <i class="fa-solid ${notice.icon} notice-icon"></i>
                    <h3>${notice.title}</h3>
                    <p>${notice.description}</p>
                </div>
            `;
        });
    }
}

// ==========================================
// COUNTDOWN TIMER
// ==========================================
function initCountdown() {
    // Ensuring cross-browser compatibility by replacing dashes with slashes if needed
    const safeDate = weddingData.date.replace(/-/g, '/').replace('T', ' ');
    const weddingDate = new Date(safeDate).getTime();

    function updateDisplay() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            document.querySelector('.countdown-container').innerHTML = "<h3>Just Married!</h3>";
            return true; // Stop interval
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        return false;
    }

    // Run instantly to prevent showing 00 for the first second
    if (!updateDisplay()) {
        setInterval(updateDisplay, 1000);
    }
}

// ==========================================
// FLOATING PARTICLES
// ==========================================
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('i');
        particle.className = 'fa-solid fa-heart particle';

        // Random properties
        const size = Math.random() * 15 + 10; // 10px to 25px
        const left = Math.random() * 100; // 0% to 100%
        const animationDuration = Math.random() * 10 + 10; // 10s to 20s
        const animationDelay = Math.random() * 10; // 0s to 10s

        particle.style.fontSize = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDuration = `${animationDuration}s`;
        particle.style.animationDelay = `${animationDelay}s`;

        container.appendChild(particle);
    }
}

// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });
}

// ==========================================
// LIGHTBOX
// ==========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.lightbox-close');

function openLightbox(imgSrc) {
    lightboxImg.src = imgSrc;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// ==========================================
// MUSIC PLAYER (With Fade-In Effect)
// ==========================================
const musicBtn = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
let isMusicPlaying = false;

// Variables to customize
const startMusicAtSeconds = 15; // الوقت الذي تبدأ منه الأغنية بالثواني
const maxVolume = 1.0; // أعلى درجة للصوت (من 0 إلى 1)
const fadeSpeed = 0.02; // سرعة الرفع التدريجي للصوت

function playWithFadeIn() {
    bgMusic.volume = 0;

    // تأكد من أن الموسيقى جاهزة قبل تغيير الوقت لتجنب أخطاء المتصفح
    try {
        bgMusic.currentTime = startMusicAtSeconds;
    } catch (e) { }

    bgMusic.play().then(() => {
        isMusicPlaying = true;
        musicBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';

        let currentVol = 0;
        const fadeIn = setInterval(() => {
            if (currentVol < maxVolume) {
                currentVol = Math.min(currentVol + fadeSpeed, maxVolume);
                bgMusic.volume = currentVol;
            } else {
                clearInterval(fadeIn);
            }
        }, 100);
    }).catch(err => {
        console.log("Autoplay blocked by browser until user interaction.");
    });
}

function toggleMusic() {
    if (isMusicPlaying) {
        bgMusic.pause();
        musicBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    } else {
        bgMusic.play();
        bgMusic.volume = maxVolume; // Restore full volume on manual play
        musicBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
    }
    isMusicPlaying = !isMusicPlaying;
}

musicBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent window click from triggering autoplay
    toggleMusic();
});

// Play softly with fade-in on user's first interaction
window.addEventListener('click', () => {
    if (!isMusicPlaying) {
        playWithFadeIn();
    }
}, { once: true });

// ==========================================
// INITIALIZATION & LOADING SCREEN FIX
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    populateData();
    initCountdown();
    createParticles();
    initScrollReveal();
});

// Hide loading screen ONLY when user explicitly clicks (Smart Loading)
window.addEventListener('load', () => {
    let isReadySequenceStarted = false;
    const loadingScreen = document.getElementById('loading-screen');
    const loadingText = document.querySelector('.loader-text');

    function prepareInvitation() {
        if (isReadySequenceStarted) return;
        isReadySequenceStarted = true;

        // تغيير النص لدعوة المستخدم للضغط
        loadingText.textContent = "Tap to Open";
        loadingScreen.style.cursor = 'pointer';

        // إخفاء الشاشة *فقط* عند ضغط المستخدم
        loadingScreen.addEventListener('click', () => {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.visibility = 'hidden';
            document.body.style.overflow = 'auto'; // allow scrolling
        });
    }

    // إذا كانت الموسيقى محملة ومستعدة مسبقاً
    if (bgMusic.readyState >= 3) {
        setTimeout(prepareInvitation, 1500); // 1.5s delay to appreciate initial animation
    } else {
        // انتظر حتى يتم تحميل جزء كافِ من الموسيقى
        bgMusic.addEventListener('canplaythrough', prepareInvitation);

        // وقت أقصى للطوارئ 8 ثواني
        setTimeout(prepareInvitation, 8000);
    }
});