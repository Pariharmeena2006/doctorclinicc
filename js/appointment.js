/* =============================================================
   MediCare+ — Appointment form validation + success popup
   ============================================================= */

import { DOCTORS } from './data.js';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

export function initAppointment() {
  const form = $('#appointmentForm');
  if (!form) return;

  // Populate doctor dropdown by department
  const deptSel = $('#apDept', form);
  const docSel = $('#apDoctor', form);
  if (deptSel && docSel) {
    const populateDoctors = () => {
      const dept = deptSel.value;
      const list = DOCTORS.filter((d) => d.dept === dept);
      docSel.innerHTML = '<option value="">Select Doctor</option>' +
        list.map((d) => `<option value="${d.name}">${d.name} — ${d.spec}</option>`).join('') +
        (list.length === 0 ? DOCTORS.map((d) => `<option value="${d.name}">${d.name}</option>`).join('') : '');
    };
    deptSel.addEventListener('change', populateDoctors);
    populateDoctors();
  }

  // Min date = today
  const dateField = $('#apDate', form);
  if (dateField) {
    const today = new Date().toISOString().split('T')[0];
    dateField.min = today;
  }

  // Validation
  const rules = {
    apName: (v) => v.trim().length >= 2 || 'Please enter your full name',
    apPhone: (v) => /^[0-9+\-\s]{8,15}$/.test(v.trim()) || 'Enter a valid phone number',
    apEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email',
    apDept: (v) => v !== '' || 'Please select a department',
    apDoctor: (v) => v !== '' || 'Please select a doctor',
    apDate: (v) => v !== '' || 'Please choose a date',
    apTime: (v) => v !== '' || 'Please choose a time',
  };

  const validateField = (name) => {
    const field = $(`#${name}`, form);
    if (!field) return true;
    const group = field.closest('.form-group');
    const errEl = $('.form-error', group);
    const rule = rules[name];
    const res = rule(field.value);
    if (res === true) { group.classList.remove('invalid'); if (errEl) errEl.textContent = ''; return true; }
    group.classList.add('invalid'); if (errEl) errEl.textContent = res; return false;
  };

  Object.keys(rules).forEach((name) => {
    const f = $(`#${name}`, form);
    f && f.addEventListener('blur', () => validateField(name));
    f && f.addEventListener('input', () => {
      const g = f.closest('.form-group');
      if (g.classList.contains('invalid')) validateField(name);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    Object.keys(rules).forEach((n) => { if (!validateField(n)) ok = false; });
    if (!ok) {
      const firstErr = $('.form-group.invalid', form);
      firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    showSuccess();
    form.reset();
    if (deptSel && docSel) populateDoctors();
  });

  function showSuccess() {
    let popup = $('#successPopup');
    if (!popup) {
      popup = document.createElement('div');
      popup.id = 'successPopup';
      popup.className = 'popup-overlay';
      popup.innerHTML = `
        <div class="popup">
          <div class="popup-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <h3>Appointment Booked!</h3>
          <p>Thank you. Your appointment request has been received. Our team will call you within 30 minutes to confirm the schedule.</p>
          <button class="btn btn-primary btn-block" id="popupClose">Done</button>
        </div>
      `;
      document.body.appendChild(popup);
    }
    popup.classList.add('open');
    document.body.style.overflow = 'hidden';
    const close = () => { popup.classList.remove('open'); document.body.style.overflow = ''; };
    $('#popupClose', popup).addEventListener('click', close);
    popup.addEventListener('click', (e) => { if (e.target === popup) close(); });
  }
}
