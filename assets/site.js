// Theme toggle. The saved theme is applied before paint by an inline snippet in <head>.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeBtn');
  if (!btn) return;
  btn.hidden = false;
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function label() {
    var dark = isDark();
    btn.textContent = dark ? 'Light mode' : 'Dark mode';
  }
  label();
  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
  });
})();
