// Render team cards from teamData
document.addEventListener('DOMContentLoaded', () => {
  const teamGrid = document.getElementById('teamGrid');
  if (teamGrid && typeof teamData !== 'undefined') {
    teamGrid.innerHTML = teamData.map(member => `
      <div class="team-card reveal card" role="listitem">
        <div class="card-body team-card-body">
          <img class="team-photo" 
               src="${member.imageUrl}" 
               alt="${member.name}, ${member.role}" 
               loading="lazy">
          <h3 class="team-member-name">${member.name}</h3>
          <p class="team-member-role">${member.role}</p>
          <p class="team-member-bio">${member.bio}</p>
        </div>
      </div>
    `).join('');
    teamGrid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  // Contact form validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const validate = (id, value) => {
      const el  = document.getElementById(id);
      const err = document.getElementById(`error-${id}`);
      if (!value.trim()) {
        el.classList.add('error'); el.classList.remove('valid');
        err.textContent = 'This field is required.'; err.classList.add('visible');
        return false;
      }
      if (id === 'contactEmail' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        el.classList.add('error'); el.classList.remove('valid');
        err.textContent = 'Please enter a valid email.'; err.classList.add('visible');
        return false;
      }
      el.classList.remove('error'); el.classList.add('valid');
      err.classList.remove('visible');
      return true;
    };

    ['contactName','contactEmail','contactSubject','contactMessage'].forEach(id => {
      const el = document.getElementById(id);
      el?.addEventListener('blur', () => validate(id, el.value));
      el?.addEventListener('input', () => { if (el.classList.contains('error')) validate(id, el.value); });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ids = ['contactName','contactEmail','contactSubject','contactMessage'];
      const valid = ids.map(id => validate(id, document.getElementById(id).value)).every(Boolean);
      if (valid) {
        document.getElementById('contactSuccess').classList.add('visible');
        contactForm.reset();
        ids.forEach(id => { const el = document.getElementById(id); el.classList.remove('valid','error'); });
      }
    });
  }
});