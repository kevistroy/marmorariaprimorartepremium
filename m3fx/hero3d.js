(function(){
var box=document.getElementById('fx3d');if(!box||!window.THREE)return;var T=THREE;
var ST=[
 {n:'Granito Branco Dallas',p:430,t:'granito',c:'#e6e2da',c2:'#262422',g:'grosso'},
 {n:'Granito Preto São Gabriel',p:600,t:'granito',c:'#1c1c1e',c2:'#6a6a70',g:'fino'},
 {n:'Quartzo Calacatta',p:1450,t:'marmore',c:'#f3f1ec',c2:'#8f8473',g:''},
 {n:'Granito Verde Ubatuba',p:520,t:'granito',c:'#1d2620',c2:'#7d8f6c',g:'medio'},
 {n:'Granito Branco Itaúnas',p:860,t:'granito',c:'#e4ded3',c2:'#5a5047',g:'medio'}];
function rng(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return function(){h+=0x6D2B79F5;var t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function hx(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function sh(h,d){return'rgb('+hx(h).map(function(v){return Math.max(0,Math.min(255,Math.round(v+d)))}).join(',')+')'}
function tex(s){var S=1024,c=document.createElement('canvas');c.width=c.height=S;var g=c.getContext('2d'),R=rng(s.n);g.fillStyle=s.c;g.fillRect(0,0,S,S);
 for(var i=0;i<260;i++){g.globalAlpha=.07;g.fillStyle=sh(s.c,(R()-.5)*30);g.beginPath();g.arc(R()*S,R()*S,30+R()*150,0,7);g.fill()}
 if(s.t==='granito'){var k=s.g==='grosso'?1.9:s.g==='fino'?.7:1.2,N=s.g==='fino'?9000:5200;
  for(var i=0;i<N;i++){var r=(.6+R()*2.6)*k,x=R()*S,y=R()*S,q=R();g.globalAlpha=.55+R()*.45;g.fillStyle=q<.55?s.c2:q<.8?sh(s.c2,40):q<.93?sh(s.c,-45):sh(s.c,35);g.beginPath();g.ellipse(x,y,r,r*(.5+R()*.6),R()*3,0,7);g.fill()}}
 else{for(var v=0;v<9;v++){var x=R()*S,y=-40,w=v<3?3+R()*4:.8+R()*1.6;g.globalAlpha=v<3?.55:.4;g.strokeStyle=sh(s.c2,(R()-.5)*30);g.lineWidth=w;g.beginPath();g.moveTo(x,y);for(var j=0;j<6;j++){x+=(R()-.35)*260;y+=S/5+R()*40;g.quadraticCurveTo(x+(R()-.5)*200,y-90,x,y)}g.stroke()}
  g.globalAlpha=.12;g.filter='blur(6px)';g.drawImage(c,0,0);g.filter='none'}
 g.globalAlpha=1;var t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return t}
var W=box.clientWidth,H=box.clientHeight;
var rd;try{rd=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
rd.setPixelRatio(Math.min(devicePixelRatio,1.75));rd.setSize(W,H);rd.outputEncoding=T.sRGBEncoding;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.05;rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;box.appendChild(rd.domElement);
var sc=new T.Scene(),cam=new T.PerspectiveCamera(32,W/H,.1,50);cam.position.set(4.1,3.1,4.7);cam.lookAt(-.05,.8,0);
sc.add(new T.HemisphereLight(0xfff3df,0x1b1610,.75));
var key=new T.DirectionalLight(0xfff1dc,1.25);key.position.set(3.5,7,4.5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=6;var sc2=key.shadow.camera;sc2.left=-4;sc2.right=4;sc2.top=4;sc2.bottom=-4;sc.add(key);
var rim=new T.DirectionalLight(0xe2b45a,.9);rim.position.set(-5,2.5,-4);sc.add(rim);
var fl=new T.Mesh(new T.CircleGeometry(4.2,64),new T.ShadowMaterial({opacity:.45}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
var K=new T.Group();sc.add(K);
var mCab=new T.MeshStandardMaterial({color:0x15130f,roughness:.6}),mDoor=new T.MeshStandardMaterial({color:0x2a1b12,roughness:.5}),mGold=new T.MeshStandardMaterial({color:0xd4a74e,metalness:.9,roughness:.3}),mDark=new T.MeshStandardMaterial({color:0x111111,roughness:.25,metalness:.2}),mSteel=new T.MeshStandardMaterial({color:0xc9cdd1,metalness:1,roughness:.22});
var tx=tex(ST[0]),mStone=new T.MeshStandardMaterial({map:tx,roughness:.18,metalness:.04});
function bx(w,h,d,m,x,y,z,cs){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cs!==false;o.receiveShadow=true;K.add(o);return o}
function stone(w,h,d,x,y,z){var g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv;for(var i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.max(w,d)*.6,uv.getY(i)*Math.max(w,d)*.6);return bx(w,h,d,mStone,x,y,z)}
var A=2.45,B=1.6,D=.62,Hc=.86;
// corrida A (ao longo de x) e B (ao longo de z, lado esquerdo)
bx(A,Hc-.1,D-.04,mCab,0,(Hc-.1)/2+.1,-.02);bx(A,.1,D-.1,mDark,0,.05,-.05);
bx(D-.04,Hc-.1,B-D,mCab,-A/2+D/2-.02,(Hc-.1)/2+.1,(B-D)/2+D/2);
for(var i=0;i<5;i++){var dw=A/5;bx(dw-.012,Hc-.13,.02,mDoor,-A/2+dw*(i+.5),(Hc-.13)/2+.11,D/2-.03);bx(dw*.45,.012,.016,mGold,-A/2+dw*(i+.5),Hc-.06,D/2-.01,false)}
for(var i=0;i<2;i++){var dz=(B-D)/2;bx(.02,Hc-.13,dz-.012,mDoor,-A/2+D-.03,(Hc-.13)/2+.11,D/2+dz*(i+.5));bx(.016,.012,dz*.45,mGold,-A/2+D-.01,Hc-.06,D/2+dz*(i+.5),false)}
var T1=stone(A+.04,.03,D+.02,0,Hc+.015,0),T2=stone(D+.02,.03,B-D,-A/2+D/2-.01,Hc+.015,(B-D)/2+D/2);
stone(A+.04,.05,.02,0,Hc-.015,D/2+.01);stone(.02,.05,B-D,-A/2+D+.0,Hc-.015,(B-D)/2+D/2);
stone(A+.04,.14,.02,0,Hc+.1,-D/2-.01);stone(.02,.14,B+.02,-A/2-.01,Hc+.1,(B-D)/2);
// cuba e torneira
bx(.62,.006,.4,mDark,.55,Hc+.032,.02,false);
var fa=new T.Mesh(new T.CylinderGeometry(.018,.022,.32,20),mSteel);fa.position.set(.55,Hc+.19,-.22);fa.castShadow=true;K.add(fa);
var arc=new T.Mesh(new T.TorusGeometry(.1,.016,12,32,Math.PI),mSteel);arc.position.set(.55,Hc+.35,-.12);arc.rotation.y=Math.PI/2;K.add(arc);
// cooktop
bx(.6,.008,.48,mDark,-.55,Hc+.034,.0,false);
[[-.7,-.1],[-.4,-.1],[-.7,.12],[-.4,.12]].forEach(function(p){var r=new T.Mesh(new T.RingGeometry(.05,.075,32),new T.MeshBasicMaterial({color:0x6b6b6b}));r.rotation.x=-Math.PI/2;r.position.set(p[0],Hc+.04,p[1]);K.add(r)});
// enfeite: vaso
var vs=new T.Mesh(new T.CylinderGeometry(.07,.05,.22,24),new T.MeshStandardMaterial({color:0xe9e3d8,roughness:.6}));vs.position.set(-A/2+.32,Hc+.14,(B-D)/2+.5);vs.castShadow=true;K.add(vs);
var lf=new T.Mesh(new T.SphereGeometry(.13,16,12),new T.MeshStandardMaterial({color:0x5f7a4a,roughness:.8}));lf.position.set(-A/2+.32,Hc+.33,(B-D)/2+.5);lf.castShadow=true;K.add(lf);
K.position.set(.3,0,-.3);
// UI
var ui=document.getElementById('fx3dUi'),tg=document.getElementById('fx3dTag');
function money(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})}
var area=A*D+(B-D)*D+(A+B)*.14,cur=0,shown=0,flash=0;
ST.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.title=s.n;b.setAttribute('aria-label',s.n);var cc=document.createElement('canvas');cc.width=cc.height=64;cc.getContext('2d').drawImage(tex(s).image,0,0,256,256,0,0,64,64);b.style.backgroundImage='url('+cc.toDataURL()+')';b.onclick=function(){pick(i);hold=performance.now()+12000};ui.appendChild(b)});
function pick(i){cur=i;var s=ST[i];if(mStone.map)mStone.map.dispose();mStone.map=tex(s);mStone.needsUpdate=true;flash=1;
 [].forEach.call(ui.children,function(b,j){b.classList.toggle('on',j===i)});
 tg.querySelector('b').textContent=s.n;tg.querySelector('small').textContent=money(s.p)+'/m²';target=Math.round((area*s.p+980)/10)*10}
var target=0;pick(0);shown=target;
// interação
var rot=.0,vel=0,drag=false,lx=0,hold=0,last=performance.now(),auto=performance.now()+3800;
box.addEventListener('pointerdown',function(e){drag=true;lx=e.clientX;box.setPointerCapture(e.pointerId);hold=performance.now()+6000});
box.addEventListener('pointermove',function(e){if(!drag)return;vel=(e.clientX-lx)*.006;rot+=vel;lx=e.clientX});
box.addEventListener('pointerup',function(){drag=false});box.addEventListener('pointercancel',function(){drag=false});
var vis=true;new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(box);
function rs(){W=box.clientWidth;H=box.clientHeight;rd.setSize(W,H);cam.aspect=W/H;cam.fov=W<520?36:30;cam.updateProjectionMatrix()}addEventListener('resize',rs);rs();
var pe=tg.querySelector('i');
(function loop(now){requestAnimationFrame(loop);if(!vis)return;var dt=Math.min(.05,(now-last)/1000);last=now;
 if(!drag){if(now>hold)rot+=dt*.18;else{rot+=vel;vel*=.92}}
 K.rotation.y=Math.sin(rot)*.55-.15;
 if(now>auto&&now>hold){auto=now+3600;pick((cur+1)%ST.length)}
 if(flash>0){flash=Math.max(0,flash-dt*2.2);mStone.emissive.setRGB(flash*.35,flash*.28,flash*.15)}
 shown+=(target-shown)*Math.min(1,dt*6);pe.textContent=money(Math.round(shown/10)*10);
 rd.render(sc,cam)})(performance.now());
box.classList.add('ok');
})();
