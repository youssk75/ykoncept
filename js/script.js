// ── CUSTOM CURSOR ─────────────────────────────
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  if (cursor) { cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px'; }
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  if (follower) { follower.style.left = followerX + 'px'; follower.style.top = followerY + 'px'; }
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a,button,.svc-item,.pw-browser').forEach(el => {
  el.addEventListener('mouseenter', () => { if (cursor) cursor.classList.add('expand'); if (follower) follower.classList.add('expand'); });
  el.addEventListener('mouseleave', () => { if (cursor) cursor.classList.remove('expand'); if (follower) follower.classList.remove('expand'); });
});

// ── PRELOADER ─────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const p = document.querySelector('.preloader');
    if (p) p.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2000);
});
document.body.style.overflow = 'hidden';

// ── NAV SCROLL ────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
  const btt = document.getElementById('backToTop');
  if (btt) btt.classList.toggle('show', window.scrollY > 400);
});

// ── MOBILE NAV ────────────────────────────────
function toggleNav() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.getElementById('hbg');
  if (!menu) return;
  menu.classList.toggle('open');
  if (btn) btn.setAttribute('aria-expanded', menu.classList.contains('open'));
}

// ── SCROLL REVEAL ─────────────────────────────
const ro = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      ro.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el => ro.observe(el));

// ── COOKIE BANNER ─────────────────────────────
function showCookieBanner() {
  let consent; try { consent = localStorage.getItem('yk_cookie_consent'); } catch(e){}
  if (!consent) {
    setTimeout(() => {
      const b = document.getElementById('cookieBanner');
      if (b) b.classList.add('show');
    }, 2500);
  }
}
function acceptCookies() {
  try { localStorage.setItem('yk_cookie_consent', 'accepted'); } catch(e){}
  const b = document.getElementById('cookieBanner');
  if (b) b.classList.remove('show');
}
function declineCookies() {
  try { localStorage.setItem('yk_cookie_consent', 'declined'); } catch(e){}
  const b = document.getElementById('cookieBanner');
  if (b) b.classList.remove('show');
}
showCookieBanner();

// ── CONTACT FORM ──────────────────────────────
function sendEnquiry() {
  const name    = (document.getElementById('cName') || {}).value || '';
  const email   = (document.getElementById('cEmail') || {}).value || '';
  const service = (document.getElementById('cService') || {}).value || '';
  const budget  = (document.getElementById('cBudget') || {}).value || '';
  const msg     = (document.getElementById('cMsg') || {}).value || '';

  if (!name.trim()) { alert('Please enter your name.'); return; }

  let text = `Hello YKoncept! 👋\n\n`;
  text += `*Name:* ${name}\n`;
  if (email) text += `*Email:* ${email}\n`;
  if (service) text += `*Service:* ${service}\n`;
  if (budget) text += `*Budget:* ${budget}\n`;
  if (msg) text += `\n*Project details:*\n${msg}`;
  text += `\n\nLooking forward to working together!`;

  const btn = document.querySelector('.btn-submit');
  if (btn) { btn.textContent = 'Opening WhatsApp...'; btn.style.background = '#25D366'; }

  setTimeout(() => {
    window.open(`https://wa.me/447798515666?text=${encodeURIComponent(text)}`, '_blank');
    const form = document.querySelector('.form-wrap');
    if (form) form.innerHTML = `
      <div class="form-success" style="display:block">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C8A96E" stroke-width="1.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        <h4>Message sent</h4>
        <p>Thank you for reaching out. We will respond within 24 hours.</p>
      </div>`;
  }, 600);
}

// ── SMOOTH SCROLL ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    document.getElementById('mobileMenu')?.classList.remove('open');
  });
});
