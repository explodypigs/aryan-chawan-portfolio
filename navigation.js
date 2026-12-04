const header = document.querySelector('.top');
const menus = [...header.querySelectorAll('details')];
document.addEventListener('click', event => {
  for (const menu of menus) {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  }
});
header.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const menu = event.target.closest('details[open]');
  if (menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
header.addEventListener('focusout', event => {
  for (const menu of menus) {
    if (!menu.contains(event.relatedTarget)) menu.open = false;
  }
});
