/* =============================================================
   MediCare+ — Hero slider + testimonials slider
   ============================================================= */

export function initHeroSlider() {
  const slider = $('#heroSlider');
  if (!slider) return;
  const slides = $$('.hero-slide', slider);
  const dots = $$('.hero-dots button', slider);
  if (!slides.length) return;
  let cur = 0, timer;

  const go = (n) => {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === cur));
    dots.forEach((d, i) => d.classList.toggle('active', i === cur));
  };
  const next = () => go(cur + 1);
  const prev = () => go(cur - 1);
  const play = () => { timer = setInterval(next, 6000); };
  const stop = () => clearInterval(timer);

  $('#heroNext', slider)?.addEventListener('click', () => { next(); stop(); play(); });
  $('#heroPrev', slider)?.addEventListener('click', () => { prev(); stop(); play(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { go(i); stop(); play(); }));

  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', play);

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (!$('.hero-slide.active')) return;
    if (e.key === 'ArrowRight') { next(); stop(); play(); }
    if (e.key === 'ArrowLeft') { prev(); stop(); play(); }
  });

  // Touch swipe
  let startX = 0;
  slider.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); stop(); play(); }
  }, { passive: true });

  play();
}

export function initTestimonials() {
  const track = $('#tTrack');
  if (!track) return;
  const items = $$('.testimonial', track);
  if (!items.length) return;
  let cur = 0, timer;
  const total = items.length;

  const update = () => { track.style.transform = `translateX(-${cur * 100}%)`; };
  const next = () => { cur = (cur + 1) % total; update(); };
  const prev = () => { cur = (cur - 1 + total) % total; update(); };
  const play = () => { timer = setInterval(next, 5500); };
  const stop = () => clearInterval(timer);

  $('#tNext')?.addEventListener('click', () => { next(); stop(); play(); });
  $('#tPrev')?.addEventListener('click', () => { prev(); stop(); play(); });
  track.parentElement.addEventListener('mouseenter', stop);
  track.parentElement.addEventListener('mouseleave', play);

  let startX = 0;
  track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); stop(); play(); }
  }, { passive: true });

  play();
}

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
