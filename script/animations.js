setInterval(() => {
  const titles = document.querySelectorAll('.header__title');
  titles.forEach(title => {
    title.classList.add('is-glitching');
    setTimeout(() => title.classList.remove('is-glitching'), 300);
  });
}, 3500);