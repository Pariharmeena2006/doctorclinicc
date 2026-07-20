/* =============================================================
   MediCare+ — Main controller
   Shared across all pages. Renders header, footer, floating
   buttons, loader; wires navbar, mobile menu, reveal-on-scroll,
   ripple buttons, card tilt, scroll-to-top, counters, typing.
   ============================================================= */

import { CLINIC, NAV } from './data.js';
import { icon } from './icons.js';

/* ---------- Helpers ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

function imgFade() {
  $$('.img-fade').forEach((el) => {
    if (el.complete) el.classList.add('loaded');
    else el.addEventListener('load', () => el.classList.add('loaded'), { once: true });
  });
}

/* ---------- Loader ---------- */
function initLoader() {
  let loader = $('#siteLoader');
  if (!loader) {
    loader = document.createElement('div');
    loader.id = 'siteLoader';
    loader.className = 'loader';
    loader.innerHTML = '<div class="loader-pulse"></div><div class="loader-ring"></div>';
    document.body.prepend(loader);
  }
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('hidden'), 400));
  // Safety: never trap the user
  setTimeout(() => loader.classList.add('hidden'), 2500);
}

/* ---------- Header ---------- */
function renderHeader() {
  const active = document.body.dataset.page || '';
  const host = $('#siteHeader');
  if (!host) return;

  const topbarSocial = ['facebook', 'twitter', 'instagram', 'linkedin', 'youtube']
    .map((s) => `<a href="#" aria-label="${s}">${icon(s)}</a>`).join('');

  const navLinks = NAV.map((n) =>
    `<a href="${n.href}" class="${n.label.toLowerCase() === active ? 'active' : ''}">${n.label}</a>`
  ).join('');

  const mobileLinks = NAV.map((n) =>
    `<a href="${n.href}" class="${n.label.toLowerCase() === active ? 'active' : ''}">${n.label}</a>`
  ).join('');

  host.innerHTML = `
    <div class="topbar">
      <div class="container">
        <div class="topbar-info">
          <a href="tel:${CLINIC.phoneRaw}">${icon('phone')}<span>${CLINIC.phone}</span></a>
          <a href="mailto:${CLINIC.email}" class="tb-hide">${icon('mail')}<span>${CLINIC.email}</span></a>
          <span class="tb-hide">${icon('clock')}<span>${CLINIC.hours}</span></span>
          <span>${icon('pin')}<span>MG Road, Bengaluru</span></span>
        </div>
        <div class="topbar-social">${topbarSocial}</div>
      </div>
    </div>
    <div class="header" id="mainHeader">
      <nav class="navbar container">
        <a href="./index.html" class="logo" aria-label="${CLINIC.name} home">
          <span class="logo-mark">${icon('heartPulse')}</span>
          <span>MediCare<span>+</span></span>
        </a>
        <div class="nav-menu">${navLinks}</div>
        <div class="nav-actions">
          <a href="./appointment.html" class="btn btn-primary nav-cta">${icon('calendar')} Book Appointment</a>
          <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
    </div>
    <div class="mobile-menu" id="mobileMenu">
      ${mobileLinks}
      <a href="./appointment.html" class="btn btn-primary btn-block">${icon('calendar')} Book Appointment</a>
    </div>
    <div class="mobile-overlay" id="mobileOverlay"></div>
  `;
}

