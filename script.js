// Header style on scroll + back-to-top
const header = document.getElementById('header');
const toTop = document.getElementById('toTop');
const solidHeader = document.body.classList.contains('subpage');
const onScroll = () => {
  header.classList.toggle('scrolled', solidHeader || window.scrollY > 40);
  toTop.classList.toggle('show', window.scrollY > 600);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  header.classList.toggle('scrolled', open || window.scrollY > 40);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', false);
  onScroll();
}));

// Reveal on scroll + stat counters
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    e.target.querySelectorAll('[data-count]').forEach(el => {
      const target = +el.dataset.count;
      const start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / 1400, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, .post').forEach(el => { el.classList.add('reveal'); io.observe(el); });

// Contact form: sends enquiries to ops@insparkia.com via Web3Forms
const contactForm = document.getElementById('contactForm');
if (contactForm) contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = document.getElementById('contactSubmit');
  const ok = document.getElementById('formNote');
  const err = document.getElementById('formError');
  ok.hidden = true; err.hidden = true;
  btn.disabled = true;
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(contactForm)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message || 'Submission failed');
    ok.hidden = false;
    contactForm.reset();
  } catch (_) {
    err.hidden = false;
  } finally {
    btn.disabled = false;
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

// Phone numbers: ask whether to call or open WhatsApp
const chooser = document.getElementById('contactChooser');
if (chooser && chooser.showModal) {
  const callLink = document.getElementById('chooserCall');
  const waLink = document.getElementById('chooserWa');
  document.querySelectorAll('.phone-btn').forEach(btn => btn.addEventListener('click', () => {
    document.getElementById('chooserNumber').textContent = btn.textContent;
    callLink.href = 'tel:' + btn.dataset.tel;
    waLink.href = 'https://wa.me/' + btn.dataset.wa + '?text=' + encodeURIComponent('Hi Sparkia, I am interested.');
    chooser.showModal();
  }));
  [callLink, waLink].forEach(a => a.addEventListener('click', () => chooser.close()));
  document.getElementById('chooserClose').addEventListener('click', () => chooser.close());
  chooser.addEventListener('click', e => { if (e.target === chooser) chooser.close(); });
}

// Floating sparks in hero
(() => {
  const canvas = document.getElementById('sparks');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w, h, dots;
  const colors = ['#4a9be0', '#9fd6c6', '#ffffff'];
  const resize = () => {
    w = canvas.width = canvas.offsetWidth * devicePixelRatio;
    h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    const n = Math.min(90, Math.floor(canvas.offsetWidth / 14));
    dots = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: (Math.random() * 1.8 + .4) * devicePixelRatio,
      vx: (Math.random() - .5) * .3, vy: -(Math.random() * .4 + .1),
      c: colors[Math.floor(Math.random() * colors.length)],
      a: Math.random()
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      d.x += d.vx; d.y += d.vy; d.a += .02;
      if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
      ctx.globalAlpha = .35 + Math.sin(d.a) * .3;
      ctx.fillStyle = d.c;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  addEventListener('resize', resize);
  resize(); draw();
})();
