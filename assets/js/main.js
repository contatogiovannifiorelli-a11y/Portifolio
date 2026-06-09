/* =========================================
   PORTFOLIO MAIN SCRIPT
   ========================================= */

// ─── NAV: scroll state + burger ──────────
const nav    = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ─── HERO CANVAS — animated chart bars ───
function buildHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const groups = [
    { right: '8%',  bottom: '0', bars: [55, 80, 65, 90, 70, 50, 78], baseOp: .055, dur: 2.6 },
    { right: '22%', bottom: '0', bars: [40, 68, 50, 75, 45],          baseOp: .04,  dur: 3.1 },
    { right: '35%', bottom: '0', bars: [30, 50, 42, 60],               baseOp: .03,  dur: 2.9 },
  ];

  groups.forEach(g => {
    const grp = document.createElement('div');
    grp.className = 'bar-group';
    grp.style.cssText = `right:${g.right};bottom:${g.bottom}`;

    g.bars.forEach((h, i) => {
      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.style.cssText = [
        `height:${h * 2}px`,
        `--op:${g.baseOp}`,
        `--dur:${g.dur + i * 0.2}s`,
        `--del:${i * 0.15}s`,
      ].join(';');
      grp.appendChild(bar);
    });

    canvas.appendChild(grp);
  });
}

buildHeroCanvas();

// ─── COUNTER ANIMATION ────────────────────
function animateCounter(el) {
  const target = +el.dataset.target;
  const dur    = 1400;
  const start  = performance.now();

  function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3); // ease-out-cubic
    el.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }

  requestAnimationFrame(tick);
}

// Trigger counters when hero is visible
const counterEls = document.querySelectorAll('.stat__n[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: .5 });

counterEls.forEach(el => counterObserver.observe(el));

// ─── SKILL BARS ───────────────────────────
const barFills = document.querySelectorAll('.skill-bar__fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width + '%';
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: .3 });

barFills.forEach(el => barObserver.observe(el));

// ─── SCROLL REVEAL ────────────────────────
const revealEls = document.querySelectorAll('.card, .skill-card, .sobre-layout, .contact-layout');

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .1 });

revealEls.forEach(el => revealObserver.observe(el));

// ─── PROJECT FILTER ──────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const cards      = document.querySelectorAll('#projectsGrid .card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.transition = 'opacity .25s ease, transform .25s ease';

      if (match) {
        card.classList.remove('hidden');
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(8px)';
        setTimeout(() => card.classList.add('hidden'), 250);
      }
    });
  });
});

// ─── CONTACT FORM (Formspree-ready) ──────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type=submit]');
    const original = btn.textContent;
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    // ── Para usar com Formspree:
    // 1. Crie conta em formspree.io
    // 2. Substitua a URL abaixo pelo seu endpoint
    // const endpoint = 'https://formspree.io/f/SEU_ID';
    // const res = await fetch(endpoint, { method:'POST', body: new FormData(form), headers:{ 'Accept':'application/json' } });

    // Simulação para demo local
    await new Promise(r => setTimeout(r, 1200));
    const success = true; // troque para res.ok quando usar Formspree

    if (success) {
      btn.textContent = '✓ Mensagem enviada!';
      btn.style.background = '#2ecc71';
      form.reset();
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.disabled = false;
      }, 3500);
    } else {
      btn.textContent = 'Erro — tente novamente';
      btn.style.background = '#e74c3c';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }
  });
}

// ─── ACTIVE NAV LINK on scroll ───────────
const sections = document.querySelectorAll('section[id]');
const navAnchorEls = document.querySelectorAll('.nav__links a:not(.btn)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navAnchorEls.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}`
          ? 'var(--text)'
          : '';
      });
    }
  });
}, { threshold: .4 });

sections.forEach(s => sectionObserver.observe(s));
