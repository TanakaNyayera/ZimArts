// ZimArts Cultural Hub — workshops.js
// Handles: workshop rendering, registration form validation, spaces counter

/* renderWorkshops
 * @param {Array} workshopsArray - array of workshop objects
 * Generates workshop cards with dynamic available-spaces counter.
 */
const renderWorkshops = (workshopsArray) => {
  const container = document.getElementById('workshopsContainer');
  if (!container) return;

  container.innerHTML = workshopsArray.map(ws => `
    <article class="workshop-card reveal" id="workshop-card-${ws.id}" aria-label="${ws.title}">
      <div class="workshop-color-bar">
        <div>
          <div class="workshop-cost">${ws.cost}</div>
          <div class="workshop-cost-label">${ws.cost === 'Free' ? 'no charge' : 'per person'}</div>
        </div>
      </div>
      <div class="workshop-body">
        <h3>${ws.title}</h3>
        <p class="card-meta" style="margin-bottom:0.3rem;">
          <i class="fas fa-user-tie" aria-hidden="true"></i> ${ws.facilitator}
          &nbsp;·&nbsp;
          <i class="fas fa-calendar-alt" aria-hidden="true"></i> ${formatDate(ws.date)}
        </p>
        <p class="card-meta" style="margin-bottom:0.75rem;">
          <i class="fas fa-clock" aria-hidden="true"></i> ${ws.duration}
          &nbsp;·&nbsp;
          <span id="spaces-badge-${ws.id}">${spacesBadge(ws.spaces)}</span>
        </p>
        <p style="font-size:0.9rem; color:var(--color-muted); line-height:1.6; margin-bottom:1rem;">${ws.description}</p>
        <button 
          class="btn btn-primary register-btn" 
          data-workshop-id="${ws.id}"
          ${ws.spaces === 0 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}
          style="font-size:0.8rem; padding:0.5rem 1.2rem;"
          aria-label="Register for ${ws.title}">
          <i class="fas fa-user-plus" aria-hidden="true"></i> 
          ${ws.spaces === 0 ? 'Fully Booked' : 'Register Now'}
        </button>
      </div>
    </article>
  `).join('');

  // Click register button → scroll to form and pre-select workshop
  container.querySelectorAll('.register-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const wsId = parseInt(btn.dataset.workshopId, 10);
      const select = document.getElementById('fieldWorkshop');
      if (select) {
        select.value = wsId;
        validateField(select);
      }
      document.getElementById('registrationForm')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  container.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
};

/* populateWorkshopSelect
 * Dynamically fills the workshop dropdown in the registration form from workshopsData.
 */
const populateWorkshopSelect = () => {
  const select = document.getElementById('fieldWorkshop');
  if (!select) return;

  select.innerHTML = `<option value="">-- Select a workshop --</option>` +
    workshopsData.map(ws => `
      <option value="${ws.id}" ${ws.spaces === 0 ? 'disabled' : ''}>
        ${ws.title} — ${formatDate(ws.date)} ${ws.spaces === 0 ? '(Full)' : `(${ws.spaces} spaces)`}
      </option>
    `).join('');
};

/* ─── FORM VALIDATION ─────────────────────────────────────────── */

/* showError
 * @param {string} fieldId - input element ID
 * @param {string} message - error message to display
 */
const showError = (fieldId, message) => {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(`error-${fieldId}`);
  if (field) field.classList.add('error');
  if (field) field.classList.remove('valid');
  if (error) { error.textContent = message; error.classList.add('visible'); }
};

/* clearError
 * @param {string} fieldId - input element ID
 */
const clearError = (fieldId) => {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(`error-${fieldId}`);
  if (field) { field.classList.remove('error'); field.classList.add('valid'); }
  if (error) error.classList.remove('visible');
};

/* validateField
 * Validates a single field and returns true if valid, false otherwise.
 * @param {HTMLElement} el - the input/select element
 * @returns {boolean}
 */
const validateField = (el) => {
  const id    = el.id;
  const value = el.value.trim();

  switch (id) {

    case 'fieldName': {
      if (!value) { showError(id, 'Full name is required.'); return false; }
      if (value.length < 3) { showError(id, 'Name must be at least 3 characters.'); return false; }
      if (/\d/.test(value)) { showError(id, 'Name cannot contain numbers.'); return false; }
      clearError(id); return true;
    }

    case 'fieldEmail': {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) { showError(id, 'Email address is required.'); return false; }
      if (!emailRegex.test(value)) { showError(id, 'Please enter a valid email address.'); return false; }
      clearError(id); return true;
    }

    case 'fieldPhone': {
      if (!value) { clearError(id); return true; } // Phone is optional
      const phoneRegex = /^(\+263|07|08)\d{8,10}$/;
      if (!phoneRegex.test(value.replace(/\s/g, ''))) {
        showError(id, 'Enter a valid Zimbabwean number: +263XXXXXXXXX, 07XXXXXXXX or 08XXXXXXXX.');
        return false;
      }
      clearError(id); return true;
    }

    case 'fieldDob': {
      if (!value) { showError(id, 'Date of birth is required.'); return false; }
      const dob = new Date(value);
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const monthDiff = today.getMonth() - dob.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) age--;
      if (age < 16) { showError(id, 'You must be at least 16 years old to register.'); return false; }
      if (age > 120) { showError(id, 'Please enter a valid date of birth.'); return false; }
      clearError(id); return true;
    }

    case 'fieldWorkshop': {
      if (!value) { showError(id, 'Please select a workshop.'); return false; }
      clearError(id); return true;
    }

    case 'fieldParticipants': {
      const num = parseInt(value, 10);
      if (!value || isNaN(num)) { showError(id, 'Please select the number of participants.'); return false; }
      if (num < 1 || num > 5) { showError(id, 'Participants must be between 1 and 5.'); return false; }
      // Cross-check against available spaces
      const workshopId = parseInt(document.getElementById('fieldWorkshop')?.value, 10);
      if (workshopId) {
        const ws = workshopsData.find(w => w.id === workshopId);
        if (ws && num > ws.spaces) {
          showError(id, `Only ${ws.spaces} space(s) remaining for this workshop.`);
          return false;
        }
      }
      clearError(id); return true;
    }

    default: return true;
  }
};

