/* 舜王广告·双桥 v10 —— 全站公用脚本 */
(function(){
  /* ---------- 根域名自动跳 www（任何页面都执行） ---------- */
  (function(){
    try{
      var h=location.hostname;
      if(!h) return;
      if(/^www\./i.test(h)) return;
      if(h==='localhost'||/^127\./.test(h)||h==='0.0.0.0'||h.charAt(0)==='[') return;
      if(h.indexOf('.')<0) return;
      if(/\.(local|test|dev|lan)$/i.test(h)) return;
      location.replace(location.protocol+'//www.'+h+location.pathname+location.search+location.hash);
    }catch(e){}
  })();

  /* ---------- 整体式英雄区轮播 ---------- */
  document.querySelectorAll('.hv').forEach(function(hv){
    var imgs=[].slice.call(hv.querySelectorAll('.hv__bg img'));
    if(!imgs.length) return;
    var dots=hv.querySelector('.hv__dots'),
        cap=hv.querySelector('.hv__cap'),
        kick=hv.querySelector('[data-bind="kick"]'),
        ttl=hv.querySelector('[data-bind="title"]'),
        led=hv.querySelector('[data-bind="lede"]'),
        i=0,timer=null;

    if(dots&&imgs.length>1){
      imgs.forEach(function(s,n){
        var b=document.createElement('button');
        b.type='button'; b.setAttribute('aria-label','第'+(n+1)+'屏');
        if(n===0) b.className='on';
        b.onclick=function(){ go(n); restart(); };
        dots.appendChild(b);
      });
    }
    function go(n){
      i=(n+imgs.length)%imgs.length;
      imgs.forEach(function(s,k){
        s.classList.toggle('is-on',k===i);
        if(k===i){ s.style.animation='none'; void s.offsetWidth; s.style.animation=''; }
      });
      if(dots)[].forEach.call(dots.children,function(d,k){ d.classList.toggle('on',k===i); });
      var s=imgs[i];
      if(cap) cap.textContent=s.getAttribute('data-cap')||'';
      if(kick&&s.getAttribute('data-kicker')) kick.textContent=s.getAttribute('data-kicker');
      if(ttl&&s.getAttribute('data-t1')) ttl.innerHTML=s.getAttribute('data-t1')+'<br><em>'+(s.getAttribute('data-em')||'')+'</em>';
      if(led&&s.getAttribute('data-lede')) led.textContent=s.getAttribute('data-lede');
    }
    function restart(){ clearInterval(timer); timer=setInterval(function(){ go(i+1); },6200); }
    if(imgs.length>1){
      restart();
      hv.addEventListener('mouseenter',function(){ clearInterval(timer); });
      hv.addEventListener('mouseleave',restart);
      var x0=null;
      hv.addEventListener('touchstart',function(e){ x0=e.touches[0].clientX; },{passive:true});
      hv.addEventListener('touchend',function(e){
        if(x0===null) return;
        var dx=e.changedTouches[0].clientX-x0;
        if(Math.abs(dx)>40){ go(i+(dx<0?1:-1)); restart(); }
        x0=null;
      },{passive:true});
    }
  });

  /* ---------- 图集大图 ---------- */
  var ov=null;
  function lightbox(src,title){
    if(!ov){
      ov=document.createElement('div');
      ov.style.cssText='position:fixed;inset:0;background:rgba(6,20,16,.94);z-index:99;display:flex;align-items:center;justify-content:center;padding:4vh 4vw;cursor:zoom-out';
      ov.innerHTML='<figure style="margin:0;max-width:92vw;max-height:92vh"><img style="max-width:92vw;max-height:82vh;object-fit:contain"><figcaption style="color:#fff;font-size:13px;text-align:center;padding-top:12px;letter-spacing:.04em"></figcaption></figure>';
      ov.addEventListener('click',function(){ ov.style.display='none'; document.body.style.overflow=''; });
      document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&ov){ ov.style.display='none'; document.body.style.overflow=''; } });
      document.body.appendChild(ov);
    }
    ov.querySelector('img').src=src;
    ov.querySelector('figcaption').textContent=title||'';
    ov.style.display='flex';
    document.body.style.overflow='hidden';
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest('.shot');
    if(!t) return;
    e.preventDefault();
    lightbox(t.getAttribute('data-full')||t.querySelector('img').src,t.getAttribute('data-title')||'');
  });

  /* ---------- 滚动进场 ---------- */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(x){ if(x.isIntersecting){ x.target.style.opacity=1; x.target.style.transform='none'; io.unobserve(x.target); } });
    },{threshold:.08});
    document.querySelectorAll('.rv').forEach(function(el){
      el.style.opacity=0; el.style.transform='translateY(18px)';
      el.style.transition='opacity .7s ease,transform .7s ease';
      io.observe(el);
    });
  }
})();
