/* The Cookie Lab — motor de idiomas (es / en).
   Se carga en el <head> ANTES de gate.js y sin defer: al cargarse no toca el DOM.
   <html lang="es">                    -> páginas en la raíz
   <html lang="en" data-base="../">    -> páginas en en/
   API: window.LAB_I18N = { lang, base, t(key, vars), euro(n), asset(path), hour(h), pick(v), href(lang) } */
(function () {
  var de = document.documentElement;
  var lang = /^en/i.test(de.lang || '') ? 'en' : 'es';
  var base = (de.dataset && de.dataset.base) || '';

  /* ---------------- Diccionario ---------------- */
  var DICT = {
    es: {
      /* Carrito */
      'cart.box': 'Caja de {n}',
      'cart.boxGift': 'Caja de {n} · regalo',
      'cart.remove': 'Quitar',
      /* Carta */
      'menu.formula': 'Fórmula Nº {n}',
      'menu.alt': 'Cookie {name}',
      'menu.addAria': 'Añadir {name} al pedido',
      'menu.add': 'Añadir',
      'menu.added': 'Añadida ✓',
      'toast.cookie': '{name} añadida al pedido',
      /* Arma tu caja */
      'box.flavorAria': 'Añadir {name} a la caja',
      'box.slotFull': 'Quitar {name} de la caja',
      'box.slotEmpty': 'Hueco vacío',
      'box.count': '{n} / {size} cookies',
      'box.left.one': 'Te faltan {n} cookie',
      'box.left.other': 'Te faltan {n} cookies',
      'box.add': 'Añadir caja al pedido · {price}',
      'toast.box': 'Caja de {n} añadida al pedido',
      /* Navidad */
      'xmas.done': '¡Feliz Navidad!',
      'toast.xmas': 'Caja Navidad añadida al pedido',
      /* Tiendas y mapa */
      'store.openNow': 'Abierto ahora · hasta las {h}',
      'store.opensToday': 'Cerrado · abre hoy a las {h}',
      'store.opensTomorrow': 'Cerrado · abre mañana a las {h}',
      'store.pickAria': 'Ver {name} en el mapa',
      'store.directions': 'Cómo llegar ↗',
      'map.intro': '9 tiendas · Comunidad de Madrid',
      'map.hint': 'Toca una cookie del mapa o una tienda de la lista y te llevamos hasta ella.',
      'map.store': 'Tienda {n} · {area}',
      'map.all': 'Ver las 9',
      /* Franquicias */
      'fr.missing': 'Completa nombre, email, teléfono y ciudad para que podamos llamarte.',
      'fr.email': 'Revisa el email: falta la @ o el dominio.',
      'fr.privacy': 'Acepta la política de privacidad para enviar la solicitud.',
      'fr.okTitle': 'Así se vería, {name}.',
      'fr.okText': 'Esto es una demo y la solicitud no se ha enviado. En la versión final llegaría directamente a The Cookie Lab.',
      /* Contraseña (gate.js) */
      'gate.label': 'Demo privada · Falkoner Studios',
      'gate.lead': 'Introduce la contraseña para ver la propuesta de rediseño.',
      'gate.pass': 'Contraseña',
      'gate.submit': 'Entrar',
      'gate.empty': 'Escribe la contraseña para entrar.',
      'gate.https': 'Abre la demo con https para poder entrar.',
      'gate.wrong': 'Contraseña incorrecta. Pídesela a Falkoner Studios.',
      /* Prensa (press.js) */
      'press.clipAria': 'Ampliar recorte de {outlet}',
      'press.no': 'N.º {n}',
      'press.prev': 'Recorte anterior',
      'press.next': 'Recorte siguiente',
      'press.close': 'Cerrar',
      'press.count': '{i} / {total}',
      'press.quote': '«{q}»',
      'press.kind.web': 'web',
      'press.kind.revista': 'revista',
      'press.kind.periodico': 'periódico',
      'press.hintTouch': 'Toca un recorte para leerlo',
      'press.hintClick': 'Haz clic en un recorte para leerlo',
      /* Selector de idioma */
      'lang.label': 'Idioma',
      'lang.es': 'Español',
      'lang.en': 'English',
      /* Aviso para angloparlantes: se muestra en páginas en español, pero va en inglés */
      'hint.label': 'Language suggestion',
      'hint.hey': 'Hey there!',
      'hint.ask': 'Prefer English?',
      'hint.go': 'Switch to English',
      'hint.close': 'No thanks, close'
    },
    en: {
      'cart.box': 'Box of {n}',
      'cart.boxGift': 'Gift box of {n}',
      'cart.remove': 'Remove',
      'menu.formula': 'Formula No. {n}',
      'menu.alt': '{name} cookie',
      'menu.addAria': 'Add {name} to your order',
      'menu.add': 'Add',
      'menu.added': 'Added ✓',
      'toast.cookie': '{name} is in your order',
      'box.flavorAria': 'Add {name} to the box',
      'box.slotFull': 'Take {name} out of the box',
      'box.slotEmpty': 'Empty spot',
      'box.count': '{n} / {size} cookies',
      'box.left.one': '{n} more cookie to go',
      'box.left.other': '{n} more cookies to go',
      'box.add': 'Add box to order · {price}',
      'toast.box': 'Box of {n} is in your order',
      'xmas.done': 'Merry Christmas!',
      'toast.xmas': 'Christmas box is in your order',
      'store.openNow': 'Open now · until {h}',
      'store.opensToday': 'Closed · opens today at {h}',
      'store.opensTomorrow': 'Closed · opens tomorrow at {h}',
      'store.pickAria': 'Show {name} on the map',
      'store.directions': 'Get directions ↗',
      'map.intro': '9 stores · Madrid area',
      'map.hint': 'Tap a cookie on the map or a store on the list and we’ll take you right there.',
      'map.store': 'Store {n} · {area}',
      'map.all': 'See all 9',
      'fr.missing': 'Fill in your name, email, phone and city so we can give you a call.',
      'fr.email': 'Double-check your email: it’s missing the @ or the domain.',
      'fr.privacy': 'Please accept the privacy policy to send your request.',
      'fr.okTitle': 'This is how it would look, {name}.',
      'fr.okText': 'This is a demo, so nothing was actually sent. On the live site, your request would go straight to The Cookie Lab.',
      'gate.label': 'Private demo · Falkoner Studios',
      'gate.lead': 'Enter the password to see the redesign proposal.',
      'gate.pass': 'Password',
      'gate.submit': 'Let me in',
      'gate.empty': 'Type the password to get in.',
      'gate.https': 'Open the demo over https to get in.',
      'gate.wrong': 'Wrong password. Ask Falkoner Studios for it.',
      'press.clipAria': 'Enlarge the {outlet} clipping',
      'press.no': 'No. {n}',
      'press.prev': 'Previous clipping',
      'press.next': 'Next clipping',
      'press.close': 'Close',
      'press.count': '{i} / {total}',
      'press.quote': '“{q}”',
      'press.kind.web': 'online',
      'press.kind.revista': 'magazine',
      'press.kind.periodico': 'newspaper',
      'press.hintTouch': 'Tap a clipping to read it',
      'press.hintClick': 'Click a clipping to read it',
      'lang.label': 'Language',
      'lang.es': 'Español',
      'lang.en': 'English',
      'hint.label': 'Language suggestion',
      'hint.hey': 'Hey there!',
      'hint.ask': 'Prefer English?',
      'hint.go': 'Switch to English',
      'hint.close': 'No thanks, close'
    }
  };

  /* ---------------- Funciones ---------------- */
  function t(key, vars) {
    var s = DICT[lang][key];
    if (s == null) s = DICT.es[key];
    if (s == null) return key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  }
  // es «4,40 €» (idéntico al formato anterior) · en «€4.40»
  function euro(n) {
    var v = Number(n).toFixed(2);
    return lang === 'en' ? '€' + v : v.replace('.', ',') + ' €';
  }
  function asset(path) { return base + path; }
  // Hora en punto: es «21:00» · en «9 pm»
  function hour(h) {
    if (lang !== 'en') return h + ':00';
    var h12 = h % 12 || 12;
    return h12 + (h < 12 || h === 24 ? ' am' : ' pm');
  }
  // Valor bilingüe { es, en } -> el del idioma actual (cae a es). Otros valores pasan tal cual.
  function pick(v) {
    if (v && typeof v === 'object' && !Array.isArray(v) && ('es' in v || 'en' in v)) return v[lang] != null ? v[lang] : v.es;
    return v;
  }
  // Página equivalente en el otro idioma (mismo fichero y mismo #hash)
  function href(to) {
    var file = location.pathname.split('/').pop() || 'index.html';
    var hash = location.hash || '';
    if (to === lang) return file + hash;
    return (to === 'en' ? 'en/' : '../') + file + hash;
  }

  window.LAB_I18N = { lang: lang, base: base, t: t, euro: euro, asset: asset, hour: hour, pick: pick, href: href, dict: DICT };

  /* ---------------- Banderas (SVG inline, no emojis) ---------------- */
  var FLAG = {
    es: '<svg class="lang__flag" viewBox="0 0 30 20" width="22" height="15" aria-hidden="true" focusable="false">' +
          '<rect width="30" height="20" fill="#C60B1E"/><rect y="5" width="30" height="10" fill="#FFC400"/>' +
          '<rect x="7" y="7.6" width="3.6" height="4.8" rx="1" fill="#AD1519" opacity=".85"/></svg>',
    en: '<svg class="lang__flag" viewBox="0 0 38 20" width="22" height="15" aria-hidden="true" focusable="false">' +
          '<rect width="38" height="20" fill="#fff"/>' +
          '<path fill="#B22234" d="M0 0h38v1.54H0zM0 3.08h38v1.54H0zM0 6.15h38v1.54H0zM0 9.23h38v1.54H0zM0 12.31h38v1.54H0zM0 15.38h38v1.54H0zM0 18.46h38v1.54H0z"/>' +
          '<rect width="15.2" height="10.77" fill="#3C3B6E"/>' +
          '<g fill="#fff"><circle cx="1.9" cy="1.6" r=".75"/><circle cx="4.9" cy="1.6" r=".75"/><circle cx="7.9" cy="1.6" r=".75"/><circle cx="10.9" cy="1.6" r=".75"/><circle cx="13.6" cy="1.6" r=".75"/>' +
          '<circle cx="3.4" cy="4.1" r=".75"/><circle cx="6.4" cy="4.1" r=".75"/><circle cx="9.4" cy="4.1" r=".75"/><circle cx="12.3" cy="4.1" r=".75"/>' +
          '<circle cx="1.9" cy="6.6" r=".75"/><circle cx="4.9" cy="6.6" r=".75"/><circle cx="7.9" cy="6.6" r=".75"/><circle cx="10.9" cy="6.6" r=".75"/><circle cx="13.6" cy="6.6" r=".75"/>' +
          '<circle cx="3.4" cy="9.1" r=".75"/><circle cx="6.4" cy="9.1" r=".75"/><circle cx="9.4" cy="9.1" r=".75"/><circle cx="12.3" cy="9.1" r=".75"/></g></svg>'
  };
  window.LAB_I18N.flag = function (l) { return FLAG[l] || ''; };

  function remember(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function recall(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  /* ---------------- Selector ES / EN ---------------- */
  function buildSwitch(el) {
    el.classList.add('lang');
    if (!el.hasAttribute('role')) el.setAttribute('role', 'group');
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', t('lang.label'));
    el.innerHTML = ['es', 'en'].map(function (l) {
      return '<a class="lang__opt" data-lang-to="' + l + '" href="' + href(l) + '" hreflang="' + l + '" lang="' + l + '"' +
        ' aria-label="' + DICT[l]['lang.' + l] + '" title="' + DICT[l]['lang.' + l] + '"' +
        (l === lang ? ' aria-current="true"' : '') + '>' +
        FLAG[l] + '<span class="lang__code">' + l.toUpperCase() + '</span></a>';
    }).join('');
  }
  // Al pulsar: recalcula el enlace (el #hash puede haber cambiado) y guarda la preferencia
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-lang-to]');
    if (!a) return;
    var to = a.getAttribute('data-lang-to');
    remember('lab-lang', to);
    if (to === lang) { e.preventDefault(); return; }
    a.setAttribute('href', href(to));
  });

  /* ---------------- Aviso para angloparlantes ---------------- */
  function wantsHint() {
    if (lang !== 'es') return false;
    if (!/^en/i.test(navigator.language || '')) return false;
    return !recall('lab-lang') && !recall('lab-lang-hint');
  }
  function showHint() {
    if (!wantsHint() || document.querySelector('.lang-hint')) return;
    var box = document.createElement('aside');
    box.className = 'lang-hint';
    box.setAttribute('lang', 'en');
    box.setAttribute('aria-label', t('hint.label'));
    box.innerHTML =
      '<span class="lang-hint__flag">' + FLAG.en + '</span>' +
      '<p class="lang-hint__txt"><b>' + t('hint.hey') + '</b> ' + t('hint.ask') + '</p>' +
      '<a class="lang-hint__go" data-lang-to="en" href="' + href('en') + '" hreflang="en">' + t('hint.go') + '</a>' +
      '<button type="button" class="lang-hint__x" aria-label="' + t('hint.close') + '">×</button>';
    document.body.appendChild(box);
    box.querySelector('.lang-hint__x').addEventListener('click', function () {
      remember('lab-lang-hint', '1');
      box.classList.remove('is-on');
      setTimeout(function () { box.remove(); }, 450);
    });
    // Doble rAF: que el navegador pinte el estado inicial antes de animar la entrada
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('is-on'); }); });
  }
  function scheduleHint() {
    if (!wantsHint()) return;
    var go = function () { setTimeout(showHint, 4000); };
    // Nunca con la contraseña puesta: espera a que se desbloquee
    if (window.LAB_LOCKED) window.addEventListener('lab:unlock', go, { once: true });
    else go();
  }

  function init() {
    var els = document.querySelectorAll('[data-lang-switch]');
    for (var i = 0; i < els.length; i++) buildSwitch(els[i]);
    scheduleHint();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
