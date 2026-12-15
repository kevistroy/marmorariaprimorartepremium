(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function go(){
 var G=window.gsap,ST=window.ScrollTrigger;if(!G||!ST||RM)return;G.registerPlugin(ST);
 if(window.Lenis){var L=new Lenis({lerp:.065,wheelMultiplier:.9,smoothWheel:true,syncTouch:true,syncTouchLerp:.075,touchMultiplier:1.3});L.on('scroll',ST.update);G.ticker.add(function(t){L.raf(t*1000)});G.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length<2)return;var el=document.querySelector(id);if(!el)return;e.preventDefault();L.scrollTo(el,{offset:-80})})})}
 var bar=document.createElement('div');bar.className='fx-bar';document.body.appendChild(bar);
 G.to(bar,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
 if(matchMedia('(hover:hover)').matches){var c=document.createElement('div');c.className='fx-cur';document.body.appendChild(c);var qx=G.quickTo(c,'x',{duration:.6,ease:'power3'}),qy=G.quickTo(c,'y',{duration:.6,ease:'power3'});addEventListener('mousemove',function(e){qx(e.clientX);qy(e.clientY)})}
 var h1=document.querySelector('.hero h1');
 if(h1){var walk=function(n){[].slice.call(n.childNodes).forEach(function(k){if(k.nodeType===3){var f=document.createDocumentFragment();k.textContent.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}var o=document.createElement('span');o.className='fx-w';var i=document.createElement('span');i.textContent=w;o.appendChild(i);f.appendChild(o)});n.replaceChild(f,k)}else if(k.nodeType===1&&!k.classList.contains('g'))walk(k);else if(k.nodeType===1){var o=document.createElement('span');o.className='fx-w';k.parentNode.insertBefore(o,k);var i=document.createElement('span');o.appendChild(i);i.appendChild(k)}})};walk(h1);
  G.from(h1.querySelectorAll('.fx-w>span'),{yPercent:110,duration:1.1,ease:'expo.out',stagger:.06,delay:.15})}
 G.from('.hero .eyebrow, .hero .lead, .hero .cta, .hero .trust',{y:26,opacity:0,duration:1,ease:'power3.out',stagger:.12,delay:.45});
 var fr=document.querySelector('.hero .frame');
 if(fr){G.from(fr,{scale:.92,opacity:0,rotateX:8,transformPerspective:1200,duration:1.4,ease:'expo.out',delay:.3});G.to(fr,{yPercent:-10,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})}
 var mb=document.querySelector('.hero .marble');if(mb)G.to(mb,{yPercent:25,scale:1.1,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 var A=[];document.querySelectorAll('section .hd').forEach(function(hd){A.push.apply(A,hd.children)});
 ['.ft','.st','.plans','.faq','.cs','.gal','.vbx','.vs','.trust'].forEach(function(sel){document.querySelectorAll('section '+sel).forEach(function(box){if(box.children.length>1)A.push.apply(A,box.children);else A.push(box)})});
 G.set(A,{opacity:0,y:46,transition:'none'});
 ST.batch(A,{start:'top 92%',once:true,onEnter:function(b){G.to(b,{opacity:1,y:0,duration:.9,ease:'power3.out',stagger:.08,overwrite:true,clearProps:'transform,opacity,transition'})}});
 setTimeout(function(){A.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight&&getComputedStyle(e).opacity<.5)G.to(e,{opacity:1,y:0,duration:.6,clearProps:'transform,opacity,transition'})})},2500);
 document.querySelectorAll('section img').forEach(function(im){if(im.closest('.hero'))return;G.fromTo(im,{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:im,start:'top bottom',end:'bottom top',scrub:true}})});
 document.querySelectorAll('.btn.pri').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();G.to(b,{x:(e.clientX-r.left-r.width/2)*.18,y:(e.clientY-r.top-r.height/2)*.25,duration:.4,ease:'power3'})});b.addEventListener('mouseleave',function(){G.to(b,{x:0,y:0,duration:.6,ease:'elastic.out(1,.4)'})})});
 setTimeout(function(){ST.refresh()},600);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ST.refresh()});
}
if(document.readyState==='complete')go();else addEventListener('load',go);
})();