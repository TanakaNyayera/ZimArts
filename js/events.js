// ZimArts Cultural Hub — events.js
// Handles: featured events (home), full events listing, filters, accordion

/* === FEATURED EVENTS ON HOME PAGE ===
 * Filters eventsData to the 3 soonest upcoming events relative to today.
 * Uses JavaScript Date object for comparison.
 */
const renderFeaturedEvents = () => {
  const grid = document.getElementById('featuredEventsGrid');
  if (!grid) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Filter future events and sort by date ascending
  const upcoming = eventsData
    .filter(e => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  if (upcoming.length === 0) {
    grid.innerHTML = `<p class="no-results" style="color:rgba(250,247,240,0.6)">No upcoming events at this time.</p>`;
    return;
  }

  grid.innerHTML = upcoming.map(event => `
    <article class="card reveal" role="listitem" aria-label="${event.title}">
      <img class="card-img" src="${event.imageUrl}" alt="${event.title} promotional image" loading="lazy">
      <div class="card-body">
        <span class="card-tag ${getCategoryClass(event.category)}">${event.category}</span>
        <h3>${event.title}</h3>
        <p class="card-meta"><i class="fas fa-calendar-alt" aria-hidden="true"></i> ${formatDate(event.date)} &nbsp;·&nbsp; <i class="fas fa-clock" aria-hidden="true"></i> ${event.time}</p>
        <p class="card-meta"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> ${event.venue}</p>
        <p>${event.description.substring(0, 110)}…</p>
        <div style="margin-top:1rem;">
          <a href="events.html" class="btn btn-ghost" style="font-size:0.8rem; padding:0.5rem 1rem;">Details <i class="fas fa-arrow-right"></i></a>
        </div>
      </div>
    </article>
  `).join('');

  // Trigger reveal observer on newly created elements
  document.querySelectorAll('#featuredEventsGrid .reveal').forEach(el => revealObserver.observe(el));
};

/* === FULL EVENTS PAGE ===
 * State variables for active filters.
 */
let activeCategory = 'All';
let activeMonth    = 'All';

/* renderEvents
 * @param {Array} eventsArray - filtered array of event objects
 * Generates event accordion cards and inserts into DOM.
 */
const renderEvents = (eventsArray) => {
  const container = document.getElementById('eventsContainer');
  if (!container) return;

  if (eventsArray.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <i class="fas fa-calendar-times" aria-hidden="true"></i>
        <h3>No events found</h3>
        <p>Try adjusting your filters to find events.</p>
      </div>`;
    return;
  }

  container.innerHTML = eventsArray.map(event => `
    <div class="accordion-item" id="event-${event.id}" role="article">
      <div class="accordion-header" 
           data-id="${event.id}" 
           role="button" 
           tabindex="0" 
           aria-expanded="false"
           aria-controls="body-${event.id}">
        <div style="flex:1; min-width:0;">
          <span class="card-tag ${getCategoryClass(event.category)}" style="margin-bottom:0.3rem;">${event.category}</span>
          <h3 style="font-size:1.05rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${event.title}</h3>
          <p class="card-meta" style="margin:0;">
            <i class="fas fa-calendar-alt" aria-hidden="true"></i> ${formatDate(event.date)}
            &nbsp;·&nbsp;
            <i class="fas fa-clock" aria-hidden="true"></i> ${event.time}
          </p>
        </div>
        <i class="fas fa-chevron-down accordion-arrow" aria-hidden="true"></i>
      </div>
      <div class="accordion-body" id="body-${event.id}" role="region" aria-labelledby="header-${event.id}">
        <div style="display:grid; grid-template-columns:1fr 2fr; gap:1.5rem; align-items:start;">
          <img src="${event.imageUrl}" 
               alt="${event.title}" 
               style="width:100%; border-radius:8px; object-fit:cover; aspect-ratio:16/9;" 
               loading="lazy">
          <div>
            <p class="card-meta"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> <strong>Venue:</strong> ${event.venue}</p>
            <p class="card-meta"><i class="fas fa-ticket-alt" aria-hidden="true"></i> <strong>Category:</strong> ${event.category}</p>
            <p style="margin-top:0.75rem; line-height:1.7;">${event.description}</p>
            <a href="workshops.html" class="btn btn-primary" style="margin-top:1rem; font-size:0.8rem; padding:0.5rem 1.2rem;">
              <i class="fas fa-user-plus"></i> Register Interest
            </a>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Attach accordion click handlers
  container.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', toggleAccordion);
    header.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAccordion(e);
      }
    });
  });
};

/* toggleAccordion
 * Expands clicked event card; collapses any previously open card.
 * @param {Event} e - click or keydown event
 */
const toggleAccordion = (e) => {
  const header = e.currentTarget;
  const item   = header.closest('.accordion-item');
  const body   = item.querySelector('.accordion-body');
  const isOpen = item.classList.contains('open');

  // Close all open items first (single-open behaviour)
  document.querySelectorAll('.accordion-item.open').forEach(openItem => {
    openItem.classList.remove('open');
    openItem.querySelector('.accordion-body').classList.remove('open');
    openItem.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
  });

  // If clicked item was closed, open it
  if (!isOpen) {
    item.classList.add('open');
    body.classList.add('open');
    header.setAttribute('aria-expanded', 'true');
  }
};

/* populateMonthFilter
 * Dynamically populates month <select> from eventsData — no hardcoded options.
 */
const populateMonthFilter = () => {
  const select = document.getElementById('monthFilter');
  if (!select) return;

  const months = [...new Set(eventsData.map(e => e.date.substring(0, 7)))]
    .sort()
    .map(ym => {
      const [y, m] = ym.split('-');
      const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      return { value: ym, label: `${monthNames[parseInt(m,10)-1]} ${y}` };
    });

  select.innerHTML = `<option value="All">All Months</option>` +
    months.map(({ value, label }) => `<option value="${value}">${label}</option>`).join('');
};

/* getFilteredEvents
 * Combines category and month filters. Returns filtered array.
 * @returns {Array}
 */
const getFilteredEvents = () => {
  return eventsData.filter(event => {
    const catMatch   = activeCategory === 'All' || event.category === activeCategory;
    const monthMatch = activeMonth === 'All' || event.date.startsWith(activeMonth);
    return catMatch && monthMatch;
  });
};

/* applyFilters — re-renders events with current filter state */
const applyFilters = () => {
  renderEvents(getFilteredEvents());
};

/* === INIT EVENTS PAGE === */
const initEventsPage = () => {
  if (!document.getElementById('eventsContainer')) return;

  populateMonthFilter();
  renderEvents(eventsData);

  // Category filter buttons
  document.querySelectorAll('.event-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.event-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      applyFilters();
    });
  });

  // Month filter dropdown
  const monthSelect = document.getElementById('monthFilter');
  if (monthSelect) {
    monthSelect.addEventListener('change', () => {
      activeMonth = monthSelect.value;
      applyFilters();
    });
  }
};

/* === RUN === */
document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedEvents();
  initEventsPage();
});
