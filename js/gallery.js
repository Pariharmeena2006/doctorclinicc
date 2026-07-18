/* =============================================================
   MediCare+ — Gallery filtering + lightbox
   ============================================================= */

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

export function initGallery() {
  const grid = $('#galleryGrid');
  if (!grid) return;
  const items = $$('.gallery-item', grid);
  const filters = $$('.gallery-filters button');
  let current = [];
  let lbIndex = 0;

  // Filtering
  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      filters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      items.forEach((item) => {
        const show = cat === 'all' || item.dataset.cat === cat;
        item.style.display = show ? '' : 'none';
        item.classList.toggle('reveal', show);
        if (show) requestAnimationFrame(() => item.classList.add('in'));
      });
    });
  });

  // Build lightbox
  let lb = $('#lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.className = 'lightbox';
    lb.innerHTML = `
      <button class="lb-close" aria-label="Close">${iconHTML('close')}</button>
      <button class="lb-prev" aria-label="Previous">${iconHTML('arrowLeft')}</button>
      <button class="lb-next" aria-label="Next">${iconHTML('arrowRight')}</button>
      <img src="" alt="Gallery image enlarged">
    `;
    document.body.appendChild(lb);
  }
  const lbImg = $('img', lb);

  const openLB = (i) => {
    lbIndex = i;
    lbImg.src = current[i];
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const closeLB = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  const navLB = (d) => {
    lbIndex = (lbIndex + d + current.length) % current.length;
    lbImg.src = current[lbIndex];
  };

  items.forEach((item, i) => {
    item.addEventListener('click', () => {
      // Build current list based on visible items
      current = $$('.gallery-item', grid).filter((it) => it.style.display !== 'none').map((it) => it.querySelector('img').dataset.full);
      const visibleIndex = $$('.gallery-item', grid).filter((it) => it.style.display !== 'none').indexOf(item);
      openLB(visibleIndex);
    });
  });

  $('.lb-close', lb).addEventListener('click', closeLB);
  $('.lb-prev', lb).addEventListener('click', () => navLB(-1));
  $('.lb-next', lb).addEventListener('click', () => navLB(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLB(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowRight') navLB(1);
    if (e.key === 'ArrowLeft') navLB(-1);
  });
}

function iconHTML(name) {
  const I = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  if (name === 'close') return I('<path d="M18 6L6 18M6 6l12 12"/>');
  if (name === 'arrowLeft') return I('<path d="M19 12H5M12 19l-7-7 7-7"/>');
  if (name === 'arrowRight') return I('<path d="M5 12h14M12 5l7 7-7 7"/>');
  return '';
}
