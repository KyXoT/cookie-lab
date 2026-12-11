/* The Cookie Lab — interacciones y animación */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.LAB;
  const I = window.LAB_I18N;
  const t = I.t;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TOUCH = matchMedia('(pointer: coarse)').matches;
  const PAGE = document.body.dataset.page;
  const euro = I.euro;
  const img = id => I.asset(`assets/img/cookies/${id}.png`);
  const byId = Object.fromEntries(D.cookies.map(c => [c.id, c]));
  const rand = (a, b) => a + Math.random() * (b - a);
  const hasGsap = typeof window.gsap !== 'undefined';

  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ---------------- Smooth scroll ---------------- */
  let lenis = null;
  if (!RM && hasGsap && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollToEl = (el, offset = 0) => {
    if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
    else scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset, behavior: RM ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    closeDrawer();
    scrollToEl(el);
  });

  /* ---------------- Header hide/show ---------------- */
  const hdr = $('.hdr');
  let lastY = 0;
  const onScroll = y => {
    if (!hdr) return;
    if (y > 240 && y > lastY + 4) hdr.classList.add('is-hidden');
    else if (y < lastY - 4 || y < 240) hdr.classList.remove('is-hidden');
    lastY = y;
  };
  if (lenis) lenis.on('scroll', ({ scroll }) => onScroll(scroll));
  else addEventListener('scroll', () => onScroll(scrollY), { passive: true });

  /* ---------------- Toast ---------------- */
  const toastEl = $('[data-toast]');
  let toastT;
  const toast = msg => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  };

  /* ---------------- Cart ---------------- */
  const CART_KEY = 'lab-cart-v1';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (_) { cart = []; }
  const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) {} };
  const cartCount = () => cart.reduce((n, it) => n + (it.qty || 1), 0);
  const itemPrice = it => it.type === 'cookie' ? D.cookiePrice * it.qty : it.type === 'xmas' ? D.xmas.price * it.qty : it.price;

  function renderCart(bump) {
    const n = cartCount();
    $$('[data-cart-count]').forEach(el => {
      el.textContent = n;
      if (bump && hasGsap && !RM) gsap.fromTo(el, { scale: 1.6 }, { scale: 1, duration: .6, ease: 'elastic.out(1, .4)' });
    });
    const list = $('[data-cart-items]');
    if (!list) return;
    list.innerHTML = '';
    cart.forEach((it, i) => {
      const li = document.createElement('li');
      li.className = 'drawer__item';
      let thumbs, title, sub;
      if (it.type === 'cookie') {
        thumbs = `<img src="${img(it.id)}" alt="">`;
        title = byId[it.id].name; sub = `${it.qty} × ${euro(D.cookiePrice)}`;
      } else if (it.type === 'xmas') {
        thumbs = `<img src="${I.asset('assets/img/navidad-box.png')}" alt="">`;
        title = D.xmas.name; sub = `${it.qty} × ${euro(D.xmas.price)}`;
      } else {
        thumbs = it.cookies.slice(0, 3).map(id => `<img src="${img(id)}" alt="">`).join('');
        title = t(it.gift ? 'cart.boxGift' : 'cart.box', { n: it.size });
        const counts = {};
        it.cookies.forEach(id => counts[id] = (counts[id] || 0) + 1);
        sub = Object.entries(counts).map(([id, q]) => `${q}× ${byId[id].short}`).join(', ');
      }
      li.innerHTML = `<div class="drawer__thumbs">${thumbs}</div>
        <div><h3>${title}</h3><p>${sub}</p><button type="button" class="rm" data-rm="${i}">${t('cart.remove')}</button></div>
        <b>${euro(itemPrice(it))}</b>`;
      list.appendChild(li);
    });
    const total = cart.reduce((s, it) => s + itemPrice(it), 0);
    const tot = $('[data-cart-total]'); if (tot) tot.textContent = euro(total);
    const empty = $('[data-cart-empty]'); if (empty) empty.hidden = cart.length > 0;
  }
  function addToCart(item, msg) {
    if (item.type === 'cookie' || item.type === 'xmas') {
      const ex = cart.find(c => c.type === item.type && c.id === item.id);
      if (ex) ex.qty += 1; else cart.push({ ...item, qty: 1 });
    } else cart.push(item);
    saveCart(); renderCart(true); toast(msg);
  }
  document.addEventListener('click', e => {
    const rm = e.target.closest('[data-rm]');
    if (!rm) return;
    cart.splice(+rm.dataset.rm, 1); saveCart(); renderCart(true);
  });

  /* Fly-to-cart */
  function flyToCart(fromEl, src) {
    if (!hasGsap || RM || !fromEl) return;
    const target = [...$$('[data-cart-open]')].find(el => el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden');
    if (!target) return;
    const a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
    const f = document.createElement('img');
    f.src = src; f.alt = '';
    Object.assign(f.style, { position: 'fixed', zIndex: 95, left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.width + 'px', pointerEvents: 'none' });
    document.body.appendChild(f);
    hdr && hdr.classList.remove('is-hidden');
    gsap.to(f, {
      x: b.left + b.width / 2 - a.left - a.width / 2, y: b.top + b.height / 2 - a.top - a.width / 2,
      scale: 40 / a.width, rotation: 360, duration: .9, ease: 'power3.in',
      onComplete: () => f.remove()
    });
  }

  /* Drawer */
  const drawer = $('[data-drawer]');
  let lastFocus = null;
  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    lenis && lenis.stop();
    setTimeout(() => $('.drawer__close', drawer).focus(), 50);
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    lenis && lenis.start();
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', openDrawer));
  $$('[data-cart-close]').forEach(b => b.addEventListener('click', e => { if (b.tagName !== 'A') e.preventDefault(); closeDrawer(); }));
  addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  renderCart(false);

  /* ---------------- Cursor + crumbs ---------------- */
  // La galleta ES el cursor: sustituye a la flecha del sistema y sigue al ratón sin retraso
  const cursor = $('.cursor');
  if (cursor && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.documentElement.classList.add('cookie-cursor');
    let raf = 0, cx = 0, cy = 0;
    const paint = () => { raf = 0; cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; };
    addEventListener('pointermove', e => {
      cx = e.clientX; cy = e.clientY;
      cursor.classList.add('is-on');
      if (!raf) raf = requestAnimationFrame(paint);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
    document.addEventListener('pointerover', e => cursor.classList.toggle('is-hover', !!e.target.closest('a, button, label, select, .slot, .leaflet-marker-icon, [role="button"]')));
    addEventListener('pointerdown', e => { cursor.classList.add('is-down'); crumbBurst(e.clientX, e.clientY, 7); });
    addEventListener('pointerup', () => cursor.classList.remove('is-down'));
  }
  function crumbBurst(x, y, n) {
    if (!hasGsap || RM) return;
    for (let i = 0; i < n; i++) {
      const c = document.createElement('span');
      const s = rand(4, 10);
      c.className = 'crumb-fx';
      Object.assign(c.style, {
        left: x + 'px', top: y + 'px', width: s + 'px', height: s + 'px',
        background: `url(${img('milk-chip')}) ${rand(20, 80)}% ${rand(20, 80)}% / 900%`
      });
      document.body.appendChild(c);
      gsap.to(c, {
        x: rand(-60, 60), y: rand(20, 90), rotation: rand(-200, 200), opacity: 0,
        duration: rand(.6, 1), ease: 'power2.out', onComplete: () => c.remove()
      });
    }
  }

  /* ---------------- Magnetic buttons ---------------- */
  if (!TOUCH && !RM && hasGsap) {
    $$('.magnetic').forEach(el => {
      const xT = gsap.quickTo(el, 'x', { duration: .5, ease: 'power3' });
      const yT = gsap.quickTo(el, 'y', { duration: .5, ease: 'power3' });
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        xT((e.clientX - r.left - r.width / 2) * .28); yT((e.clientY - r.top - r.height / 2) * .35);
      });
      el.addEventListener('pointerleave', () => { xT(0); yT(0); });
    });
  }

  /* ---------------- Consent ---------------- */
  const consent = $('[data-consent]');
  if (consent && !localStorage.getItem('lab-consent')) {
    // No tapa el hero: aparece al empezar a bajar o a los 10 s
    let shown = false;
    const show = () => {
      if (shown) return; shown = true;
      consent.hidden = false;
      hasGsap && !RM && gsap.from(consent, { y: 40, opacity: 0, duration: .6, ease: 'power3.out' });
    };
    setTimeout(show, 10000);
    addEventListener('scroll', () => { if (scrollY > innerHeight * 1.6) show(); }, { passive: true });
    $$('[data-consent-choice]', consent).forEach(b => b.addEventListener('click', () => {
      localStorage.setItem('lab-consent', b.dataset.consentChoice);
      consent.hidden = true;
    }));
  }

  /* ---------------- Preloader ---------------- */
  function preload(done) {
    const pre = $('.preloader');
    const finish = () => { pre && pre.remove(); document.body.classList.remove('is-loading'); done(); };
    if (!pre || RM || !hasGsap || sessionStorage.getItem('lab-visited')) { finish(); return; }
    sessionStorage.setItem('lab-visited', '1');
    const t = { v: 0 }, out = $('[data-temp]', pre);
    gsap.timeline({ onComplete: finish })
      .to(t, { v: 180, duration: 1.4, ease: 'power2.inOut', onUpdate: () => out.textContent = Math.round(t.v) })
      .to('.preloader__cookie', { filter: 'brightness(1) saturate(1)', duration: 1.2 }, 0)
      .to(pre, { yPercent: -100, duration: .8, ease: 'power4.inOut' }, '+=.15');
  }

  /* =========================================================
     HOME
     ========================================================= */
  function initHome() {
    /* Hero crumbs */
    const crumbsWrap = $('[data-crumbs]');
    const crumbs = [];
    if (crumbsWrap) {
      for (let i = 0; i < 34; i++) {
        const c = document.createElement('span');
        const s = rand(6, 26);
        c.className = 'crumb';
        Object.assign(c.style, {
          width: s + 'px', height: s * rand(.7, 1.1) + 'px',
          marginLeft: rand(-4, 4) + '%', marginTop: rand(-44, 44) + '%',
          backgroundImage: `url(${img('original-chip-pecan')})`,
          backgroundPosition: `${rand(25, 75)}% ${rand(25, 75)}%`
        });
        crumbsWrap.appendChild(c); crumbs.push(c);
      }
    }

    /* Marquee */
    const mq = $('[data-marquee]');
    let mqTween;
    if (mq) {
      const html = D.cookies.map(c => `<span class="marquee__item">${c.short}<img src="${img(c.id)}" alt="" loading="lazy"></span>`).join('');
      mq.innerHTML = html + html;
      if (hasGsap && !RM) mqTween = gsap.to(mq, { xPercent: -50, duration: 46, ease: 'none', repeat: -1 });
    }

    /* Carta */
    const track = $('[data-menu-track]');
    if (track) {
      track.innerHTML = D.cookies.map(c => `
        <article class="card">
          <div class="card__top"><p class="label">${t('menu.formula', { n: c.n })}</p></div>
          <div class="card__img"><img src="${img(c.id)}" alt="${t('menu.alt', { name: c.name })}" loading="lazy"></div>
          <h3>${c.name}</h3>
          <p class="card__tags">${c.tags.join(' · ')}</p>
          <div class="card__row"><span class="price">${euro(D.cookiePrice)}</span>
            <button type="button" class="btn-add" data-add="${c.id}" aria-label="${t('menu.addAria', { name: c.name })}">${t('menu.add')}</button></div>
        </article>`).join('');
      track.addEventListener('click', e => {
        const b = e.target.closest('[data-add]');
        if (!b) return;
        const id = b.dataset.add;
        flyToCart(b.closest('.card').querySelector('.card__img img'), img(id));
        addToCart({ type: 'cookie', id }, t('toast.cookie', { name: byId[id].short }));
        b.classList.add('is-added'); b.textContent = t('menu.added');
        setTimeout(() => { b.classList.remove('is-added'); b.textContent = t('menu.add'); }, 1500);
      });
    }

    initBuilder();
    initXmas();
    initStores();


    if (!hasGsap) return;

    if (RM) return; // estado estático completo con reduced motion

    const mm = gsap.matchMedia();

    /* Hero: scroll -> la cookie se parte */
    const heroTl = gsap.timeline({
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=140%', pin: true, scrub: .7 }
    });
    heroTl
      .to('.hero__label', { opacity: 0, y: -12, duration: .05 }, 0) // se va al primer gesto: no debe quedar bajo la cabecera
      .to('.hero__foot, .hero__scroll', { opacity: 0, y: -20, duration: .25 }, 0)
      .to('.hero__line--a', { yPercent: -60, opacity: 0, duration: .6 }, 0)
      .to('.hero__line--b', { yPercent: 60, opacity: 0, duration: .6 }, 0)
      .to('.half--l', { xPercent: -80, yPercent: 6, rotation: -22, duration: 1, ease: 'power2.inOut' }, .08)
      .to('.half--r', { xPercent: 80, yPercent: -5, rotation: 16, duration: 1, ease: 'power2.inOut' }, .08)
      .fromTo('.hero__reveal', { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .5, ease: 'power2.out' }, .55);
    crumbs.forEach(c => {
      heroTl.to(c, { opacity: 1, duration: .05 }, .1)
        .to(c, { x: rand(-.42, .42) * innerWidth, y: rand(-.15, .5) * innerHeight, rotation: rand(-360, 360), duration: rand(.7, 1), ease: 'power2.out' }, .1);
    });

    /* Hero: ratón inclina la cookie */
    if (!TOUCH) {
      const cookie = $('.hero__cookie');
      const rx = gsap.quickTo(cookie, 'rotation', { duration: .8, ease: 'power3' });
      const mx = gsap.quickTo(cookie, 'x', { duration: .8, ease: 'power3' });
      const my = gsap.quickTo(cookie, 'y', { duration: .8, ease: 'power3' });
      $('.hero').addEventListener('pointermove', e => {
        const dx = e.clientX / innerWidth - .5, dy = e.clientY / innerHeight - .5;
        rx(dx * 24); mx(dx * 40); my(dy * 30);
      });
    }

    /* Marquee reacciona a la velocidad del scroll */
    if (mqTween) {
      ScrollTrigger.create({
        trigger: '.marquee', start: 'top bottom', end: 'bottom top',
        onUpdate: self => {
          const v = self.getVelocity();
          gsap.to(mqTween, { timeScale: (v < 0 ? -1 : 1) * (1 + Math.min(Math.abs(v) / 250, 6)), duration: .2, overwrite: true });
          gsap.to(mqTween, { timeScale: v < 0 ? -1 : 1, duration: 1.2, delay: .25 });
        }
      });
    }

    /* Receta: el horno sube de 20 a 180 °C y la cookie se hornea */
    const ovenTemp = $('[data-oven-temp]'), ovenProg = $('[data-oven-progress]'), ovenCookie = $('[data-oven-cookie]'), oven = $('.oven');
    ScrollTrigger.create({
      trigger: '.recipe__steps', start: 'top 60%', end: 'bottom 80%', scrub: true,
      onUpdate: self => {
        const p = self.progress;
        ovenTemp.textContent = Math.round(20 + p * 160);
        ovenProg.style.strokeDashoffset = 578 * (1 - p);
        ovenCookie.style.filter = `brightness(${1.45 - .45 * p}) saturate(${.35 + .65 * p}) blur(${(1 - p) * .4}px)`;
        ovenCookie.style.transform = `scale(${.78 + .22 * p}) rotate(${p * 90}deg)`;
        oven.style.setProperty('--heat', p);
      }
    });
    $$('.step, .recipe__head').forEach(s => gsap.from(s.children, {
      y: 50, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out',
      scrollTrigger: { trigger: s, start: 'top 78%' }
    }));

    /* Carta: scroll horizontal en escritorio */
    mm.add('(min-width: 861px)', () => {
      const dist = () => track.scrollWidth - innerWidth;
      const st = { trigger: '.menu', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true };
      gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: st });
      gsap.to('.card__img', { rotation: 200, ease: 'none', scrollTrigger: { ...st, pin: false } });
    });
    gsap.from('.menu__head > *', { y: 50, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.menu', start: 'top 70%' } });

    /* Titulares de sección */
    $$('.builder__head, .bakery__head, .stores__head, .ft__copy, .xmas__copy, .insta__head').forEach(h => gsap.from(h.children, {
      y: 60, opacity: 0, stagger: .08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 80%' }
    }));

    /* Navidad */
    gsap.fromTo('.xmas__box', { y: 80, rotation: -5 }, { y: -60, rotation: 3, ease: 'none', scrollTrigger: { trigger: '.xmas', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* Stack bakery */
    const cards = $$('.stack__card');
    cards.forEach((c, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(c, { scale: .94, filter: 'brightness(.72)', ease: 'none', scrollTrigger: { trigger: next, start: 'top 55%', end: 'top 15%', scrub: true } });
    });

    gsap.from('.store', { x: -30, opacity: 0, stagger: .05, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: '.stores__list', start: 'top 80%' } });

    /* Franquicias teaser + insta */
    gsap.fromTo('.ft__photo img', { rotation: -8, y: 60 }, { rotation: 2, y: -40, ease: 'none', scrollTrigger: { trigger: '.franchise-teaser', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.facts li', { y: 40, opacity: 0, stagger: .1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.facts', start: 'top 85%' } });
    gsap.fromTo('.insta__row', { x: 60 }, { x: -60, ease: 'none', scrollTrigger: { trigger: '.insta', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* Footer: las O ruedan al entrar */

    /* Barra móvil */
    const mbar = $('.mbar');
    ScrollTrigger.create({ trigger: '.marquee', start: 'top bottom', onEnter: () => mbar.classList.add('is-on'), onLeaveBack: () => mbar.classList.remove('is-on') });
  }

  function heroIntro() {
    if (!hasGsap || RM || PAGE !== 'home') return;
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .from('.hero__line > span', { yPercent: 110, duration: 1.1, stagger: .1 })
      .from('.hero__cookie', { y: -innerHeight * .7, rotation: -200, scale: .6, duration: 1.3, ease: 'bounce.out' }, .1)
      .from('.hero__label, .hero__foot > *, .hero__scroll', { y: 24, opacity: 0, duration: .8, stagger: .08 }, .6)
      .add(() => { const r = $('.hero__cookie').getBoundingClientRect(); crumbBurst(r.left + r.width / 2, r.bottom - 30, 12); }, 1.05);
  }

  /* ---------------- Arma tu caja ---------------- */
  function initBuilder() {
    const box = $('[data-box]');
    if (!box) return;
    const grid = $('[data-box-grid]'), countEl = $('[data-box-count]'), addBtn = $('[data-box-add]');
    const flavors = $('[data-flavors]'), giftEl = $('[data-gift]');
    let size = 6, slots = [];

    flavors.innerHTML = D.cookies.map(c => `<button type="button" class="flavor" data-flavor="${c.id}" aria-label="${t('box.flavorAria', { name: c.name })}"><img src="${img(c.id)}" alt="" loading="lazy"><span>${c.short}</span></button>`).join('');

    function render() {
      box.dataset.size = size;
      grid.innerHTML = '';
      for (let i = 0; i < size; i++) {
        const s = document.createElement('button');
        s.type = 'button'; s.className = 'slot'; s.dataset.i = i;
        if (slots[i]) {
          s.classList.add('is-full');
          s.setAttribute('aria-label', t('box.slotFull', { name: byId[slots[i]].name }));
          s.innerHTML = `<img src="${img(slots[i])}" alt="">`;
        } else { s.setAttribute('aria-label', t('box.slotEmpty')); s.tabIndex = -1; }
        grid.appendChild(s);
      }
      update();
    }
    function update() {
      const left = size - slots.length;
      countEl.textContent = t('box.count', { n: slots.length, size });
      $$('.flavor', flavors).forEach(b => b.disabled = left === 0);
      if (left > 0) { addBtn.disabled = true; addBtn.textContent = t(left > 1 ? 'box.left.other' : 'box.left.one', { n: left }); }
      else { addBtn.disabled = false; addBtn.textContent = t('box.add', { price: euro(D.boxes[size]) }); }
      $$('[data-sizes] button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.size === size)));
    }
    function drop(i) {
      const el = grid.children[i]; if (!el) return;
      const im = el.querySelector('img');
      el.classList.add('is-full'); el.tabIndex = 0;
      el.setAttribute('aria-label', t('box.slotFull', { name: byId[slots[i]].name }));
      if (!hasGsap || RM) return;
      gsap.fromTo(im, { y: -220, rotation: rand(-180, 180), scale: 1.25, opacity: 0 },
        { y: 0, rotation: rand(-20, 20), scale: 1, opacity: 1, duration: .75, ease: 'bounce.out' });
    }
    function add(id) {
      if (slots.length >= size) return;
      slots.push(id);
      const i = slots.length - 1, el = grid.children[i];
      el.innerHTML = `<img src="${img(id)}" alt="">`;
      drop(i); update();
      if (slots.length === size && hasGsap && !RM) {
        gsap.fromTo(box, { rotation: -1.5 }, { rotation: 0, duration: .6, ease: 'elastic.out(1, .3)' });
        gsap.fromTo(addBtn, { scale: .94 }, { scale: 1, duration: .6, ease: 'elastic.out(1, .4)' });
      }
    }
    flavors.addEventListener('click', e => { const b = e.target.closest('[data-flavor]'); if (b) add(b.dataset.flavor); });
    grid.addEventListener('click', e => {
      const s = e.target.closest('.slot.is-full'); if (!s) return;
      slots.splice(+s.dataset.i, 1); render();
    });
    $$('[data-sizes] button').forEach(b => b.addEventListener('click', () => {
      size = +b.dataset.size; slots = slots.slice(0, size); render();
      if (hasGsap && !RM) gsap.fromTo(box, { scale: .94 }, { scale: 1, duration: .6, ease: 'back.out(2)' });
    }));
    $('[data-box-random]').addEventListener('click', () => {
      const n = size - slots.length;
      for (let k = 0; k < n; k++) setTimeout(() => add(D.cookies[Math.floor(Math.random() * D.cookies.length)].id), k * 110);
    });
    $('[data-box-clear]').addEventListener('click', () => {
      if (!slots.length) return;
      if (hasGsap && !RM) gsap.to($$('.slot img', grid), { y: -80, opacity: 0, rotation: () => rand(-90, 90), stagger: .03, duration: .35, onComplete: () => { slots = []; render(); } });
      else { slots = []; render(); }
    });
    giftEl.addEventListener('change', () => {
      box.classList.toggle('is-gift', giftEl.checked);
      if (giftEl.checked && hasGsap && !RM) gsap.from('.box__ribbon', { scale: 1.3, duration: .6, ease: 'back.out(2)' });
    });
    addBtn.addEventListener('click', () => {
      if (slots.length !== size) return;
      flyToCart(box, img(slots[0]));
      addToCart({ type: 'box', size, cookies: [...slots], gift: giftEl.checked, price: D.boxes[size] }, t('toast.box', { n: size }));
      setTimeout(() => { slots = []; giftEl.checked = false; box.classList.remove('is-gift'); render(); }, 500);
    });
    render();
  }

  /* ---------------- Navidad ---------------- */
  function initXmas() {
    const cd = $('[data-countdown]');
    if (cd) {
      const target = new Date('2026-12-24T00:00:00+01:00').getTime();
      const out = k => $(`[data-cd="${k}"]`, cd);
      const pad = n => String(n).padStart(2, '0');
      const tick = () => {
        let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
        if (s === 0) { cd.innerHTML = `<p class="label">${t('xmas.done')}</p>`; return; }
        out('d').textContent = Math.floor(s / 86400); s %= 86400;
        out('h').textContent = pad(Math.floor(s / 3600)); s %= 3600;
        out('m').textContent = pad(Math.floor(s / 60));
        out('s').textContent = pad(s % 60);
      };
      tick(); setInterval(tick, 1000);
    }
    const xb = $('[data-add-xmas]');
    xb && xb.addEventListener('click', () => {
      flyToCart($('.xmas__box'), I.asset('assets/img/navidad-box.png'));
      addToCart({ type: 'xmas', id: D.xmas.id }, t('toast.xmas'));
    });

    /* Azúcar glas cayendo */
    const cv = $('[data-sugar]');
    if (!cv || RM) return;
    const ctx = cv.getContext('2d');
    let W, H, dpr, parts = [], running = false;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: Math.round(W / 9) }, () => ({ x: rand(0, W), y: rand(0, H), r: rand(.6, 2.4), s: rand(.2, .9), a: rand(0, 6.28), o: rand(.25, .8) }));
    };
    const loop = () => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.y += p.s; p.a += .01; p.x += Math.sin(p.a) * .3;
        if (p.y > H + 4) { p.y = -4; p.x = rand(0, W); }
        ctx.globalAlpha = p.o; ctx.fillStyle = '#FFF7E8';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(loop);
    };
    resize(); addEventListener('resize', resize);
    new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) loop(); }).observe(cv);
  }

  /* ---------------- Tiendas ---------------- */
  function madridNow() {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Madrid', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const get = t => parts.find(p => p.type === t).value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    return { day, h: (+get('hour') % 24) + (+get('minute')) / 60 };
  }
  function openStatus() {
    const { day, h } = madridNow();
    const [o, c] = D.hours[day];
    if (h >= o && h < c) return { open: true, text: t('store.openNow', { h: I.hour(c) }) };
    if (h < o) return { open: false, text: t('store.opensToday', { h: I.hour(o) }) };
    const [o2] = D.hours[(day + 1) % 7];
    return { open: false, text: t('store.opensTomorrow', { h: I.hour(o2) }) };
  }
  const directions = s => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('The Cookie Lab ' + s.addr + ', ' + s.city)}`;
  function initStores() {
    const list = $('[data-stores]');
    if (!list) return;
    const st = openStatus();
    const today = $('[data-today]');
    if (today) today.innerHTML = `<span class="dot ${st.open ? 'dot--open' : ''}"></span>${st.text}`;

    list.innerHTML = D.stores.map((s, i) => `
      <li class="store" data-store="${i}">
        <span class="store__n">${String(i + 1).padStart(2, '0')}</span>
        <button type="button" class="store__name" data-pick="${i}" aria-label="${t('store.pickAria', { name: s.name })}">${s.name}</button>
        <p class="store__addr">${s.addr}${s.city !== 'Madrid' ? ', ' + s.city : ''}</p>
        <a class="store__go" href="${directions(s)}" target="_blank" rel="noopener">${t('store.directions')}</a>
      </li>`).join('');

    initMap(list, st);
  }

  /* Mapa: Madrid real, horneado. Cada tienda es una cookie; al pulsar, el mapa vuela hasta ella */
  function initMap(list, st) {
    const canvas = $('[data-map-canvas]'), card = $('[data-map-card]'), mapWrap = $('[data-map]');
    if (!canvas || !window.L) { mapWrap && mapWrap.classList.add('map--off'); return; }

    const map = L.map(canvas, {
      zoomControl: false, attributionControl: true, scrollWheelZoom: false,
      dragging: !TOUCH, tap: false, zoomSnap: .25, minZoom: 10, maxZoom: 18
    });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);
    map.attributionControl.setPrefix(false);

    const bounds = L.latLngBounds(D.stores.map(s => [s.lat, s.lng]));
    const fitAll = (animate) => {
      const pad = canvas.clientWidth * .16;
      if (animate && !RM) map.flyToBounds(bounds, { padding: [pad, pad], duration: 1.2 });
      else map.fitBounds(bounds, { padding: [pad, pad] });
    };
    fitAll(false);

    const markers = D.stores.map((s, i) => {
      const icon = L.divIcon({
        className: 'pin', iconSize: [46, 46], iconAnchor: [23, 23],
        html: `<span class="pin__cookie" style="--d:${i * 90}ms"><img src="${img(s.cookie)}" alt=""></span><b class="pin__n">${i + 1}</b>`
      });
      const m = L.marker([s.lat, s.lng], { icon, title: s.name, alt: s.name, riseOnHover: true, keyboard: true }).addTo(map);
      m.on('click', () => select(i, true));
      m.on('mouseover', () => hover(i));
      m.on('mouseout', () => hover(-1));
      return m;
    });

    let active = -1;
    function hover(i) {
      $$('.store', list).forEach(el => el.classList.toggle('is-hover', +el.dataset.store === i));
    }
    function renderCard(i) {
      if (i < 0) {
        card.innerHTML = `<div class="mc__intro"><p class="label">${t('map.intro')}</p>
          <p class="mc__hint">${t('map.hint')}</p></div>`;
        return;
      }
      const s = D.stores[i];
      card.innerHTML = `
        <img class="mc__img" src="${img(s.cookie)}" alt="">
        <div class="mc__body">
          <p class="label">${t('map.store', { n: String(i + 1).padStart(2, '0'), area: s.area })}</p>
          <h3 class="mc__name">${s.name}</h3>
          <p class="mc__addr">${s.addr}, ${s.city}</p>
          <p class="mc__status"><span class="dot ${st.open ? 'dot--open' : ''}"></span>${st.text}</p>
        </div>
        <div class="mc__actions">
          <a class="btn btn--dark" href="${directions(s)}" target="_blank" rel="noopener">${t('store.directions')}</a>
          <button type="button" class="link-btn" data-map-all>${t('map.all')}</button>
        </div>`;
      if (hasGsap && !RM) {
        gsap.from(card.children, { y: 18, opacity: 0, stagger: .06, duration: .5, ease: 'power3.out' });
        gsap.from('.mc__img', { rotation: -120, scale: .6, duration: .8, ease: 'back.out(2)' });
      }
    }
    function select(i, fromMap) {
      active = i;
      markers.forEach((m, k) => {
        const el = m.getElement();
        el && el.classList.toggle('is-active', k === i);
        m.setZIndexOffset(k === i ? 1000 : 0);
      });
      $$('.store', list).forEach(el => el.classList.toggle('is-active', +el.dataset.store === i));
      renderCard(i);
      if (i < 0) { fitAll(true); return; }
      const s = D.stores[i];
      if (RM) map.setView([s.lat, s.lng], 15); else map.flyTo([s.lat, s.lng], 15, { duration: 1.5 });
      // En móvil el mapa queda por encima de la lista: subimos a verlo
      if (!fromMap && innerWidth <= 860) scrollToEl(mapWrap, -(mapWrap.getBoundingClientRect().top - canvas.getBoundingClientRect().top) - 120);
    }

    list.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      const row = e.target.closest('.store');
      if (row) select(+row.dataset.store, false);
    });
    list.addEventListener('pointerover', e => { const r = e.target.closest('.store'); if (r) markers.forEach((m, k) => { const el = m.getElement(); el && el.classList.toggle('is-hover', k === +r.dataset.store); }); });
    list.addEventListener('pointerleave', () => markers.forEach(m => { const el = m.getElement(); el && el.classList.remove('is-hover'); }));
    card.addEventListener('click', e => { if (e.target.closest('[data-map-all]')) select(-1); });
    $$('[data-map-zoom]').forEach(b => b.addEventListener('click', () => map.setZoom(map.getZoom() + +b.dataset.mapZoom)));

    renderCard(-1);
    // Las cookies caen sobre el mapa cuando entra en pantalla
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return;
      mapWrap.classList.add('is-in'); map.invalidateSize(); fitAll(false); obs.disconnect();
    }, { threshold: .3 }).observe(mapWrap);
    addEventListener('resize', () => { map.invalidateSize(); if (active < 0) fitAll(false); });
  }

  /* =========================================================
     FRANQUICIAS
     ========================================================= */
  function initFranchise() {
    const form = $('[data-fr-form]');
    if (form) {
      const err = $('[data-fr-error]');
      form.addEventListener('submit', e => {
        e.preventDefault();
        const data = new FormData(form);
        const missing = ['nombre', 'email', 'telefono', 'ciudad'].filter(k => !String(data.get(k) || '').trim());
        if (missing.length) { err.textContent = t('fr.missing'); form.querySelector(`[name="${missing[0]}"]`).focus(); return; }
        if (!/^\S+@\S+\.\S+$/.test(data.get('email'))) { err.textContent = t('fr.email'); form.email.focus(); return; }
        if (!data.get('privacidad')) { err.textContent = t('fr.privacy'); return; }
        err.textContent = '';
        const name = String(data.get('nombre')).trim().split(' ')[0];
        form.innerHTML = `<div class="form__ok"><img src="${img('original-chip-pecan')}" alt=""><h3 class="h3">${t('fr.okTitle', { name })}</h3><p>${t('fr.okText')}</p></div>`;
        if (hasGsap && !RM) gsap.from('.form__ok', { scale: .9, opacity: 0, duration: .6, ease: 'back.out(2)' });
      });
    }
    if (!hasGsap || RM) return;
    gsap.fromTo('.fr-hero__bg', { yPercent: 0 }, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.fr-hero', start: 'top top', end: 'bottom top', scrub: true } });
    $$('.fr-concept__photos img').forEach((im, i) => gsap.fromTo(im, { y: 80 * (i ? 1 : -.4) }, { y: -80 * (i ? 1 : -.4), ease: 'none', scrollTrigger: { trigger: '.fr-concept', start: 'top bottom', end: 'bottom top', scrub: true } }));
    $$('.fr-concept__copy, .fr-why header, .fr-numbers header, .fr-steps header, .fr-form__aside').forEach(h => gsap.from(h.children, { y: 50, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 80%' } }));
    gsap.from('.why', { y: 80, opacity: 0, rotation: () => rand(-4, 4), stagger: .1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.fr-why__grid', start: 'top 80%' } });
    gsap.from('.num', { y: 50, opacity: 0, stagger: .1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.fr-numbers__grid', start: 'top 82%' } });
    const steps = $('.fr-steps__list');
    if (steps) {
      gsap.to(steps, { '--line': 1, ease: 'none', scrollTrigger: { trigger: steps, start: 'top 75%', end: 'bottom 55%', scrub: true } });
      gsap.from('.fr-steps__list li', { y: 40, opacity: 0, stagger: .15, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: steps, start: 'top 78%' } });
    }
    gsap.from('.why img', { rotation: -180, duration: 1.4, ease: 'power3.out', stagger: .1, scrollTrigger: { trigger: '.fr-why__grid', start: 'top 80%' } });
  }
  function franchiseIntro() {
    if (!hasGsap || RM || PAGE !== 'franquicias') return;
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .from('.fr-hero__title .w > span', { yPercent: 110, duration: 1.1, stagger: .06 })
      .from('.fr-hero__copy .label, .fr-hero__lead, .fr-hero__copy .btn', { y: 24, opacity: 0, stagger: .08, duration: .8 }, .4)
      .from('.fr-hero__bg img', { scale: 1.2, duration: 2, ease: 'power2.out' }, 0);
  }

  /* ---------------- Footer: las O del logo ruedan y se muerden ---------------- */
  function initFooter() {
    const os = $$('.ftr__o');
    os.forEach(o => o.addEventListener('click', e => {
      o.classList.toggle('is-bitten');
      crumbBurst(e.clientX, e.clientY, 10);
    }));
    if (!hasGsap || RM) return;
    gsap.fromTo(os, { rotation: -360, x: -260, opacity: 0 }, {
      rotation: 0, x: 0, opacity: 1, stagger: .12, duration: 1.6, ease: 'power3.out',
      scrollTrigger: { trigger: '.ftr', start: 'top 85%', toggleActions: 'play none none reverse' }
    });
    if (!TOUCH) os.forEach(o => {
      o.addEventListener('pointerenter', () => gsap.to(o, { rotation: '+=45', duration: .6, ease: 'back.out(2)' }));
    });
  }

  /* ---------------- Boot ---------------- */
  initFooter();
  if (PAGE === 'home') initHome();
  if (PAGE === 'franquicias') initFranchise();
  // Con la demo bloqueada, la intro espera a que se introduzca la contraseña
  // Módulos de página (about.js, press.js): usan window.LAB_LENIS y esperan a 'lab:ready'
  window.LAB_LENIS = lenis;
  const ready = () => { window.LAB_READY = true; dispatchEvent(new Event('lab:ready')); };
  const start = () => { lenis && lenis.start(); preload(() => { heroIntro(); franchiseIntro(); ready(); }); window.ScrollTrigger && ScrollTrigger.refresh(); };
  if (window.LAB_LOCKED) { lenis && lenis.stop(); addEventListener('lab:unlock', start, { once: true }); }
  else start();
  if (hasGsap) {
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => ScrollTrigger.refresh());
    addEventListener('load', () => ScrollTrigger.refresh());
  }
})();