/* ---------- Footer ---------- */
function renderFooter() {
  const host = $('#siteFooter');
  if (!host) return;
  const year = new Date().getFullYear();
  const social = ['facebook', 'twitter', 'instagram', 'linkedin', 'youtube']
    .map((s) => `<a href="#" aria-label="${s}">${icon(s)}</a>`).join('');

  host.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-about">
            <a href="./index.html" class="logo">
              <span class="logo-mark">${icon('heartPulse')}</span>
              <span>MediCare<span>+</span></span>
            </a>
            <p>${CLINIC.tagline}. Advanced multispeciality care with compassion, cutting-edge technology and a patient-first philosophy serving the community for over two decades.</p>
            <div class="footer-social">${social}</div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul class="footer-links">
              ${NAV.slice(0, 6).map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
            </ul>
          </div>
          <div>
            <h4>Departments</h4>
            <ul class="footer-links">
              <li><a href="./departments.html">Cardiology</a></li>
              <li><a href="./departments.html">Neurology</a></li>
              <li><a href="./departments.html">Orthopedic</a></li>
              <li><a href="./departments.html">Pediatrics</a></li>
              <li><a href="./departments.html">Dermatology</a></li>
              <li><a href="./departments.html">Emergency</a></li>
            </ul>
          </div>
          <div class="footer-newsletter">
            <h4>Get in Touch</h4>
            <ul class="footer-contact">
              <li>${icon('pin')}<span>${CLINIC.address}</span></li>
              <li>${icon('phone')}<a href="tel:${CLINIC.phoneRaw}">${CLINIC.phone}</a></li>
              <li>${icon('mail')}<a href="mailto:${CLINIC.email}">${CLINIC.email}</a></li>
              <li>${icon('clock')}<span>${CLINIC.hours}</span></li>
            </ul>
            <form class="footer-newsletter" data-newsletter>
              <input type="email" placeholder="Your email" aria-label="Email" required>
              <button type="submit" aria-label="Subscribe">${icon('send')}</button>
            </form>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${year} ${CLINIC.name}. All rights reserved.</span>
          <span class="dev-credit">Designed &amp; developed by <b>Crafted Studio</b></span>
          <span>
            <a href="./privacy-policy.html">Privacy</a> &middot;
            <a href="./terms.html">Terms</a> &middot;
            <a href="./faq.html">FAQ</a>
          </span>
        </div>
      </div>
    </footer>
  `;
}

/* ---------- Floating Buttons ---------- */
function renderFloating() {
  const host = $('#floatingBtns');
  if (!host) return;
  host.innerHTML = `
    <a href="https://wa.me/${CLINIC.whatsapp}?text=Hello%20Doctor,%0A%0AI%20would%20like%20to%20book%20an%20appointment." class="fab-whatsapp" target="_blank" rel="noopener" data-tip="WhatsApp us" aria-label="WhatsApp">${icon('whatsapp')}</a>
    <a href="tel:${CLINIC.phoneRaw}" class="fab-phone" data-tip="Call now" aria-label="Call">${icon('phone')}</a>
    <a href="./appointment.html" class="fab-appointment" data-tip="Book appointment" aria-label="Book appointment">${icon('calendar')}</a>
    <button class="fab-top" id="scrollTop" data-tip="Back to top" aria-label="Back to top">${icon('arrowUp')}</button>
  `;

  // Mobile sticky bar
  const mobileBar = document.createElement('div');
  mobileBar.className = 'mobile-sticky-bar';
  mobileBar.id = 'mobileStickyBar';
  mobileBar.innerHTML = `
    <a href="tel:${CLINIC.phoneRaw}" class="msb-call">${icon('phone')}<span>Call</span></a>
    <a href="https://wa.me/${CLINIC.whatsapp}?text=Hello%20Doctor,%0A%0AI%20would%20like%20to%20book%20an%20appointment." class="msb-whatsapp" target="_blank" rel="noopener">${icon('whatsapp')}<span>WhatsApp</span></a>
    <a href="./appointment.html" class="msb-book">${icon('calendar')}<span>Book</span></a>
  `;
  document.body.appendChild(mobileBar);
}

/* ---------- Sticky navbar + scroll-to-top ---------- */
function initScroll() {
  const header = $('#mainHeader');
  const top = $('#scrollTop');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 30);
    if (top) top.classList.toggle('visible', y > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  top && top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const ham = $('#hamburger');
  const menu = $('#mobileMenu');
  const overlay = $('#mobileOverlay');
  if (!ham) return;
  const close = () => {
    ham.classList.remove('open'); menu.classList.remove('open'); overlay.classList.remove('open');
    ham.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '';
  };
  ham.addEventListener('click', () => {
    const open = ham.classList.toggle('open');
    menu.classList.toggle('open', open); overlay.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  overlay.addEventListener('click', close);
  $$('#mobileMenu a').forEach((a) => a.addEventListener('click', close));
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = $$('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((e) => io.observe(e));
}

/* ---------- Ripple effect ---------- */
function initRipple() {
  $$('.btn').forEach((btn) => {
    if (btn.dataset.ripple) return;
    btn.dataset.ripple = '1';
    btn.classList.add('ripple');
    btn.addEventListener('click', (e) => {
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const rip = document.createElement('span');
      rip.className = 'rip';
      rip.style.width = rip.style.height = size + 'px';
      rip.style.left = (e.clientX - r.left - size / 2) + 'px';
      rip.style.top = (e.clientY - r.top - size / 2) + 'px';
      btn.appendChild(rip);
      setTimeout(() => rip.remove(), 650);
    });
  });
}

/* ---------- Card tilt ---------- */
function initTilt() {
  $$('.tilt').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ---------- Counters ---------- */
export function initCounters(scope = document) {
  const counters = $$('[data-counter]', scope);
  if (!counters.length) return;
  const animate = (el) => {
    const target = +el.dataset.counter;
    const suffix = el.dataset.suffix || '';
    const dur = 1800; const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.innerHTML = Math.floor(eased * target).toLocaleString() + `<span class="suffix">${suffix}</span>`;
      if (p < 1) requestAnimationFrame(step);
      else el.innerHTML = target.toLocaleString() + `<span class="suffix">${suffix}</span>`;
    };
    requestAnimationFrame(step);
  };
  if (!('IntersectionObserver' in window)) { counters.forEach(animate); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.4 });
  counters.forEach((c) => io.observe(c));
}

/* ---------- Typing effect ---------- */
export function initTyping() {
  $$('[data-typing]').forEach((el) => {
    const words = el.dataset.typing.split('|');
    let w = 0, c = 0, deleting = false;
    el.classList.add('typer-cursor');
    const tick = () => {
      const word = words[w];
      el.textContent = word.slice(0, c);
      if (!deleting && c < word.length) { c++; setTimeout(tick, 90); }
      else if (deleting && c > 0) { c--; setTimeout(tick, 45); }
      else if (!deleting && c === word.length) { deleting = true; setTimeout(tick, 1600); }
      else { deleting = false; w = (w + 1) % words.length; setTimeout(tick, 350); }
    };
    tick();
  });
}

/* ---------- Newsletter ---------- */
function initNewsletter() {
  $$('[data-newsletter]').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = f.querySelector('input');
      if (input.value) {
        input.value = '';
        const btn = f.querySelector('button');
        const original = btn.innerHTML;
        btn.innerHTML = icon('check');
        setTimeout(() => { btn.innerHTML = original; }, 1800);
      }
    });
  });
}

/* ---------- Parallax hero shapes ---------- */
function initParallax() {
  const shapes = $$('.parallax-shape');
  if (!shapes.length) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    shapes.forEach((s, i) => {
      const speed = +s.dataset.speed || 0.2;
      s.style.transform = `translateY(${y * speed}px)`;
    });
  }, { passive: true });
}

/* ---------- Inject shared layout & init ---------- */
export function initApp() {
  renderHeader();
  renderFooter();
  initLoader();
  initScroll();
  initMobileMenu();
  initReveal();
  initRipple();
  initTilt();
  initNewsletter();
  initParallax();
  imgFade();
  initTyping();
}

export const helpers = { $, $$, icon, CLINIC, NAV };
