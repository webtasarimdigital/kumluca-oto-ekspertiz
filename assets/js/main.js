/* Dynobil Kumluca Oto Ekspertiz — etkileşimler ve animasyonlar (bağımlılıksız) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Yükleme ekranı */
  const finishLoad = () => {
    document.body.classList.add('is-loaded');
    $('.loader')?.classList.add('is-done');
    startGauge();
  };
  if (document.readyState === 'complete') setTimeout(finishLoad, 300);
  else window.addEventListener('load', () => setTimeout(finishLoad, 300));
  setTimeout(finishLoad, 2500); // yedek: yavaş görsellerde bekletme

  /* Yıl */
  $$('[data-year]').forEach(el => (el.textContent = new Date().getFullYear()));

  /* Menü: kaydırınca arka plan + mobil menü */
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 30);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const burger = $('.nav__burger');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('.nav__links a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));

  /* Aktif menü bağlantısı */
  const links = $$('.nav__links a');
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => secObs.observe(s));

  /* Görünür olunca belir (sıralı gecikme) */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      revObs.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    el.style.setProperty('--d', Math.min(sibs.indexOf(el), 6) * 0.08 + 's');
    revObs.observe(el);
  });

  /* Sayaçlar */
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, to = parseFloat(el.dataset.to), dec = +el.dataset.dec || 0;
      const dur = 1800, t0 = performance.now();
      const tick = t => {
        const p = Math.min((t - t0) / dur, 1), v = to * (1 - Math.pow(1 - p, 4));
        el.textContent = v.toFixed(dec).replace('.', ',');
        if (p < 1) requestAnimationFrame(tick);
      };
      reduce ? (el.textContent = to.toFixed(dec).replace('.', ',')) : requestAnimationFrame(tick);
      countObs.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('.count').forEach(el => countObs.observe(el));

  /* Dyno göstergesi */
  const ticks = $('.gauge__ticks');
  if (ticks) {
    const NS = 'http://www.w3.org/2000/svg';
    for (let i = 0; i <= 27; i++) {
      const a = (135 + i * 10) * Math.PI / 180, major = i % 3 === 0;
      const r1 = major ? 90 : 97, r2 = 105;
      const l = document.createElementNS(NS, 'line');
      l.setAttribute('x1', 150 + r1 * Math.cos(a)); l.setAttribute('y1', 150 + r1 * Math.sin(a));
      l.setAttribute('x2', 150 + r2 * Math.cos(a)); l.setAttribute('y2', 150 + r2 * Math.sin(a));
      if (major) l.classList.add('major');
      ticks.appendChild(l);
    }
  }
  let gaugeStarted = false;
  function startGauge() {
    if (gaugeStarted) return; gaugeStarted = true;
    const arc = $('.gauge__arc'), needle = $('.gauge__needle'), val = $('.gauge__value');
    if (!arc) return;
    const max = 300, ARC = 565;
    const run = target => {
      const frac = target / max;
      arc.style.strokeDasharray = `${ARC * frac} 754`;
      needle.style.transform = `rotate(${-135 + 270 * frac}deg)`;
      const from = +val.textContent || 0, t0 = performance.now(), dur = 2400;
      const step = t => {
        const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        val.textContent = Math.round(from + (target - from) * e);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    run(+val.dataset.target);
    if (!reduce) {
      // Dyno çekişini taklit et: güç değeri hafifçe dalgalansın
      const vals = [212, 168, 241, 186, 228, 194];
      let i = 0;
      setInterval(() => run(vals[i++ % vals.length]), 3600);
    }
  }

  /* Süreç ilerleme çubuğu */
  const steps = $('#surec'), bar = $('.steps__progress');
  if (steps && bar) {
    const upd = () => {
      const r = steps.getBoundingClientRect();
      const p = Math.min(Math.max((innerHeight - r.top) / (r.height + innerHeight * 0.4), 0), 1);
      bar.style.setProperty('--p', p.toFixed(3));
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* Paralaks */
  const par = $$('.parallax');
  if (par.length && !reduce) {
    const upd = () => par.forEach(el => {
      const r = el.getBoundingClientRect(), s = +el.dataset.speed || 0.1;
      const img = el.querySelector('img');
      if (img) img.style.transform = `translateY(${(r.top - innerHeight / 2) * -s}px)`;
    });
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* Fare ile etkileşimler (yalnızca masaüstü) */
  if (matchMedia('(hover:hover)').matches && !reduce) {
    const glow = $('.cursor-glow');
    addEventListener('pointermove', e => {
      glow.style.transform = `translate(${e.clientX - 210}px, ${e.clientY - 210}px)`;
    }, { passive: true });
    glow.style.left = glow.style.top = '0';

    // Manyetik butonlar
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      b.addEventListener('pointerleave', () => (b.style.transform = ''));
    });

    // 3B eğim + ışık takibi kartlarda
    $$('.tilt').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-4px)`;
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      });
      c.addEventListener('pointerleave', () => (c.style.transform = ''));
    });
  }

  /* Şu an açık mı? (Pzt–Cmt 08:00–19:00, Türkiye saati) */
  const badge = $('[data-open]');
  if (badge) {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Istanbul' }));
    const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    const open = d >= 1 && d <= 6 && m >= 480 && m < 1140;
    badge.textContent = open ? '● Şu an açık' : '● Şu an kapalı';
    badge.classList.add(open ? 'on' : 'off');
  }
})();
