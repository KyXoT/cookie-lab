/* Acceso a la demo: aviso superior + contraseña.
   Ojo: es una barrera ligera en el navegador (GitHub Pages es estático). Evita visitas casuales,
   no protege el código: cualquiera con conocimientos puede leerlo. Para cambiar la contraseña:
   node -e "console.log(require('crypto').createHash('sha256').update('tcl-demo-2026:'+'NUEVA').digest('hex'))" */
(function () {
  var HASH = '446cd97e032d093869de5144750a5799db7ed45fa309f183f9958907c4d4b941';
  var SALT = 'tcl-demo-2026:';
  var KEY = 'lab-demo-pass';
  var de = document.documentElement;

  try { if (sessionStorage.getItem('lab-bar-closed') !== '1') de.classList.add('has-bar'); }
  catch (e) { de.classList.add('has-bar'); }

  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.querySelector('[data-demo-bar]');
    var close = bar && bar.querySelector('[data-demo-close]');
    if (close) close.addEventListener('click', function () {
      de.classList.remove('has-bar');
      try { sessionStorage.setItem('lab-bar-closed', '1'); } catch (e) {}
    });
  });

  var ok = false;
  try { ok = localStorage.getItem(KEY) === HASH; } catch (e) {}
  if (ok) return;

  window.LAB_LOCKED = true;
  de.classList.add('is-locked');

  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var gate = document.createElement('div');
    gate.className = 'gate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-labelledby', 'gate-title');
    gate.innerHTML =
      '<form class="gate__box" novalidate>' +
        '<img class="gate__cookie" src="assets/img/cookies/original-chip-pecan.png" alt="">' +
        '<p class="label">Demo privada · Falkoner Studios</p>' +
        '<h1 id="gate-title" class="gate__title">The Cookie Lab</h1>' +
        '<p class="gate__lead">Introduce la contraseña para ver la propuesta de rediseño.</p>' +
        '<div class="gate__row">' +
          '<label class="sr-only" for="gate-pass">Contraseña</label>' +
          '<input id="gate-pass" type="password" autocomplete="current-password" placeholder="Contraseña">' +
          '<button class="btn btn--amber" type="submit">Entrar</button>' +
        '</div>' +
        '<p class="gate__error" role="alert"></p>' +
      '</form>';
    document.body.appendChild(gate);

    var form = gate.querySelector('form'), input = gate.querySelector('input'), err = gate.querySelector('.gate__error');
    setTimeout(function () { input.focus(); }, 60);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var pass = input.value.trim();
      if (!pass) { err.textContent = 'Escribe la contraseña para entrar.'; return; }
      if (!window.crypto || !crypto.subtle) { err.textContent = 'Abre la demo con https para poder entrar.'; return; }
      crypto.subtle.digest('SHA-256', new TextEncoder().encode(SALT + pass)).then(function (buf) {
        if (hex(buf) !== HASH) {
          err.textContent = 'Contraseña incorrecta. Pídesela a Falkoner Studios.';
          form.classList.remove('is-wrong'); void form.offsetWidth; form.classList.add('is-wrong');
          input.select();
          return;
        }
        try { localStorage.setItem(KEY, HASH); } catch (e2) {}
        de.classList.remove('is-locked');
        gate.classList.add('is-out');
        window.LAB_LOCKED = false;
        window.dispatchEvent(new Event('lab:unlock'));
        setTimeout(function () { gate.remove(); }, 900);
      });
    });
  });
})();
