// Prevent right click
document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
});

// Initialization
document.addEventListener('componentsLoaded', () => {
    // Component scripts initialization
    initLightbox();
    initMusicPlayer();
    
    // Core Population
    populateData();
    initCountdown();
    createParticles();
    initScrollReveal();

    // Loading screen logic
    initLoadingScreen();
});

function initLoadingScreen() {
    let isReadySequenceStarted = false;
    const loadingScreen = document.getElementById('loading-screen');
    const loadingText = document.querySelector('.loader-text');
    const bgMusic = document.getElementById('bg-music');

    if (!loadingScreen || !loadingText || !bgMusic) return;

    function prepareInvitation() {
        if (isReadySequenceStarted) return;
        isReadySequenceStarted = true;

        loadingText.textContent = "Tap to Open";
        loadingScreen.style.cursor = 'pointer';

        loadingScreen.addEventListener('click', () => {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.visibility = 'hidden';
            document.body.style.overflow = 'auto'; // allow scrolling
        });
    }

    if (bgMusic.readyState >= 3) {
        setTimeout(prepareInvitation, 1500);
    } else {
        bgMusic.addEventListener('canplaythrough', prepareInvitation);
        setTimeout(prepareInvitation, 8000);
    }
}
