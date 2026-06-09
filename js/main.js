// ZimArts Cultural Hub — main.js
// Shared utilities: navigation, scroll reveal, counter animation

/* === NAVIGATION: Hamburger & Active State === */
const hamburger = document.querySelector('.nav-hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  // Toggle mobile menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (navLinks && hamburger) {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    }
  }
});

/* === SCROLL REVEAL === */
// Animates elements with class "reveal" when they enter the viewport
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* === ANIMATED COUNTER (for stats section) ===
 * @param {HTMLElement} el - element containing a number to count up to
 * @param {number} target  - final number value
 * @param {number} duration - animation duration in ms
 */
const animateCounter = (el, target, duration = 1800) => {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target).toLocaleString() + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
};

// Trigger counters when stats section becomes visible
const statsSection = document.querySelector('.stats-grid');
if (statsSection) {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        document.querySelectorAll('.stat-number').forEach(el => {
          animateCounter(el, parseInt(el.dataset.target, 10));
        });
        statsObserver.disconnect();
      }
    },
    { threshold: 0.5 }
  );
  statsObserver.observe(statsSection);
}

/* === UTILITY: Get category CSS class for tag badge ===
 * @param {string} category - event/artist category string
 * @returns {string} CSS class name
 */
const getCategoryClass = (category) => {
  const map = {
    'Exhibition': 'tag-exhibition',
    'Music': 'tag-music',
    'Film': 'tag-film',
    'Workshop': 'tag-workshop',
    'Visual Art': 'tag-visual',
    'Literature': 'tag-literature',
    'Digital Arts': 'tag-digital',
    'Music': 'tag-music'
  };
  return map[category] || 'tag-exhibition';
};

/* === UTILITY: Format ISO date string to readable form ===
 * @param {string} isoDate - ISO 8601 date string (YYYY-MM-DD)
 * @returns {string} e.g. "10 May 2026"
 */
const formatDate = (isoDate) => {
  const [y, m, d] = isoDate.split('-').map(Number);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${d} ${months[m - 1]} ${y}`;
};

/* === UTILITY: Get month name from ISO date ===
 * @param {string} isoDate
 * @returns {string} month name
 */
const getMonthName = (isoDate) => {
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return months[parseInt(isoDate.split('-')[1], 10) - 1];
};

/* === UTILITY: Spaces badge HTML ===
 * @param {number} spaces - available spaces count
 * @returns {string} HTML string
 */
const spacesBadge = (spaces) => {
  let cls = '';
  let label = `${spaces} spaces left`;
  if (spaces === 0) { cls = 'full'; label = 'Fully booked'; }
  else if (spaces <= 3) { cls = 'low'; }
  return `<span class="spaces-badge ${cls}"><i class="fas fa-users"></i> ${label}</span>`;
};
