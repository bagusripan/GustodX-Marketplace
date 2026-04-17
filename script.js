// ── CURSOR ──────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX - 6 + 'px';
  cursor.style.top = e.clientY - 6 + 'px';
  ring.style.left = e.clientX - 16 + 'px';
  ring.style.top = e.clientY - 16 + 'px';
});

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(2)';
    ring.style.transform = 'scale(1.4)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
    ring.style.transform = 'scale(1)';
  });
});

// ── PARTICLES ─────────────────────────────────────────
const colors = ['#00f5ff', '#39ff14', '#ff006e', '#ffe600'];
const pContainer = document.getElementById('particles');

for (let i = 0; i < 20; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
  p.style.animationDuration = (8 + Math.random() * 12) + 's';
  p.style.animationDelay = (Math.random() * 10) + 's';
  p.style.background = colors[Math.floor(Math.random() * colors.length)];
  p.style.boxShadow = '0 0 4px ' + p.style.background;
  pContainer.appendChild(p);
}

// ── COUNTER ANIMATION ─────────────────────────────────
function animCount(el, target, suffix = '') {
  let start = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, 20);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animCount(document.getElementById('cnt1'), 500, '+');
      animCount(document.getElementById('cnt2'), 6);
      document.getElementById('cnt3').textContent = '5.0';
      observer.disconnect();
    }
  });
}, { threshold: 0.5 });

observer.observe(document.getElementById('cnt1'));

// ── FADE IN ON SCROLL ─────────────────────────────────
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => fadeObs.observe(el));

// ── SMOOTH SCROLL ─────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
