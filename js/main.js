// ---------- Меню ----------
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('is-open', open);
  menu.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  document.body.classList.toggle('menu-open', open);
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ---------- Карточки: переключение ракурсов ----------
document.querySelectorAll('.card').forEach(card => {
  const mainImg = card.querySelector('.card__main img');
  card.querySelectorAll('.card__thumbs button').forEach(btn => {
    btn.addEventListener('click', () => {
      card.querySelectorAll('.card__thumbs button').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      mainImg.src = btn.dataset.src;
      mainImg.alt = btn.dataset.alt;
    });
  });

  // клик по большому фото — открыть просмотр
  card.querySelector('.card__main').addEventListener('click', () => {
    const shots = [...card.querySelectorAll('.card__thumbs button')].map(b => ({
      src: b.dataset.src, alt: b.dataset.alt,
    }));
    const current = shots.findIndex(s => mainImg.src.endsWith(s.src));
    openLightbox(shots, Math.max(current, 0));
  });
});

// ---------- Просмотр фото ----------
const box = document.getElementById('lightbox');
const boxImg = document.getElementById('lightbox-img');
const boxCap = document.getElementById('lightbox-cap');
let shots = [], index = 0;

function show() {
  boxImg.src = shots[index].src;
  boxImg.alt = shots[index].alt;
  boxCap.textContent = shots[index].alt;
}
function openLightbox(list, i) {
  shots = list; index = i; show();
  box.showModal();
}
function step(d) { index = (index + d + shots.length) % shots.length; show(); }

box.querySelector('.lightbox__close').addEventListener('click', () => box.close());
box.querySelector('.lightbox__nav--prev').addEventListener('click', () => step(-1));
box.querySelector('.lightbox__nav--next').addEventListener('click', () => step(1));
// клик мимо фото закрывает окно
box.addEventListener('click', e => { if (e.target === box) box.close(); });
document.addEventListener('keydown', e => {
  if (!box.open) return;
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});
