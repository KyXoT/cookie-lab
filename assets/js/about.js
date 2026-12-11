/* Bloque A · Quiénes somos (nosotros.html) */
(() => {
  'use strict';

  const root = document.querySelector('[data-about]');
  if (!root) return;
  root.classList.add('about--js');

  const $ = (s, r = root) => r.querySelector(s);
  const $$ = (s, r = root) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOVER = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);

  /* ---------------- 1 · Tarjetas de ingredientes (sin GSAP) ---------------- */
  const setFlip = (card, on) => {
    card.classList.toggle('is-flipped', on);
    card.setAttribute('aria-pressed', on ? 'true' : 'false');
  };
  const tilt = HOVER && hasGsap && !RM;

  $$('.ing__card').forEach(card => {
    let lastType = '';
    const toggle = () => setFlip(card, !card.classList.contains('is-flipped'));

    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
    card.addEventListener('pointerdown', e => { lastType = e.pointerType; });
    card.addEventListener('click', () => {
      if (HOVER && lastType === 'mouse') return; // el hover ya voltea
      toggle();
    });

    if (HOVER) {
      card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setFlip(card, true); });
      card.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') setFlip(card, false); });
    }

    if (tilt) {
      gsap.set(card, { transformPerspective: 900 });
      const rY = gsap.quickTo(card, 'rotationY', { duration: .6, ease: 'power3' });
      const rX = gsap.quickTo(card, 'rotationX', { duration: .6, ease: 'power3' });
      card.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - .5;
        const dy = (e.clientY - r.top) / r.height - .5;
        rY(dx * 14);
        rX(-dy * 14);
        card.style.setProperty('--shine', ((dx + .5) * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', () => { rY(0); rX(0); });
    }
  });

  /* Todo lo demás necesita GSAP y movimiento permitido */
  if (!hasGsap || RM) return;

  const onReady = fn => (window.LAB_READY ? fn() : addEventListener('lab:ready', fn, { once: true }));
  const mm = gsap.matchMedia();

  /* ---------------- 2 · Hero ---------------- */
  const hero = $('.about__hero');
  if (hero) {
    const heroTitle = $$('.about__title .w > span');
    const heroTexts = $$('.about__hero-copy .label, .about__lead');
    const floats = $$('.about__float');
    const badge = $('.about__badge');
    const scrollHint = $('.about__scroll');
    const heroCopy = $('.about__hero-copy');

    onReady(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      if (heroTitle.length) tl.from(heroTitle, { yPercent: 110, duration: 1.1, stagger: .07 });
      if (heroTexts.length) tl.from(heroTexts, { y: 24, opacity: 0, stagger: .08, duration: .8 }, .35);
      if (floats.length) tl.from(floats, { scale: .3, opacity: 0, xPercent: 40, duration: 1.6, stagger: .12, ease: 'back.out(1.4)' }, .1);
      if (badge) tl.from(badge, { scale: 0, rotation: -90, duration: 1, ease: 'back.out(1.6)' }, .5);
      if (scrollHint) tl.from(scrollHint, { opacity: 0, duration: .6 }, .9);
    });

    floats.forEach(el => {
      gsap.fromTo(el, { y: 0, rotation: 0 }, {
        y: () => parseFloat(el.dataset.speed) * innerHeight,
        rotation: parseFloat(el.dataset.spin),
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true }
      });
    });

    if (heroCopy) {
      gsap.to(heroCopy, {
        yPercent: -10, opacity: .25, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
      });
    }

    if (HOVER && floats.length) {
      const factors = [30, -45, 60];
      const xs = floats.map(el => gsap.quickTo(el, 'x', { duration: .9, ease: 'power3' }));
      hero.addEventListener('pointermove', e => {
        const dx = e.clientX / innerWidth - .5;
        xs.forEach((qx, i) => qx(factors[i % factors.length] * dx));
      });
    }
  }

  /* ---------------- 3 · Historia ---------------- */
  const story = $('.about__story');
  if (story) {
    const head = $('.about__story-head');
    if (head) {
      gsap.from(head.children, {
        y: 50, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out',
        scrollTrigger: { trigger: head, start: 'top 80%' }
      });
    }

    const chapsWrap = $('.about__chaps');
    const lineSpan = $('.about__line span');
    mm.add({ desk: '(min-width: 861px)', mob: '(max-width: 860px)' }, ctx => {
      const { desk } = ctx.conditions;
      if (desk && lineSpan && chapsWrap) {
        gsap.fromTo(lineSpan, { scaleY: 0, transformOrigin: '50% 0%' }, {
          scaleY: 1, transformOrigin: '50% 0%', ease: 'none',
          scrollTrigger: { trigger: chapsWrap, start: 'top 60%', end: 'bottom 60%', scrub: true }
        });
      }
      if (desk) {
        $$('.chap').forEach(chap => {
          const num = $('.chap__num', chap);
          if (!num) return;
          gsap.fromTo(num, { y: 70 }, {
            y: -70, ease: 'none',
            scrollTrigger: { trigger: chap, start: 'top bottom', end: 'bottom top', scrub: true }
          });
        });
      }
    });

    $$('.chap').forEach(chap => {
      ScrollTrigger.create({
        trigger: chap, start: 'top 60%', end: 'bottom 60%',
        toggleClass: { targets: chap, className: 'is-active' }
      });

      const photo = $('.chap__photo', chap);
      const photoImg = photo && $('img', photo);
      if (photo) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: chap, start: 'top 75%' } });
        tl.fromTo(photo,
          { clipPath: 'inset(100% 0% 0% 0% round 26px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 26px)', duration: 1.3, ease: 'power4.inOut' });
        if (photoImg) tl.from(photoImg, { scale: 1.3, duration: 1.6, ease: 'power3.out' }, 0);
      }
      if (photoImg) {
        gsap.fromTo(photoImg, { yPercent: -6 }, {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: chap, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      }

      const cookie = $('.chap__cookie', chap);
      if (cookie) {
        gsap.fromTo(cookie, { y: 120, rotation: -90 }, {
          y: -60, rotation: 140, ease: 'none',
          scrollTrigger: { trigger: chap, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      }

      const copy = $('.chap__copy', chap);
      if (copy) {
        const items = [...copy.children].filter(c => !c.classList.contains('chap__founder'));
        gsap.from(items, {
          y: 40, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out',
          scrollTrigger: { trigger: copy, start: 'top 80%' }
        });

        const strongs = $$('strong', copy);
        if (strongs.length) {
          gsap.fromTo(strongs, { backgroundSize: '0% 100%' }, {
            backgroundSize: '100% 100%', duration: .9, stagger: .25, ease: 'power2.inOut',
            scrollTrigger: { trigger: copy, start: 'top 65%' }
          });
        }
      }

      const statB = $('.chap__stat b', chap);
      if (statB) {
        gsap.from(statB, {
          scale: .5, opacity: 0, transformOrigin: '0% 100%', duration: 1, ease: 'back.out(2)',
          scrollTrigger: { trigger: statB, start: 'top 85%' }
        });
      }

      const founder = $('.chap__founder', chap);
      if (founder) {
        gsap.from(founder, {
          y: 60, rotation: 3, opacity: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: founder, start: 'top 88%' }
        });
      }
    });
  }

  /* ---------------- 4 · Ingredientes ---------------- */
  const ing = $('.about__ing');
  if (ing) {
    const ingHead = $('.about__ing-head');
    if (ingHead) {
      gsap.from(ingHead.children, {
        y: 50, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out',
        scrollTrigger: { trigger: ingHead, start: 'top 80%' }
      });
    }

    /* Reparto de cartas: cada fila entra cuando llega a pantalla (ScrollTrigger.batch).
       El disparador es el <li> (sin transformar); se mueve la carta y se funde el <li>. */
    const grid = $('.ing__grid');
    if (grid) {
      const lis = $$('.ing', grid);
      const rots = [-14, 8, -6, 12, -10, 7, -9, 11, -5];
      const parts = li => ({ card: $('.ing__card', li), inner: $('.ing__inner', li), stamp: $('.ing__stamp', li) });

      lis.forEach((li, i) => {
        const { card, inner } = parts(li);
        if (!card || !inner) return;
        inner.style.transition = 'none';
        gsap.set(li, { opacity: 0 });
        gsap.set(card, { y: 220, rotation: rots[i % rots.length] });
        gsap.set(inner, { rotationY: -180 });
      });

      const deal = batch => {
        const fresh = batch.filter(li => !li.dataset.dealt);
        if (!fresh.length) return;
        fresh.forEach(li => { li.dataset.dealt = '1'; });
        const cards = [], inners = [], stamps = [];
        fresh.forEach(li => {
          const p = parts(li);
          if (p.card) cards.push(p.card);
          if (p.inner) inners.push(p.inner);
          if (p.stamp) stamps.push(p.stamp);
        });
        const tl = gsap.timeline();
        tl.to(fresh, { opacity: 1, duration: .5, ease: 'power1.out', stagger: .09 }, 0)
          .to(cards, { y: 0, rotation: 0, duration: 1.1, ease: 'power4.out', stagger: .09 }, 0)
          .to(inners, {
            rotationY: 0, duration: 1.2, ease: 'back.out(1.2)', stagger: .09, clearProps: 'transform',
            onComplete: () => inners.forEach(inner => { inner.style.transition = ''; })
          }, .25);
        if (stamps.length) {
          tl.from(stamps, { scale: .4, rotation: -60, opacity: 0, duration: 1, ease: 'back.out(1.8)', stagger: .09 }, .45);
        }
      };

      /* onEnterBack/onLeave cubren cargas a media página (p. ej. con #prensa); deal() solo reparte una vez */
      ScrollTrigger.batch(lis, { start: 'top 88%', onEnter: deal, onEnterBack: deal, onLeave: deal });
    }
  }

  /* ---------------- 5 · Cierre ---------------- */
  const close = $('.about__close');
  if (close) {
    const seal = $('.about__seal', close);
    if (seal) {
      gsap.from(seal, {
        scale: 0, rotation: -180, duration: 1.2, ease: 'back.out(1.6)',
        scrollTrigger: { trigger: close, start: 'top 70%' }
      });
    }

    const closeTitle = $('.about__close-title', close);
    const closeWords = $$('.w > span', close);
    if (closeTitle && closeWords.length) {
      gsap.from(closeWords, {
        yPercent: 110, duration: 1.1, stagger: .06, ease: 'power4.out',
        scrollTrigger: { trigger: closeTitle, start: 'top 85%' }
      });
    }

    const closeLead = $('.about__close-lead', close);
    const closeItems = [$(':scope > .label', close), closeLead, $('.about__ctas', close)].filter(Boolean);
    if (closeLead && closeItems.length) {
      gsap.from(closeItems, {
        y: 30, opacity: 0, stagger: .1, duration: .8, ease: 'power3.out',
        scrollTrigger: { trigger: closeLead, start: 'top 90%' }
      });
    }
  }
})();
