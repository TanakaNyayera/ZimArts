// ZimArts Cultural Hub — artists.js
// Handles: artist rendering, real-time discipline/name filter, modal

/* renderArtists
 * @param {Array} artistsArray - array of artist objects to display
 * Generates artist profile cards and inserts them into the DOM.
 */
const renderArtists = (artistsArray) => {
  const grid = document.getElementById('artistsGrid');
  if (!grid) return;

  if (artistsArray.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="fas fa-user-slash" aria-hidden="true"></i>
        <h3>No artists found</h3>
        <p>Try a different search term or discipline filter.</p>
      </div>`;
    return;
  }

  grid.innerHTML = artistsArray.map(artist => `
    <article class="card artist-card reveal" 
             data-id="${artist.id}" 
             role="button" 
             tabindex="0" 
             aria-label="View ${artist.name}'s full profile">
      <img class="artist-photo" 
           src="${artist.imageUrl}" 
           alt="${artist.name}, ${artist.discipline} artist"
           loading="lazy">
      <div class="card-body">
        <span class="card-tag ${getCategoryClass(artist.discipline)}">${artist.discipline}</span>
        <h3>${artist.name}</h3>
        <p>${artist.bio.substring(0, 100)}…</p>
        <p style="margin-top:0.5rem; font-size:0.8rem; color:var(--color-primary); font-weight:700;">
          <i class="fas fa-eye" aria-hidden="true"></i> View full profile
        </p>
      </div>
    </article>
  `).join('');

  // Attach click and keyboard handlers for modal
  grid.querySelectorAll('.artist-card').forEach(card => {
    card.addEventListener('click', () => openArtistModal(parseInt(card.dataset.id, 10)));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openArtistModal(parseInt(card.dataset.id, 10));
      }
    });
  });

  // Observe newly created elements for scroll reveal
  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
};

/* openArtistModal
 * @param {number} id - artist ID to look up in artistsData
 * Populates and opens the artist detail modal.
 */
const openArtistModal = (id) => {
  const artist = artistsData.find(a => a.id === id);
  if (!artist) return;

  const overlay = document.getElementById('artistModal');
  const img     = overlay.querySelector('.modal-img');
  const body    = overlay.querySelector('.modal-body');

  img.src = artist.imageUrl;
  img.alt = `${artist.name} — ${artist.discipline} artist`;

  body.innerHTML = `
    <span class="card-tag ${getCategoryClass(artist.discipline)}" style="margin-bottom:0.75rem;">${artist.discipline}</span>
    <h3>${artist.name}</h3>
    <p style="margin-top:1rem; line-height:1.8;">${artist.bio}</p>
    <div style="margin-top:1.5rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
      <a href="${artist.socialLinks.instagram}" class="btn btn-ghost" style="padding:0.4rem 1rem; font-size:0.8rem;" aria-label="${artist.name} on Instagram">
        <i class="fab fa-instagram" aria-hidden="true"></i> Instagram
      </a>
      <a href="${artist.socialLinks.twitter}" class="btn btn-ghost" style="padding:0.4rem 1rem; font-size:0.8rem;" aria-label="${artist.name} on Twitter">
        <i class="fab fa-twitter" aria-hidden="true"></i> Twitter
      </a>
      <a href="${artist.socialLinks.website}" class="btn btn-primary" style="padding:0.4rem 1rem; font-size:0.8rem;" aria-label="Visit ${artist.name}'s website">
        <i class="fas fa-globe" aria-hidden="true"></i> Website
      </a>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Move focus into modal for accessibility
  overlay.querySelector('.modal-close').focus();
};

/* closeArtistModal — closes the modal and restores scroll */
const closeArtistModal = () => {
  const overlay = document.getElementById('artistModal');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
};

/* === INIT ARTISTS PAGE === */
const initArtistsPage = () => {
  if (!document.getElementById('artistsGrid')) return;

  renderArtists(artistsData);

  // Real-time search: filters by name OR discipline as user types
  const searchInput = document.getElementById('artistSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLowerCase();
      const disciplineFilter = document.getElementById('disciplineFilter')?.value || 'All';

      const filtered = artistsData.filter(artist => {
        const matchesSearch = !query ||
          artist.name.toLowerCase().includes(query) ||
          artist.discipline.toLowerCase().includes(query);
        const matchesDiscipline = disciplineFilter === 'All' || artist.discipline === disciplineFilter;
        return matchesSearch && matchesDiscipline;
      });

      renderArtists(filtered);
    });
  }

  // Discipline filter buttons
  document.querySelectorAll('.discipline-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.discipline-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const discipline = btn.dataset.discipline;
      const query = document.getElementById('artistSearch')?.value.trim().toLowerCase() || '';

      const filtered = artistsData.filter(artist => {
        const matchesDiscipline = discipline === 'All' || artist.discipline === discipline;
        const matchesSearch = !query ||
          artist.name.toLowerCase().includes(query) ||
          artist.discipline.toLowerCase().includes(query);
        return matchesDiscipline && matchesSearch;
      });

      renderArtists(filtered);
    });
  });

  // Modal: close on × button
  document.getElementById('artistModalClose')?.addEventListener('click', closeArtistModal);

  // Modal: close on overlay click (outside modal box)
  document.getElementById('artistModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeArtistModal();
  });

  // Modal: close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeArtistModal();
  });
};

document.addEventListener('DOMContentLoaded', initArtistsPage);
