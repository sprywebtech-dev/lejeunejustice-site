/** Header: full at the top. After 300px it slides away; from 1024px up a compact menu bar takes its place. */
const header = document.querySelector<HTMLElement>('[data-header]');
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');

const setMenu = (open: boolean) => {
  toggle?.setAttribute('aria-expanded', String(open));
  toggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  header?.classList.toggle('is-open', open);
};

if (header) {
  let wasScrolled = false;
  const update = () => {
    const scrolled = scrollY > 300;
    if (scrolled === wasScrolled || header.classList.contains('is-open')) return;
    wasScrolled = scrolled;
    header.classList.toggle('is-scrolled', scrolled);
    header.classList.toggle('is-returning', !scrolled);
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
