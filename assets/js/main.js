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

// ─── MOUSE TRACKING EFFECT ──────────────
const hero = document.querySelector('.hero');
if (hero) {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    hero.style.setProperty('--mouse-x', `${x}%`);
    hero.style.setProperty('--mouse-y', `${y}%`);
  }, { passive: true });
}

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

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity .7s ease, transform .7s ease';
  el.style.transitionDelay = `${i * 0.08}s`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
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
    let visibleCount = 0;

    cards.forEach((card, index) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.transition = 'opacity .4s ease, transform .4s ease';

      if (match) {
        card.classList.remove('hidden');
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        }, visibleCount * 50);
        visibleCount++;
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px) scale(0.95)';
        setTimeout(() => card.classList.add('hidden'), 400);
      }
    });
  });
});

// ─── CARD HOVER 3D EFFECT ───────────────
cards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
  });
});

// ─── CONTACT FORM (Formspree-ready) ──────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type=submit]');
    const original = btn.textContent;
    
    // Add loading animation
    btn.textContent = 'Enviando...';
    btn.disabled = true;
    btn.style.opacity = '0.7';
    
    // Create loading animation
    const loader = document.createElement('span');
    loader.style.cssText = 'display:inline-block;margin-left:.5rem;animation:spin 1s linear infinite;';
    loader.innerHTML = '⟳';
    btn.appendChild(loader);

    // ── Para usar com Formspree:
    // 1. Crie conta em formspree.io
    // 2. Substitua a URL abaixo pelo seu endpoint
    // const endpoint = 'https://formspree.io/f/SEU_ID';
    // const res = await fetch(endpoint, { method:'POST', body: new FormData(form), headers:{ 'Accept':'application/json' } });

    // Simulação para demo local
    await new Promise(r => setTimeout(r, 1200));
    const success = true; // troque para res.ok quando usar Formspree

    if (success) {
      // Success animation
      btn.innerHTML = '✓ Mensagem enviada com sucesso!';
      btn.style.background = '#2ecc71';
      btn.style.opacity = '1';
      form.reset();
      
      // Trigger success animation on form
      form.style.animation = 'successPulse .6s ease';
      
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.style.opacity = '';
        btn.disabled = false;
        form.style.animation = '';
      }, 3500);
    } else {
      // Error animation
      btn.innerHTML = '✕ Erro — tente novamente';
      btn.style.background = '#e74c3c';
      btn.style.opacity = '1';
      form.style.animation = 'shake .4s ease';
      
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.style.opacity = '';
        btn.disabled = false;
        form.style.animation = '';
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

// ─── PARALLAX SCROLL EFFECT ─────────────
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const deco = document.querySelector('.sobre__deco');
  if (deco) {
    deco.style.transform = `translateY(${scrollY * 0.15}px)`;
  }
}, { passive: true });

// ─── BUTTON RIPPLE EFFECT (already in CSS) ─

// ─── SMOOTH SCROLL ANCHOR LINKS ────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || !document.querySelector(href)) return;
    
    e.preventDefault();
    const target = document.querySelector(href);
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ─── KEYBOARD NAVIGATION ────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && burger.classList.contains('open')) {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

// ─── ADD ANIMATIONS TO STYLESHEET ──────
if (!document.querySelector('style[data-animations]')) {
  const style = document.createElement('style');
  style.setAttribute('data-animations', 'true');
  style.textContent = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    
    @keyframes successPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.02); }
    }
    
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-8px); }
      75% { transform: translateX(8px); }
    }
  `;
  document.head.appendChild(style);
}
