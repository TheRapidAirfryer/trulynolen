// Año del copyright
document.querySelector('#anio').textContent = new Date().getFullYear();

// Menú en celular
const menu = document.querySelector('.menu'), nav = document.querySelector('#nav');
const alternar = abierto => { nav.classList.toggle('abierto', abierto); menu.setAttribute('aria-expanded', abierto); };
menu.addEventListener('click', () => alternar(!nav.classList.contains('abierto')));
nav.addEventListener('click', () => alternar(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') alternar(false); });

// Carrusel de servicios: las flechas avanzan las tarjetas visibles
const carrusel = document.querySelector('.carrusel');
if (carrusel) {
const flechas = document.querySelectorAll('.flechas button');
const suave = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';
const paso = () => carrusel.children[1].offsetLeft - carrusel.children[0].offsetLeft;
flechas.forEach(b => b.addEventListener('click', () => {
  const visibles = Math.max(1, Math.floor(carrusel.clientWidth / paso() + 0.1));
  carrusel.scrollBy({ left: b.dataset.d * visibles * paso(), behavior: suave });
}));
const estado = () => {
  flechas[0].disabled = carrusel.scrollLeft < 8;
  flechas[1].disabled = carrusel.scrollLeft > carrusel.scrollWidth - carrusel.clientWidth - 8;
};
carrusel.addEventListener('scroll', estado, { passive: true });
addEventListener('resize', estado);
estado();
}
