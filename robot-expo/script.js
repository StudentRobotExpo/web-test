const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') {nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');} });
