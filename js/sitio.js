// Número de WhatsApp que recibe los mensajes del sitio.
const WHATSAPP = '50433427315';
const abrir = texto => window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');

// Menú en celular
const menu = document.querySelector('.menu'), nav = document.querySelector('.barra nav');
const alternar = abierto => { nav.classList.toggle('abierto', abierto); menu.setAttribute('aria-expanded', abierto); };
menu.addEventListener('click', () => alternar(!nav.classList.contains('abierto')));
nav.addEventListener('click', () => alternar(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') alternar(false); });

// Frase de la portada
document.querySelector('.frase')?.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  abrir(`Hola, tengo ${d.get('plaga')} en ${d.get('lugar')}, en ${d.get('ciudad')}. Quiero pedir una inspección gratis.`);
});

// Formulario de contacto
document.querySelector('.formulario')?.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const detalle = d.get('mensaje').trim();
  abrir(`Hola, soy ${d.get('nombre').trim()}. Necesito ayuda con ${d.get('plaga')} en ${d.get('ciudad')}.${detalle ? ' ' + detalle : ''}`);
});

// Índice de plagas: la foto y el texto siguen al nombre señalado
const visor = document.querySelector('.visor');
if (visor) {
  const foto = visor.querySelector('.foto'), img = foto.querySelector('img'), texto = visor.querySelector('figcaption');
  const enlaces = document.querySelectorAll('.indice li a');
  const mostrar = a => {
    enlaces.forEach(x => x.classList.toggle('activa', x === a));
    img.src = a.dataset.foto;
    foto.classList.toggle('dibujo', 'dibujo' in a.dataset);
    texto.textContent = a.dataset.texto;
  };
  enlaces.forEach(a => ['mouseenter', 'focus'].forEach(ev => a.addEventListener(ev, () => mostrar(a))));
}
