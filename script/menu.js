document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.querySelector('.burger-btn');
  const menu = document.getElementById('burger-menu');
  const menuLinks = document.querySelectorAll('.burger-menu__link');

  if (!burgerBtn || !menu) return;

  // Оpen/close
  burgerBtn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    burgerBtn.classList.toggle('is-active');
    burgerBtn.setAttribute('aria-expanded', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  });

  // click in other space - close the menu
  menu.addEventListener('click', (e) => {
    if (e.target === menu) {
      closeMenu();
    }
  });

  // closw when user click to link
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // closw function
  function closeMenu() {
    menu.classList.remove('is-open');
    burgerBtn.classList.remove('is-active');
    burgerBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }
});
