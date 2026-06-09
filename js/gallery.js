// ZimArts Cultural Hub — gallery.js
// Handles: gallery tab filter, lightbox (with navigation + close), video controls

// Deduplicate gallery items by imageUrl so the same image doesn't show multiple times
// across the whole gallery (and across tabs).
const dedupeGalleryItems = (items) => {
  const seen = new Set();
  return items.filter(item => {
    const key = String(item.imageUrl || '')
      .trim()
      .toLowerCase();
    if (!key) return false;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

let filteredGallery = dedupeGalleryItems([...galleryData]); // currently visible gallery items (deduped)
let lightboxIndex   = 0;                                    // current lightbox position


/* renderGallery
 * @param {Array} items - gallery image objects to render
 * Generates gallery grid items and inserts into DOM.
 */
const renderGallery = (items) => {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  if (items.length === 0) {
    grid.innerHTML = `<div class="no-results"><i class="fas fa-images" aria-hidden="true"></i><h3>No images in this category</h3></div>`;
    return;
  }

  grid.innerHTML = items.map((item, idx) => `
    <div class="gallery-item reveal" 
         data-index="${idx}" 
         data-id="${item.id}"
         role="button" 
         tabindex="0" 
         aria-label="View image: ${item.caption}">
      <img src="${item.imageUrl}" 
           alt="${item.caption}" 
           loading="lazy">
      <div class="gallery-item-overlay" aria-hidden="true">
        <p class="gallery-item-caption"><i class="fas fa-search-plus"></i> ${item.caption}</p>
      </div>
    </div>
  `).join('');

  // Attach click/keyboard handlers for lightbox
  grid.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => openLightbox(parseInt(item.dataset.index, 10)));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(parseInt(item.dataset.index, 10));
      }
    });
  });

  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
};

/* === LIGHTBOX === */

/* openLightbox
 * @param {number} index - index within the current filteredGallery array
 */
const openLightbox = (index) => {
  lightboxIndex = index;
  updateLightboxContent();
  const overlay = document.getElementById('lightboxOverlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('lightboxClose')?.focus();
};

/* updateLightboxContent - updates image and caption for current lightboxIndex */
const updateLightboxContent = () => {
  const item = filteredGallery[lightboxIndex];
  if (!item) return;

  const img     = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  const counter = document.getElementById('lightboxCounter');

  if (img)     { img.src = item.imageUrl; img.alt = item.caption; }
  if (caption) caption.textContent = item.caption;
  if (counter) counter.textContent = `${lightboxIndex + 1} / ${filteredGallery.length}`;
};

/* closeLightbox */
const closeLightbox = () => {
  document.getElementById('lightboxOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
};

/* lightbox navigation — wraps around */
const lightboxPrev = () => {
  lightboxIndex = (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length;
  updateLightboxContent();
};

const lightboxNext = () => {
  lightboxIndex = (lightboxIndex + 1) % filteredGallery.length;
  updateLightboxContent();
};

/* === VIDEO CONTROLS (HTML5 Media API) === */

/* initVideoControls
 * Sets up custom play/pause, mute/unmute and time display controls
 * for the HTML5 <video> element, using the Media API.
 */
const initVideoControls = () => {
  const video      = document.getElementById('galleryVideo');
  const playBtn    = document.getElementById('videoPlay');
  const muteBtn    = document.getElementById('videoMute');
  const timeDisplay = document.getElementById('videoTime');

  if (!video || !playBtn) return;

  // Format seconds as MM:SS
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Play / Pause toggle
  playBtn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      playBtn.innerHTML = '<i class="fas fa-pause" aria-hidden="true"></i>';
      playBtn.setAttribute('aria-label', 'Pause video');
    } else {
      video.pause();
      playBtn.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i>';
      playBtn.setAttribute('aria-label', 'Play video');
    }
  });

  // Mute / Unmute toggle
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      muteBtn.innerHTML = video.muted
        ? '<i class="fas fa-volume-mute" aria-hidden="true"></i>'
        : '<i class="fas fa-volume-up" aria-hidden="true"></i>';
      muteBtn.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
    });
  }

  // Update time display
  video.addEventListener('timeupdate', () => {
    if (timeDisplay) {
      timeDisplay.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration || 0)}`;
    }
  });

  // Reset play button icon when video ends
  video.addEventListener('ended', () => {
    if (playBtn) {
      playBtn.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i>';
      playBtn.setAttribute('aria-label', 'Play video');
    }
  });
};

/* === INIT GALLERY PAGE === */
const initGalleryPage = () => {
  if (!document.getElementById('galleryGrid')) return;

  filteredGallery = [...galleryData];
  renderGallery(filteredGallery);
  initVideoControls();

  // Tab filter buttons
  document.querySelectorAll('.gallery-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gallery-tab-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const category = btn.dataset.category;
      const nextItems = category === 'All'
        ? [...galleryData]
        : galleryData.filter(item => item.category === category);

      filteredGallery = dedupeGalleryItems(nextItems);


      // Reset lightbox index so next/prev always points to a valid item
      lightboxIndex = 0;
      renderGallery(filteredGallery);
    });
  });

  // Lightbox controls
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', lightboxPrev);
  document.getElementById('lightboxNext')?.addEventListener('click', lightboxNext);

  // Lightbox: close on overlay click outside image
  document.getElementById('lightboxOverlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLightbox();
  });

  // Keyboard navigation in lightbox
  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightboxOverlay');
    if (!lb?.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  lightboxPrev();
    if (e.key === 'ArrowRight') lightboxNext();
  });
};

document.addEventListener('DOMContentLoaded', initGalleryPage);
