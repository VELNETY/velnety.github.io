(() => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  if (!menu || !nav) return;
  const close = () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.textContent = 'メニュー ☰';
  };
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '閉じる ×' : 'メニュー ☰';
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); menu.focus(); } });
  window.matchMedia('(min-width: 641px)').addEventListener('change', close);
})();
