function populateData() {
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
    if (galleryContainer) {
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
    }

    // Story
    if (weddingData.showStory && weddingData.ourStory.length > 0) {
        const storySection = document.getElementById('story-section');
        if (storySection) storySection.classList.remove('hidden');
        const storyContainer = document.getElementById('story-container');
        if (storyContainer) {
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
    }

    // Map
    if (weddingData.showMap) {
        const mapSection = document.getElementById('map-section');
        if (mapSection) mapSection.classList.remove('hidden');
        const mapContainer = document.getElementById('map-container');
        if (mapContainer) {
            mapContainer.innerHTML = `<iframe src="${weddingData.mapIframeUrl}" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
        }
    }

    // Notices
    if (weddingData.showNotices && weddingData.notices.length > 0) {
        const noticesSection = document.getElementById('notices-section');
        if (noticesSection) noticesSection.classList.remove('hidden');
        const noticesContainer = document.getElementById('notices-container');
        if (noticesContainer) {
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
}