/* validateTerms
 * Validates the terms checkbox separately.
 * @returns {boolean}
 */
const validateTerms = () => {
  const checkbox = document.getElementById('fieldTerms');
  const error    = document.getElementById('error-fieldTerms');
  if (!checkbox.checked) {
    error.textContent = 'You must accept the terms and conditions to register.';
    error.classList.add('visible');
    return false;
  }
  error.classList.remove('visible');
  return true;
};

/* === INIT WORKSHOPS PAGE === */
const initWorkshopsPage = () => {
  if (!document.getElementById('workshopsContainer')) return;

  renderWorkshops(workshopsData);
  populateWorkshopSelect();

  const fieldIds = ['fieldName', 'fieldEmail', 'fieldPhone', 'fieldDob', 'fieldWorkshop', 'fieldParticipants'];

  // Real-time validation: validate on input and on blur
  fieldIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('blur', () => validateField(el));
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(el);
    });
  });

  // Re-validate participants when workshop changes (spaces check)
  document.getElementById('fieldWorkshop')?.addEventListener('change', () => {
    const participants = document.getElementById('fieldParticipants');
    if (participants && participants.value) validateField(participants);
  });

  // Form submission handler
  document.getElementById('registrationForm')?.addEventListener('submit', (e) => {
    e.preventDefault(); // Never submits to server

    const fieldsValid = fieldIds.map(id => {
      const el = document.getElementById(id);
      return el ? validateField(el) : true;
    }).every(Boolean);

    const termsValid = validateTerms();

    if (!fieldsValid || !termsValid) return;

    // --- SUCCESS ---
    const name      = document.getElementById('fieldName').value.trim();
    const workshopId = parseInt(document.getElementById('fieldWorkshop').value, 10);
    const numPeople  = parseInt(document.getElementById('fieldParticipants').value, 10);
    const ws         = workshopsData.find(w => w.id === workshopId);

    // Decrement available spaces in workshopsData array
    if (ws) ws.spaces -= numPeople;

    // Update spaces badge in workshop cards
    const badge = document.getElementById(`spaces-badge-${workshopId}`);
    if (badge) badge.innerHTML = spacesBadge(ws?.spaces ?? 0);

    // Update register button if fully booked
    if (ws && ws.spaces === 0) {
      const registerBtn = document.querySelector(`.register-btn[data-workshop-id="${workshopId}"]`);
      if (registerBtn) {
        registerBtn.textContent = 'Fully Booked';
        registerBtn.disabled = true;
        registerBtn.style.opacity = '0.5';
        registerBtn.style.cursor = 'not-allowed';
      }
    }

    // Re-render select to reflect updated spaces
    populateWorkshopSelect();

    // Show success message
    const successMsg = document.getElementById('successMessage');
    const successText = document.getElementById('successText');
    if (successText) {
      successText.innerHTML = `
        You have successfully registered <strong>${name}</strong> 
        (${numPeople} participant${numPeople > 1 ? 's' : ''}) for 
        <strong>${ws?.title}</strong> on ${ws ? formatDate(ws.date) : ''}. 
        A confirmation will be sent to your email.
      `;
    }
    if (successMsg) successMsg.classList.add('visible');

    // Clear form
    document.getElementById('registrationForm').reset();
    fieldIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.classList.remove('valid', 'error'); }
    });
    document.getElementById('error-fieldTerms')?.classList.remove('visible');

    // Scroll to success message
    successMsg?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
};

document.addEventListener('DOMContentLoaded', initWorkshopsPage);
