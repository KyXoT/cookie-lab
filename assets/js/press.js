/* =========================================================
   Bloque B · Prensa (nosotros.html)
   Recortes tipo cupón alrededor del documental + visor.
   ========================================================= */
(() => {
  const section = document.querySelector('[data-press]');
  if (!section) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOVER = matchMedia('(hover: hover) and (pointer: fine)').matches;
  // Azar estable: el collage sale igual en cada visita
  const seeded = i => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  const I = window.LAB_I18N; const t = I.t;

  /* ---------------- Datos: 34 recortes (thumb = collage, src = visor) ---------------- */
  const CLIPS = [
    {"src":"assets/img/press/elle.jpg","thumb":"assets/img/press/sm/elle.jpg","outlet":"Elle","kind":"web","w":1000,"h":767,"tw":520,"th":398,"headline":"The Cookie Lab","alt":{"es":"Recorte web de Elle con una foto luminosa del local de The Cookie Lab y un texto breve","en":"Elle web clipping with a bright photo of The Cookie Lab shop and a short blurb"}},
    {"src":"assets/img/press/cosmopolitan.jpg","thumb":"assets/img/press/sm/cosmopolitan.jpg","outlet":"Cosmopolitan","kind":"web","w":1000,"h":812,"tw":520,"th":422,"headline":"¿Adicta al chocolate? ¡Apunta estas direcciones!","alt":{"es":"Artículo web de Cosmopolitan con una foto de cookies de chocolate sobre pizarra con adornos navideños","en":"Cosmopolitan web article with a photo of chocolate cookies on a slate board with Christmas decorations"}},
    {"src":"assets/img/press/esquire-1.jpg","thumb":"assets/img/press/sm/esquire-1.jpg","outlet":"Esquire","kind":"web","w":917,"h":754,"tw":520,"th":428,"headline":"The Cookie Lab, Madrid","alt":{"es":"Recorte web de Esquire con una tarta de zanahoria sobre una bandeja de cristal y el neón American Bakery","en":"Esquire web clipping with a carrot cake on a glass tray and the American Bakery neon sign"}},
    {"src":"assets/img/press/telva.jpg","thumb":"assets/img/press/sm/telva.jpg","outlet":"Telva","kind":"web","w":1000,"h":865,"tw":520,"th":450,"headline":"Las mejores meriendas de Navidad dentro y fuera de casa","alt":{"es":"Artículo web de Telva sobre meriendas de Navidad con una foto del local de The Cookie Lab","en":"Telva web article on Christmas afternoon treats with a photo of The Cookie Lab shop"}},
    {"src":"assets/img/press/vogue.jpg","thumb":"assets/img/press/sm/vogue.jpg","outlet":"Vogue","kind":"web","w":1000,"h":1776,"tw":520,"th":832,"headline":"The Cookie Lab: esta es la primera pastelería americana casera auténtica de Madrid","alt":{"es":"Artículo web de Vogue España sobre la pastelería americana con una foto de una cookie de chocolate y una taza","en":"Vogue España web article about the American bakery with a photo of a chocolate cookie and a cup"}},
    {"src":"assets/img/press/time-out.jpg","thumb":"assets/img/press/sm/time-out.jpg","outlet":"Time Out","kind":"web","w":1000,"h":972,"tw":520,"th":506,"headline":"The Cookie Lab","alt":{"es":"Ficha web de Time Out Madrid de The Cookie Lab con una foto de cookies sobre pizarra y su reseña","en":"Time Out Madrid web listing for The Cookie Lab with a photo of cookies on slate and its review"}},
    {"src":"assets/img/press/hola.jpg","thumb":"assets/img/press/sm/hola.jpg","outlet":"¡Hola!","kind":"web","w":525,"h":2560,"tw":520,"th":832,"headline":"'Carrot cake', 'cookies'... los postres Made in USA que nos chiflan (y que vas a aprender a cocinar)","alt":{"es":"Artículo web de ¡Hola! con fotos de brownies, tartas y cookies y la fundadora sosteniendo una bandeja de cookies","en":"¡Hola! web article with photos of brownies, cakes and cookies and the founder holding a tray of cookies"}},
    {"src":"assets/img/press/instyle.jpg","thumb":"assets/img/press/sm/instyle.jpg","outlet":"InStyle","kind":"revista","w":595,"h":842,"tw":520,"th":736,"headline":"Momento baking","alt":{"es":"Página de InStyle Life&Home con una torre de cookies de chocolate y la sección Momento baking","en":"InStyle Life&Home page with a tower of chocolate cookies and the Momento baking section"}},
    {"src":"assets/img/press/elle-gourmet.jpg","thumb":"assets/img/press/sm/elle-gourmet.jpg","outlet":"Elle Gourmet","kind":"revista","w":1000,"h":882,"tw":520,"th":458,"headline":"Sabor yanqui","alt":{"es":"Página de Elle Gourmet Agenda con foto de una cookie de chocolate sobre pizarra y una taza de The Cookie Lab","en":"Elle Gourmet Agenda page with a photo of a chocolate cookie on slate and a The Cookie Lab cup"}},
    {"src":"assets/img/press/el-confidencial-2.jpg","thumb":"assets/img/press/sm/el-confidencial-2.jpg","outlet":"El Confidencial","kind":"web","w":1000,"h":1498,"tw":520,"th":778,"headline":"El secreto, una materia prima bien escogida","alt":{"es":"Artículo web de El Confidencial sobre materias primas, con una foto de cookies sobre pizarra y texto","en":"El Confidencial web article about quality ingredients, with a photo of cookies on slate and text"}},
    {"src":"assets/img/press/placet.jpg","thumb":"assets/img/press/sm/placet.jpg","outlet":"Placet","kind":"revista","w":1000,"h":1375,"tw":520,"th":716,"headline":"Dulces estadounidenses elaborados con buenas materias primas","alt":{"es":"Página de la revista Placet con una pastelera con camiseta The Cookie Lab y bandejas de dulces americanos","en":"Placet magazine page with a baker in a The Cookie Lab T-shirt and trays of American sweets"}},
    {"src":"assets/img/press/esquire-3.jpg","thumb":"assets/img/press/sm/esquire-3.jpg","outlet":"Esquire","kind":"web","w":1000,"h":2230,"tw":520,"th":832,"headline":"Receta: cómo hacer el brownie perfecto","alt":{"es":"Artículo web de Esquire con la receta del brownie perfecto, un vídeo y una foto de brownies","en":"Esquire web article with the perfect brownie recipe, a video and a photo of brownies"}},
    {"src":"assets/img/press/el-confidencial-1.jpg","thumb":"assets/img/press/sm/el-confidencial-1.jpg","outlet":"El Confidencial","kind":"web","w":1000,"h":1406,"tw":520,"th":732,"headline":"Las cookies de chocolate de las que todo el mundo habla en Madrid","alt":{"es":"Artículo web de El Confidencial en su sección Alimente con una foto de cookies de chocolate y nueces","en":"El Confidencial web article in its Alimente section with a photo of chocolate and walnut cookies"}},
    {"src":"assets/img/press/emprendedores.jpg","thumb":"assets/img/press/sm/emprendedores.jpg","outlet":"Emprendedores","kind":"revista","w":595,"h":842,"tw":520,"th":736,"headline":"Sabor americano","alt":{"es":"Página de gastronomía de la revista Emprendedores con una pila de cookies, salsas Tabasco y fotos de locales","en":"Emprendedores magazine food page with a stack of cookies, Tabasco sauces and photos of shops"}},
    {"src":"assets/img/press/el-confidencial-3.jpg","thumb":"assets/img/press/sm/el-confidencial-3.jpg","outlet":"El Confidencial","kind":"web","w":1000,"h":1359,"tw":520,"th":706,"headline":"El acompañamiento ideal para las galletas americanas es un buen vaso de leche o un chocolate caliente","alt":{"es":"Artículo web de El Confidencial con una foto de cookies variadas sobre pizarra y consejos de acompañamiento","en":"El Confidencial web article with a photo of assorted cookies on slate and pairing tips"}},
    {"src":"assets/img/press/el-duende-1.jpg","thumb":"assets/img/press/sm/el-duende-1.jpg","outlet":"El Duende","kind":"web","w":1000,"h":2123,"tw":520,"th":832,"headline":"The Cookie Lab, pastelería americana auténtica de Madrid","alt":{"es":"Artículo web de Duendemad con una foto de una cookie sobre pizarra junto a una taza The Cookie Lab","en":"Duendemad web article with a photo of a cookie on slate next to a The Cookie Lab cup"}},
    {"src":"assets/img/press/el-duende-2.jpg","thumb":"assets/img/press/sm/el-duende-2.jpg","outlet":"El Duende","kind":"web","w":1000,"h":1272,"tw":520,"th":662,"headline":null,"alt":{"es":"Segunda parte del artículo de Duendemad sobre Halloween, Thanksgiving y los datos de contacto de la tienda","en":"Second part of the Duendemad article on Halloween, Thanksgiving and the shop's contact details"}},
    {"src":"assets/img/press/gourmets.jpg","thumb":"assets/img/press/sm/gourmets.jpg","outlet":"Gourmets","kind":"revista","w":1000,"h":1415,"tw":520,"th":736,"headline":"Novedades Madrid","alt":{"es":"Página de revista con la sección Novedades Madrid y The Cookie Lab destacada en amarillo","en":"Magazine page with the Novedades Madrid section and The Cookie Lab highlighted in yellow"}},
    {"src":"assets/img/press/el-economista.jpg","thumb":"assets/img/press/sm/el-economista.jpg","outlet":"El Economista","kind":"web","w":610,"h":2560,"tw":520,"th":832,"headline":"El sabor de la repostería americana llega a Madrid con The Cookie Lab","alt":{"es":"Artículo web de elEconomista con fotos de cookies, el local y una mesa con dulces y chocolate caliente","en":"elEconomista web article with photos of cookies, the shop and a table with sweets and hot chocolate"}},
    {"src":"assets/img/press/summum.jpg","thumb":"assets/img/press/sm/summum.jpg","outlet":"Summum","kind":"web","w":1000,"h":1359,"tw":520,"th":706,"headline":"#Afterwork Summum: Siete planes para un puente deluxe","alt":{"es":"Artículo web de Summum con una selección de planes para un puente y la foto del local de The Cookie Lab","en":"Summum web article with a selection of plans for a long weekend and a photo of The Cookie Lab shop"}},
    {"src":"assets/img/press/indisa.jpg","thumb":"assets/img/press/sm/indisa.jpg","outlet":"Indisa","kind":"web","w":1000,"h":1060,"tw":520,"th":552,"headline":"Abre sus puertas The Cookie Lab, la primera pastelería americana casera auténtica de Madrid","alt":{"es":"Artículo web del portal Indisa para hostelería con una foto de una cookie y una taza de The Cookie Lab","en":"Web article from the Indisa hospitality portal with a photo of a cookie and a The Cookie Lab cup"}},
    {"src":"assets/img/press/club-del-gourmet.jpg","thumb":"assets/img/press/sm/club-del-gourmet.jpg","outlet":"Club del Gourmet","kind":"web","w":1000,"h":887,"tw":520,"th":462,"headline":"Una pastelería americana en Madrid","alt":{"es":"Artículo web de Club del Gourmet con una foto grande de una cookie de chocolate sobre pizarra y una taza","en":"Club del Gourmet web article with a large photo of a chocolate cookie on slate and a cup"}},
    {"src":"assets/img/press/que-hacer-hoy-en-madrid-1.jpg","thumb":"assets/img/press/sm/que-hacer-hoy-en-madrid-1.jpg","outlet":"Qué hacer hoy en Madrid","kind":"web","w":1000,"h":1740,"tw":520,"th":832,"headline":"The Cookie Lab: dulces sin remordimientos","alt":{"es":"Artículo web de Qué hacer hoy en Madrid con fotos de cookies, una tarta de zanahoria y una caja de galletas","en":"Qué hacer hoy en Madrid web article with photos of cookies, a carrot cake and a box of cookies"}},
    {"src":"assets/img/press/decoesfera.jpg","thumb":"assets/img/press/sm/decoesfera.jpg","outlet":"Decoesfera","kind":"web","w":703,"h":2560,"tw":520,"th":832,"headline":"The Cookie Lab, la pastelería americana en Madrid con estilos rústico, urbano y chic","alt":{"es":"Artículo web de Decoesfera con fotos del local luminoso, una mesa de dulces y una tarta de calabaza","en":"Decoesfera web article with photos of the bright shop, a table of sweets and a pumpkin pie"}},
    {"src":"assets/img/press/guia-del-ocio.jpg","thumb":"assets/img/press/sm/guia-del-ocio.jpg","outlet":"Guía del Ocio","kind":"web","w":1000,"h":709,"tw":520,"th":368,"headline":"The Cookie Lab. Momento baking","alt":{"es":"Ficha web de la Guía del Ocio de El País con una mano sosteniendo un dulce de cereales de colores","en":"Guía del Ocio de El País web listing with a hand holding a colorful cereal treat"}},
    {"src":"assets/img/press/el-buen-vivir.jpg","thumb":"assets/img/press/sm/el-buen-vivir.jpg","outlet":"El Buen Vivir","kind":"web","w":1000,"h":1312,"tw":520,"th":682,"headline":"Abre sus puertas The Cookie Lab, la primera pastelería americana casera auténtica de Madrid","alt":{"es":"Artículo web de El Buen Vivir con fotos de brownies, una tarta de calabaza y el interior del local","en":"El Buen Vivir web article with photos of brownies, a pumpkin pie and the inside of the shop"}},
    {"src":"assets/img/press/le-cool-madrid.jpg","thumb":"assets/img/press/sm/le-cool-madrid.jpg","outlet":"Le Cool Madrid","kind":"web","w":1000,"h":2374,"tw":520,"th":832,"headline":"The Cookie Lab","alt":{"es":"Artículo web de Le Cool Madrid con una gran foto de cookies sobre rejilla y fotos del local y un café","en":"Le Cool Madrid web article with a large photo of cookies on a rack and photos of the shop and a coffee"}},
    {"src":"assets/img/press/esquire-2.jpg","thumb":"assets/img/press/sm/esquire-2.jpg","outlet":"Esquire","kind":"web","w":1000,"h":1817,"tw":520,"th":832,"headline":"Receta: cómo hacer el brownie perfecto","alt":{"es":"Artículo web de Esquire con la receta del brownie perfecto, un vídeo y una foto de brownies sobre papel","en":"Esquire web article with the perfect brownie recipe, a video and a photo of brownies on paper"}},
    {"src":"assets/img/press/el-periodico.jpg","thumb":"assets/img/press/sm/el-periodico.jpg","outlet":"El Periódico","kind":"web","w":1000,"h":1228,"tw":520,"th":638,"headline":"10 regalos de Navidad para foodies y viajeros","alt":{"es":"Artículo web de Viajar de El Periódico sobre regalos de Navidad con una taza, un libro y chocolate","en":"El Periódico Viajar web article on Christmas gifts with a mug, a book and chocolate"}},
    {"src":"assets/img/press/elle-living.jpg","thumb":"assets/img/press/sm/elle-living.jpg","outlet":"Elle Living","kind":"web","w":1000,"h":6502,"tw":520,"th":832,"headline":"La mejor cookie de chocolate de Madrid la tienes en The Cookie Lab","alt":{"es":"Artículo web largo de Elle Living con muchas fotos de cookies, carrot cake, cinnamon rolls y bagels","en":"Long Elle Living web article with many photos of cookies, carrot cake, cinnamon rolls and bagels"}},
    {"src":"assets/img/press/time-out-print.jpg","thumb":"assets/img/press/sm/time-out-print.jpg","outlet":"Time Out","kind":"revista","w":728,"h":983,"tw":520,"th":702,"headline":"Be cookie, my friend","alt":{"es":"Página de Time Out Madrid con la sección El punto dulce y una gran cookie de chocolate","en":"Time Out Madrid page with the El punto dulce section and a big chocolate cookie"}},
    {"src":"assets/img/press/expansion.jpg","thumb":"assets/img/press/sm/expansion.jpg","outlet":"Expansión","kind":"periódico","w":1000,"h":1307,"tw":520,"th":680,"headline":"El sabor de América en clave dulce","alt":{"es":"Página del periódico Expansión con el reportaje sobre la repostería americana y fotos del local","en":"Expansión newspaper page with the feature on American baking and photos of the shop"}},
    {"src":"assets/img/press/te-veo-en-madrid.jpg","thumb":"assets/img/press/sm/te-veo-en-madrid.jpg","outlet":"Te veo en Madrid","kind":"web","w":554,"h":2560,"tw":520,"th":832,"headline":"The Cookie Lab, no puedes perderte sus cookies","alt":{"es":"Artículo de blog de Te veo en Madrid con fotos del local, cookies, vitrinas y una caja de regalo","en":"Te veo en Madrid blog post with photos of the shop, cookies, display cases and a gift box"}},
    {"src":"assets/img/press/que-hacer-hoy-en-madrid-2.jpg","thumb":"assets/img/press/sm/que-hacer-hoy-en-madrid-2.jpg","outlet":"Qué hacer hoy en Madrid","kind":"web","w":770,"h":2560,"tw":520,"th":832,"headline":"The Cookie Lab: dulces sin remordimientos","alt":{"es":"Artículo web de Qué hacer hoy en Madrid con fotos de cookies, tarta de zanahoria y una caja de galletas","en":"Qué hacer hoy en Madrid web article with photos of cookies, carrot cake and a box of cookies"}}
  ];

  /* ---------------- Recorte tipo cupón (makeClip / fitClip / initClips) ---------------- */
  /* ===== Recorte de prensa (cupón) ===== */

  /* Crea el botón .clip; texto escapado, valores de azar estables por índice */
  function makeClip(item, i) {
    const esc = function (s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };
    const mag = 1.5 + seeded(i) * 4.5;
    const rot = (seeded(i + 101) < 0.5 ? -1 : 1) * mag;
    const dx = seeded(i + 202) * 20 - 10;
    const dy = seeded(i + 303) * 20 - 10;
    const num = String(i + 1).padStart(2, '0');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'clip';
    btn.setAttribute('data-index', String(i));
    btn.setAttribute('aria-label', t('press.clipAria', { outlet: item.outlet }));
    btn.style.cssText = '--r:' + rot.toFixed(1) + 'deg;--dx:' + dx.toFixed(1) + 'px;--dy:' + dy.toFixed(1) + 'px';

    // Tijeras: dos hojas + dos anillas, apuntando a la derecha
    const scissors =
      '<svg viewBox="0 0 26 26" width="26" height="26" focusable="false" aria-hidden="true">' +
        '<circle class="clip__disc" cx="13" cy="13" r="12"/>' +
        '<g class="clip__blade clip__blade--a">' +
          '<path d="M11 13 L23 10.4" /><path d="M11 13 L6 16.2" /><circle cx="4.4" cy="17.4" r="2.5"/>' +
        '</g>' +
        '<g class="clip__blade clip__blade--b">' +
          '<path d="M11 13 L23 15.6" /><path d="M11 13 L6 9.8" /><circle cx="4.4" cy="8.6" r="2.5"/>' +
        '</g>' +
        '<circle class="clip__pin" cx="11" cy="13" r="1.3"/>' +
      '</svg>';

    btn.innerHTML =
      '<span class="clip__body">' +
        '<span class="clip__paper">' +
          '<img class="clip__img" src="' + esc(I.asset(item.thumb)) + '" width="' + esc(item.tw) + '" height="' + esc(item.th) +
            '" alt="' + esc(I.pick(item.alt)) + '" loading="lazy" decoding="async">' +
          '<span class="clip__foot"><span class="clip__outlet">' + esc(item.outlet) +
            '</span><span class="clip__no">' + t('press.no', { n: num }) + '</span></span>' +
        '</span>' +
        '<svg class="clip__cut" aria-hidden="true" focusable="false"><path class="clip__dash"/><path class="clip__trail" pathLength="100"/></svg>' +
        '<span class="clip__scissors" aria-hidden="true">' + scissors + '</span>' +
      '</span>';
    return btn;
  }

  /* Genera la línea de corte (rect. redondeado a 7px, arranca al 28 % del borde superior) */
  function fitClip(clip) {
    const body = clip.querySelector('.clip__body');
    if (!body) return;
    const w = body.offsetWidth;
    const h = body.offsetHeight;
    if (!w || !h) return;
    const n = function (v) { return Math.round(v * 10) / 10; };
    const ins = 7, r = 6;
    const sx = n(w * 0.28);
    const d =
      'M' + sx + ',' + ins +
      ' H' + n(w - ins - r) +
      ' A' + r + ' ' + r + ' 0 0 1 ' + n(w - ins) + ',' + n(ins + r) +
      ' V' + n(h - ins - r) +
      ' A' + r + ' ' + r + ' 0 0 1 ' + n(w - ins - r) + ',' + n(h - ins) +
      ' H' + n(ins + r) +
      ' A' + r + ' ' + r + ' 0 0 1 ' + ins + ',' + n(h - ins - r) +
      ' V' + n(ins + r) +
      ' A' + r + ' ' + r + ' 0 0 1 ' + n(ins + r) + ',' + ins +
      ' H' + sx + ' Z';
    const svg = body.querySelector('.clip__cut');
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);
    svg.querySelector('.clip__dash').setAttribute('d', d);
    svg.querySelector('.clip__trail').setAttribute('d', d);
    if (!clip.classList.contains('clip--static')) {
      body.querySelector('.clip__scissors').style.offsetPath = 'path("' + d + '")';
    }
  }

  /* Mide todos, observa cambios de tamaño y gestiona el remate .is-cut */
  function initClips(clips) {
    const canOffset = !!(window.CSS && CSS.supports && CSS.supports('offset-path', 'path("M0 0H1")'));
    clips.forEach(function (clip) {
      if (!canOffset) clip.classList.add('clip--static');
      fitClip(clip);
      // Al acabar el corte de la tijera, cae el margen de papel
      clip.addEventListener('animationend', function (e) {
        if (e.animationName === 'clip-cut' && e.target.classList.contains('clip__scissors')) {
          clip.classList.add('is-cut');
        }
      });
      const reset = function () { clip.classList.remove('is-cut'); };
      clip.addEventListener('pointerleave', reset);
      clip.addEventListener('blur', reset);
    });
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(function (entries) {
        entries.forEach(function (en) {
          const c = en.target.closest('.clip');
          if (c) fitClip(c);
        });
      });
      clips.forEach(function (clip) {
        const b = clip.querySelector('.clip__body');
        if (b) ro.observe(b);
      });
    }
  }

  /* ---------------- Visor y vídeo (createLightbox / initVideo) ---------------- */
  /* ===== Visor de recortes (lightbox) + vídeo bajo demanda ===== */
  function createLightbox(items) {
    var ARROW = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var ARROW_L = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M20 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var CROSS = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

    var root = document.createElement('div');
    root.className = 'lightbox';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'lightbox-title');
    root.hidden = true;
    root.innerHTML =
      '<div class="lightbox__backdrop"></div>' +
      '<div class="lightbox__stage">' +
        '<div class="lightbox__scroller" data-lenis-prevent tabindex="-1">' +
          '<figure class="lightbox__figure"><img class="lightbox__img" alt=""></figure>' +
        '</div>' +
        '<div class="lightbox__bar" aria-live="polite">' +
          '<p class="lightbox__meta"><span class="lightbox__count"></span> <span class="lightbox__kind"></span></p>' +
          '<h2 class="lightbox__title" id="lightbox-title"></h2>' +
          '<p class="lightbox__headline"></p>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="lightbox__btn lightbox__btn--prev" aria-label="' + t('press.prev') + '">' + ARROW_L + '</button>' +
      '<button type="button" class="lightbox__btn lightbox__btn--next" aria-label="' + t('press.next') + '">' + ARROW + '</button>' +
      '<button type="button" class="lightbox__btn lightbox__btn--close" aria-label="' + t('press.close') + '">' + CROSS + '</button>';
    document.body.appendChild(root);

    var scroller = $('.lightbox__scroller', root);
    var figure = $('.lightbox__figure', root);
    var img = $('.lightbox__img', root);
    var countEl = $('.lightbox__count', root);
    var kindEl = $('.lightbox__kind', root);
    var titleEl = $('.lightbox__title', root);
    var headEl = $('.lightbox__headline', root);
    var btnPrev = $('.lightbox__btn--prev', root);
    var btnNext = $('.lightbox__btn--next', root);
    var btnClose = $('.lightbox__btn--close', root);

    var total = items.length;
    var current = 0;
    var trigger = null;
    var isOpen = false;
    var prevOverflow = '';
    var closeTimer = 0;
    var navToken = 0;

    function pad(n) { return String(n).padStart(2, '0'); }

    // Pinta un ítem en el DOM
    function paint(i) {
      var it = items[i];
      img.src = I.asset(it.src);
      img.alt = I.pick(it.alt) || '';
      if (it.w && it.h) { img.width = it.w; img.height = it.h; }
      titleEl.textContent = it.outlet || '';
      headEl.textContent = it.headline ? t('press.quote', { q: it.headline }) : '';
      headEl.hidden = !it.headline;
      countEl.textContent = t('press.count', { i: pad(i + 1), total: pad(total) });
      kindEl.textContent = it.kind ? t('press.kind.' + it.kind.normalize('NFD').replace(/[\u0300-\u036f]/g, '')) : '';
      scroller.scrollTop = 0;
      // El scroller solo entra en el orden de foco si hay desbordamiento
      var fit = function () { scroller.tabIndex = scroller.scrollHeight > scroller.clientHeight + 1 ? 0 : -1; };
      fit();
      img.onload = fit;
    }

    function preload(i) {
      [1, -1].forEach(function (d) {
        var it = items[(i + d + total) % total];
        if (it) { var p = new Image(); p.src = I.asset(it.src); }
      });
    }

    function go(dir) {
      if (!isOpen || total < 2) return;
      current = (current + dir + total) % total;
      var token = ++navToken;
      if (RM || !figure.animate) { paint(current); preload(current); return; }
      var out = figure.animate(
        [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: 'translateX(' + (-dir * 48) + 'px)' }],
        { duration: 160, easing: 'ease-in', fill: 'forwards' }
      );
      out.onfinish = function () {
        if (token !== navToken) return;
        paint(current);
        preload(current);
        var inn = figure.animate(
          [{ opacity: 0, transform: 'translateX(' + (dir * 48) + 'px)' }, { opacity: 1, transform: 'translateX(0)' }],
          { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' }
        );
        out.cancel();
        inn.onfinish = function () { inn.cancel(); };
      };
    }

    function focusables() {
      var list = [];
      if (scroller.tabIndex === 0) list.push(scroller);
      list.push(btnPrev, btnNext, btnClose);
      return list;
    }

    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'Tab') {
        var f = focusables();
        var idx = f.indexOf(document.activeElement);
        if (e.shiftKey) {
          if (idx <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        } else if (idx === -1 || idx === f.length - 1) {
          e.preventDefault(); f[0].focus();
        }
      }
    }

    function open(index, trg) {
      clearTimeout(closeTimer);
      trigger = trg || document.activeElement;
      current = ((index % total) + total) % total;
      navToken++;
      paint(current);
      preload(current);
      if (!isOpen) {
        prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.LAB_LENIS && window.LAB_LENIS.stop();
        document.addEventListener('keydown', onKey);
      }
      isOpen = true;
      root.hidden = false;
      requestAnimationFrame(function () {
        root.classList.add('is-open');
        btnClose.focus({ preventScroll: true });
      });
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      navToken++;
      document.removeEventListener('keydown', onKey);
      root.classList.remove('is-open');
      var done = function () {
        root.hidden = true;
        document.body.style.overflow = prevOverflow;
        window.LAB_LENIS && window.LAB_LENIS.start();
        if (trigger && trigger.focus) trigger.focus({ preventScroll: true });
        trigger = null;
      };
      if (RM) done(); else closeTimer = setTimeout(done, 350);
    }

    btnPrev.addEventListener('click', function () { go(-1); });
    btnNext.addEventListener('click', function () { go(1); });
    btnClose.addEventListener('click', close);

    // Clic fuera de imagen/barra/botones cierra (backdrop incluido)
    root.addEventListener('click', function (e) {
      if (e.target.closest('.lightbox__figure, .lightbox__bar, .lightbox__btn')) return;
      close();
    });

    // Swipe horizontal en táctil, sin romper el scroll vertical
    var sx = 0, sy = 0, sid = null;
    scroller.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      sid = e.pointerId; sx = e.clientX; sy = e.clientY;
    });
    function endSwipe(e) {
      if (e.pointerId !== sid) return;
      sid = null;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    }
    scroller.addEventListener('pointerup', endSwipe);
    scroller.addEventListener('pointercancel', function () { sid = null; });

    return { open: open, close: close };
  }

  function initVideo(root) {
    var video = $('video', root);
    var btn = $('[data-press-play]', root);
    if (!video || !btn) return;
    var hideTimer = 0;

    btn.addEventListener('click', function () {
      clearTimeout(hideTimer);
      video.controls = true;
      video.preload = 'auto';
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
      root.classList.add('is-playing');
      video.focus({ preventScroll: true });
      // Sale del orden de foco tras la transición
      hideTimer = setTimeout(function () {
        if (root.classList.contains('is-playing')) btn.hidden = true;
      }, 450);
    });

    video.addEventListener('ended', function () {
      clearTimeout(hideTimer);
      btn.hidden = false;
      root.classList.remove('is-playing');
    });
  }


  /* ---------------- Montaje ---------------- */
  const slots = {
    l: $('[data-press-slot="l"]', section),
    r: $('[data-press-slot="r"]', section),
    pile: $('[data-press-slot="pile"]', section)
  };
  // Los 4 primeros rodean la pantalla (izq., dcha., izq., dcha.); el resto, a la pila
  const clips = CLIPS.map((item, i) => {
    const clip = makeClip(item, i);
    const slot = i < 4 ? (i % 2 ? slots.r : slots.l) : slots.pile;
    if (slot === slots.pile) {
      clip.style.setProperty('--w', (84 + seeded(i + 404) * 16).toFixed(1) + '%');
      clip.style.setProperty('--mb', (22 + seeded(i + 505) * 30).toFixed(0) + 'px');
    }
    slot.appendChild(clip);
    return clip;
  });
  initClips(clips);

  const hint = $('[data-press-hint] span', section);
  if (hint && !HOVER) hint.textContent = t('press.hintTouch');
  else if (hint && RM) hint.textContent = t('press.hintClick');

  const lightbox = createLightbox(CLIPS);
  section.addEventListener('click', e => {
    const clip = e.target.closest('.clip');
    if (clip) lightbox.open(+clip.dataset.index, clip);
  });

  initVideo($('[data-press-video]', section));

  /* ---------------- Animación (espera a la contraseña / preloader) ---------------- */
  const animate = () => {
    if (typeof window.gsap === 'undefined' || !window.ScrollTrigger || RM) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Titular: las líneas suben
      gsap.from($$('.press__line > span', section), {
        yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .1,
        scrollTrigger: { trigger: '.press__head', start: 'top 80%' }
      });
      // Contador 0 → 34
      const count = $('[data-press-count]', section);
      if (count) {
        const n = { v: 0 };
        gsap.to(n, {
          v: CLIPS.length, duration: 1.6, ease: 'power2.out',
          onUpdate: () => { count.textContent = Math.round(n.v); },
          scrollTrigger: { trigger: count, start: 'top 85%' }
        });
      }
      // La pantalla se enciende
      const stageST = { trigger: '.press__stage', start: 'top 80%' };
      gsap.from('.press__screen', { scale: .9, opacity: 0, y: 60, duration: 1.2, ease: 'power3.out', scrollTrigger: stageST });
      gsap.from('.press__sign span', { yPercent: 100, duration: .6, ease: 'back.out(2)', delay: .5, scrollTrigger: { ...stageST } });
      // Los recortes caen sobre la mesa uno a uno, girando
      gsap.set(clips, { opacity: 0 });
      ScrollTrigger.batch(clips, {
        start: 'top 92%',
        once: true,
        onEnter: batch => gsap.fromTo(batch, {
          opacity: 0, y: -170, scale: 1.18,
          rotation: (k, el) => (seeded(+el.dataset.index + 606) - .5) * 44
        }, {
          opacity: 1, y: 0, scale: 1, rotation: 0,
          duration: .95, ease: 'back.out(1.25)', stagger: .11, overwrite: true,
          clearProps: 'transform,opacity'
        })
      });
      return () => gsap.set(clips, { clearProps: 'transform,opacity' });
    });
    ScrollTrigger.refresh();
  };
  if (window.LAB_READY) animate();
  else addEventListener('lab:ready', animate, { once: true });
})();
