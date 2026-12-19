// Lightbox for any element marked data-lb (with data-full and data-cap)
(function () {
  const lb = document.getElementById('lb');
  if (!lb) return;
  const all = Array.from(document.querySelectorAll('[data-lb]'));
  const main = all.filter(el => !el.dataset.series);
  let items = main;
  const im = document.getElementById('lb-img'), cap = document.getElementById('lb-cap');
  let cur = 0;
  function show(i) {
    cur = (i + items.length) % items.length;
    const el = items[cur];
    im.src = el.dataset.full;
    im.alt = (el.querySelector('img') || {}).alt || '';
    cap.innerHTML = el.dataset.cap || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() { lb.classList.remove('open'); im.src = ''; document.body.style.overflow = ''; }
  main.forEach((el, i) => el.addEventListener('click', ev => {
    if (ev.target.closest('a')) return; // let links (like "Contact me") work
    items = main; show(i);
  }));
  // "See the series" links open a hidden group of paintings
  document.querySelectorAll('[data-series-open]').forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault();
    items = all.filter(el => el.dataset.series === a.dataset.seriesOpen);
    if (items.length) show(0);
  }));
  document.getElementById('lb-close').addEventListener('click', close);
  document.getElementById('lb-prev').addEventListener('click', () => show(cur - 1));
  document.getElementById('lb-next').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', ev => { if (ev.target === lb) close(); });
  document.addEventListener('keydown', ev => {
    if (!lb.classList.contains('open')) return;
    if (ev.key === 'Escape') close();
    if (ev.key === 'ArrowRight') show(cur + 1);
    if (ev.key === 'ArrowLeft') show(cur - 1);
  });
})();

// Commission cards: fade between a few example paintings
(function () {
  const sets = document.querySelectorAll('.offer-img.rotate');
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  sets.forEach((box, n) => {
    const imgs = box.querySelectorAll('img');
    imgs.forEach(im => im.loading = 'eager');
    let i = 0;
    imgs[0].classList.add('is-on');
    if (still || imgs.length < 2) return;
    setTimeout(() => setInterval(() => {
      imgs[i].classList.remove('is-on');
      i = (i + 1) % imgs.length;
      imgs[i].classList.add('is-on');
    }, 4500), n * 1500);
  });
})();

// Home slideshow
(function(){var sc=document.getElementById('slides');if(!sc)return;var sl=[].slice.call(sc.children),t=document.getElementById('cap-t'),n=document.getElementById('cap-n'),i=0,timer;
function go(k){i=(k+sl.length)%sl.length;sc.scrollTo({left:sc.clientWidth*i,behavior:'smooth'});}
sc.addEventListener('scroll',function(){var k=Math.round(sc.scrollLeft/sc.clientWidth);if(sl[k]){i=k;if(t)t.textContent=sl[k].getAttribute('data-t');n.textContent=(k+1)+' / '+sl.length;}},{passive:true});
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function rs(){clearInterval(timer);if(!rm)timer=setInterval(function(){if(!document.hidden)go(i+1);},6000);}
document.querySelector('.show .prev').onclick=function(){go(i-1);rs();};document.querySelector('.show .next').onclick=function(){go(i+1);rs();};
document.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(i+1);rs();}if(e.key==='ArrowLeft'){go(i-1);rs();}});rs();})();

// Size each slideshow painting to fill the space (scales up small images too)
(function(){var sc=document.getElementById('slides');if(!sc)return;
function fit(){[].forEach.call(sc.querySelectorAll('.slide'),function(s){var img=s.querySelector('img'),cap=s.querySelector('figcaption');if(!img||!img.naturalWidth)return;
var cs=getComputedStyle(s),W=s.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),H=s.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-(cap?cap.offsetHeight:0);
var k=Math.min(W/img.naturalWidth,H/img.naturalHeight);img.style.maxWidth='none';img.style.maxHeight='none';img.style.width=Math.floor(img.naturalWidth*k)+'px';img.style.height=Math.floor(img.naturalHeight*k)+'px';});}
[].forEach.call(sc.querySelectorAll('img'),function(i){if(i.complete)fit();else i.addEventListener('load',fit);});
window.addEventListener('resize',fit);fit();})();
