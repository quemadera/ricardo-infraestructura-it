(function () {
  var KEY = 'tema';
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;

  function guardado() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function aplicar(modo) {
    var oscuro = modo === 'dark';
    root.setAttribute('data-theme', modo);
    btn.setAttribute('aria-label', oscuro ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    btn.setAttribute('title', oscuro ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', oscuro ? '#121c22' : '#f6f7f5');
  }

  aplicar(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  btn.addEventListener('click', function () {
    var siguiente = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    aplicar(siguiente);
    try { localStorage.setItem(KEY, siguiente === 'dark' ? 'oscuro' : 'claro'); } catch (e) {}
  });

  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  if (mq) {
    var alCambiar = function (e) {
      if (guardado()) return;          // la elección del visitante manda
      aplicar(e.matches ? 'dark' : 'light');
    };
    if (mq.addEventListener) mq.addEventListener('change', alCambiar);
    else if (mq.addListener) mq.addListener(alCambiar);
  }
})();
