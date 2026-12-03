// Scroll / reveal / stacked-section effects (ported from the HTML version).
// Returns a cleanup function so it can be re-run on every route change.
export function initMotion(){
var cleanups=[];
(function(){
  var d=document,root=d.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var bar=d.createElement('div');bar.className='progress';bar.setAttribute('aria-hidden','true');d.body.appendChild(bar);cleanups.push(function(){bar.remove()});
  var head=d.querySelector('.site-head'),hero=d.querySelector('.hero'),mc=d.querySelector('.map-card'),ticking=false;
  function onScroll(){
    var y=scrollY,max=root.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(max>0?Math.min(y/max,1):0)+')';
    if(head)head.classList.toggle('stuck',y>8);
    if(!reduce&&hero&&y<innerHeight*1.2&&!root.classList.contains('stack')){
      hero.style.setProperty('--py',(y*.18)+'px');
      var b=hero.querySelector('.hero-grid');if(b)b.style.transform='translate3d(0,'+(y*-.04)+'px,0)';
      if(mc)mc.style.translate='0 '+(y*.06)+'px';
    }
    ticking=false;
  }
  function sc1(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}}
  addEventListener('scroll',sc1,{passive:true});cleanups.push(function(){removeEventListener('scroll',sc1)});
  onScroll();
  if(reduce||!('IntersectionObserver' in window))return;
  root.classList.add('js');
  var i=0;d.querySelectorAll('.hero .hero-grid>div:first-child>*').forEach(function(e,k){e.style.setProperty('--i',k)});
  d.querySelectorAll('.profile .bars i').forEach(function(e,k){e.style.setProperty('--k',k)});
  function tag(sel,opt){
    d.querySelectorAll(sel).forEach(function(e,k){
      if(e.closest('.hero'))return;
      e.classList.add('rv');if(opt&&opt.c)e.classList.add(opt.c);
      var sib=e.parentElement?Array.prototype.indexOf.call(e.parentElement.children,e):0;
      e.style.setProperty('--d',(opt&&opt.stagger?Math.min(sib,6)*.09:0)+'s');
    });
  }
  tag('.sec-head');tag('.belief');tag('.flag-head');tag('.flag-cta');tag('.chart',{c:'rv-l'});
  tag('.stat',{stagger:1});tag('.steps4>*',{stagger:1,c:'rv-s'});tag('.score',{c:'rv-r'});
  tag('.grid>.card',{stagger:1});tag('.fw',{stagger:1});tag('.ins .i',{stagger:1});
  tag('.ins');tag('footer .wrap>*');tag('#contact .wrap>*');tag('.usecases>*',{stagger:1});
  d.querySelectorAll('#usecases .wrap>*:not(.sec-head):not(.grid):not(.flywheel)').forEach(function(e){if(!e.classList.contains('rv')){e.classList.add('rv')}});
  // pillars reveal as a row
  d.querySelectorAll('.pillar').forEach(function(e,k){e.classList.add('rv');e.style.setProperty('--d',(.5+k*.1)+'s')});
  // count-up
  function count(el){
    var n=el.firstChild;if(!n||n.nodeType!==3)return;
    var m=n.nodeValue.match(/^([\d,]+(?:\.\d+)?)(.*)$/);if(!m)return;
    var raw=m[1],end=parseFloat(raw.replace(/,/g,'')),dec=(raw.split('.')[1]||'').length,comma=raw.indexOf(',')>-1,rest=m[2],t0=null;
    function fmt(v){var s=v.toFixed(dec);return comma?Number(s).toLocaleString('en-IN',{minimumFractionDigits:dec,maximumFractionDigits:dec}):s}
    function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1),e=1-Math.pow(1-p,4);n.nodeValue=fmt(end*e)+rest;if(p<1)requestAnimationFrame(step)}
    n.nodeValue=fmt(0)+rest;requestAnimationFrame(step);
  }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(!en.isIntersecting)return;var e=en.target;e.classList.add('in');io.unobserve(e);
      var nn=e.matches('.stat')?[e.querySelector('.n')]:e.querySelectorAll('.stat .n');Array.prototype.forEach.call(nn,count);
    });
  },{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  d.querySelectorAll('.rv,.bars-h,.map-card,.score').forEach(function(e){io.observe(e)});cleanups.push(function(){io.disconnect()});
  // pre-count: stats start at 0 only once observed, so set display now to avoid flash
})();

(function(){
  var mq=matchMedia('(min-width:900px) and (prefers-reduced-motion:no-preference)'),root=document.documentElement;
  var secs=[].slice.call(document.querySelectorAll('main#top>*')),hd=document.querySelector('.site-head'),on=false,tk=false,lt=0,last=[];
  function layout(){
    var vh=innerHeight,hh=hd?hd.offsetHeight:68;
    secs.forEach(function(s,i){
      var v=Math.round(Math.min(hh,vh-s.offsetHeight));
      if(s._st!==v){s._st=v;s.style.setProperty('--st',v+'px')}
      if(!s._z){s._z=1;s.style.setProperty('--z',i+2)}
    });
  }
  function dim(){
    var vh=innerHeight;tk=false;
    for(var i=0;i<secs.length;i++){
      var n=secs[i+1],v=0;
      if(n){var t=n.getBoundingClientRect().top;if(t<vh)v=Math.max(0,Math.min(1,1-t/vh))*.45}
      v=Math.round(v*100)/100;
      if(secs[i]._d!==v){secs[i]._d=v;secs[i].style.setProperty('--dim',v)}
    }
  }
  function sync(){
    if(mq.matches&&!on){on=true;root.classList.add('stack');layout();dim()}
    else if(!mq.matches&&on){on=false;root.classList.remove('stack');secs.forEach(function(s){s.style.removeProperty('--dim');s._d=null})}
    else if(on){layout();dim()}
  }
  function later(){clearTimeout(lt);lt=setTimeout(function(){if(on){layout();dim()}},120)}
  function sc2(){if(on&&!tk){tk=true;requestAnimationFrame(dim)}}
  mq.addEventListener?mq.addEventListener('change',sync):mq.addListener(sync);
  addEventListener('resize',later);addEventListener('load',sync);
  addEventListener('scroll',sc2,{passive:true});
  sync();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);
  var ro;if(window.ResizeObserver){ro=new ResizeObserver(later);secs.forEach(function(s){ro.observe(s)})}
  cleanups.push(function(){
    clearTimeout(lt);on=false;root.classList.remove('stack');
    mq.removeEventListener?mq.removeEventListener('change',sync):mq.removeListener(sync);
    removeEventListener('resize',later);removeEventListener('load',sync);removeEventListener('scroll',sc2);
    if(ro)ro.disconnect();
  });
})();
return function(){cleanups.forEach(function(f){f()})};
}
