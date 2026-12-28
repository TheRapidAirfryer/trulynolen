// Menú en celular
const menu = document.querySelector('.menu'), nav = document.querySelector('nav');
const alternar = abierto => { nav.classList.toggle('abierto', abierto); menu.setAttribute('aria-expanded', abierto); };
menu.addEventListener('click', () => alternar(!nav.classList.contains('abierto')));
nav.addEventListener('click', () => alternar(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') alternar(false); });
