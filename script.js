const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }
});


// HOME only: loading and logo animation
(() => {
 const art = document.querySelector('.expo-art');
 const loader = document.getElementById('expo-loader');
 if (!art || !loader) return;
 const svg=art.querySelector('svg');const groups=[['gaku'],['sei-top','sei-bottom'],['ro'],['bo'],['tsu'],['to'],['expo-e'],['expo-x'],['expo-p-top','expo-p-bottom'],['expo-o']];groups.forEach((ids,i)=>ids.forEach(id=>{const e=svg.querySelector("#"+id);e.classList.add('assemble');e.style.setProperty('--d',(i*(1.95-.783)/9)+'s');e.style.setProperty('--x',(i%2?100:-100)+'px');e.style.setProperty('--y',(i%2?150:-150)+'px');e.style.setProperty('--r',(i%2?25:-25)+'deg')}));svg.querySelectorAll('[id^="screw-"],#logo-plus,#logo-minus,#bo-dot-1,#bo-dot-2').forEach(e=>e.classList.add('finish'));svg.querySelectorAll('[id^="deco-"]').forEach((e,i)=>{e.classList.add('deco');e.style.setProperty('--d',((.2+i*.14)*3/4.6)+'s')});svg.querySelectorAll('[id^="deco-ring-"],[id^="deco-circle-"]').forEach((e,i)=>{e.style.setProperty("--dx",(i%2? -1:1)*(12+i%3*5)+"px");e.style.setProperty("--dy",(i%2? -1:1)*(24+i%3*8)+"px");e.style.setProperty("--period",(4.5+i*.43)+"s")});
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 art.classList.add('waiting');
 loader.classList.add('active');
 let started = false;
 function start() {
   if (started) return;
   started = true;
   loader.classList.add('leaving');
   art.classList.remove('waiting');
   art.classList.add('run');
   setTimeout(() => loader.remove(), 350);
 }
 if (document.readyState === 'complete') start();
 else window.addEventListener('load', start, {once:true});
 setTimeout(start, 5000);
})();
