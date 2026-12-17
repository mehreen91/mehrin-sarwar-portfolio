const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 760px)');
function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = !open;
}
function updateNavigation() {
  toggle.hidden = !mobile.matches;
  setOpen(!mobile.matches);
}
toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  if (mobile.matches) setOpen(false);
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    setOpen(false);
    toggle.focus();
  }
});
mobile.addEventListener('change', updateNavigation);
updateNavigation();
