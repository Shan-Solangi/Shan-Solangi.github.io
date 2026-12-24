// The portrait is drawn from about 9,000 points. t=0 is noise, t=1 is the photo.
(()=>{const cv=$('#dust'),c=cv.getContext('2d'),dial=$('#t'),im=new Image();let P=[],W,H,D,box,t=calm?1:0,goal=1,mx=-1e4,my=-1e4,near=0,live=true,held=false;
const pal=['#14264f','#cf2437','#6f93c4','#14264f'];
const buf=document.createElement('canvas'),b=buf.getContext('2d');
function size(){D=Math.min(devicePixelRatio||1,1.75);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;buf.width=cv.width;buf.height=cv.height;
 const r=im.width/im.height,small=innerWidth<=900,h=small?H:Math.min(H*.8,W*.5/r*1.25),w=h*r;box={x:(W-w)/2+(small?0:w*.045),y:H-h+1,w,h};
 const n=small?92:124,k=document.createElement('canvas');k.width=n;k.height=Math.round(n/r);const q=k.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0,k.width,k.height);
 const d=q.getImageData(0,0,k.width,k.height).data,s=w/n;P=[];
 for(let y=0;y<k.height;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;if(d[i+3]<120)continue;const a=Math.random()*6.283,g=Math.sqrt(-2*Math.log(Math.random()+1e-6));
  P.push({x:box.x+(x+.5)*s,y:box.y+(y+.5)*s,nx:W/2+Math.cos(a)*g*W*.24,ny:H*.52+Math.sin(a)*g*H*.26,c:`rgb(${d[i]},${d[i+1]},${d[i+2]})`,p:pal[Math.random()*4|0],l:Math.random()*.35,s:s*1.08,w:Math.random()*6.283})}}
function draw(now){c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);const full=clamp((t-.86)/.14),R=Math.min(150,W*.17)*near;
 if(full<1||near>.01)for(const p of P){let e=clamp((t-p.l)/(.9-p.l));e=e*e*(3-2*e);const wob=(1-e)*7;let x=p.nx+(p.x-p.nx)*e+Math.cos(now/900+p.w)*wob,y=p.ny+(p.y-p.ny)*e+Math.sin(now/800+p.w)*wob,z=p.s*(.55+.45*e);
  if(near>.01){const dx=x-mx,dy=y-my,d=Math.hypot(dx,dy);if(d<R*1.15){const f=(1-d/(R*1.15));const o=f*f*70*near;x+=dx/(d||1)*o+Math.cos(p.w+now/300)*f*9;y+=dy/(d||1)*o+Math.sin(p.w+now/300)*f*9;z*=1-f*.5}else if(full===1)continue}
  c.fillStyle=e>.55?p.c:p.p;c.fillRect(x-z/2,y-z/2,z,z)}
 if(full>0){b.setTransform(D,0,0,D,0,0);b.globalCompositeOperation='source-over';b.clearRect(0,0,W,H);b.drawImage(im,box.x,box.y,box.w,box.h);
  if(near>.01){b.globalCompositeOperation='destination-out';const g=b.createRadialGradient(mx,my,R*.35,mx,my,R);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');b.fillStyle=g;b.fillRect(mx-R,my-R,2*R,2*R)}
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=full;c.drawImage(buf,0,0);c.globalAlpha=1}}
let want=0,last=0;function loop(now){requestAnimationFrame(loop);if(!live)return;const dt=Math.min(50,now-last)/1000;last=now;const was=t,wn=near;if(!held&&!calm)t+=(goal-t>0?Math.min(goal-t,dt*.42):0);near+=(want-near)*Math.min(1,dt*7);if(near<.005)near=0;
 if(was!==t&&!held)dial.value=t*100;if(was!==t||near||wn||t<1||loop.d){loop.d=0;draw(now)}}
im.onload=()=>{size();loop.d=1;draw(0);requestAnimationFrame(loop)};im.src='img/hero.webp';
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(cv.clientWidth!==W||cv.clientHeight!==H){size();loop.d=1}},120)});
dial.addEventListener('input',()=>{held=true;t=dial.value/100;loop.d=1});
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;want=calm?0:1});cv.addEventListener('pointerleave',()=>want=0);cv.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')want=0});
new IntersectionObserver(([e])=>{live=e.isIntersecting;last=performance.now()}).observe(cv);
// letters of the name widen near the pointer
const L=$$('.name span');if(!calm)$('.hero').addEventListener('pointermove',e=>L.forEach(l=>{const r=l.getBoundingClientRect(),d=Math.abs(e.clientX-r.left-r.width/2)/innerWidth;l.style.fontStretch=Math.round(82+clamp(1-d*3.6)*26)+'%'}));$('.hero').addEventListener('pointerleave',()=>L.forEach(l=>l.style.fontStretch=''))
})();
// projects turn past on a curve as the page scrolls
(()=>{const S=$('.reel'),A=$$('.ring a'),T=$('#ct'),X=$('#cx'),go=$('#cg'),demo=$('#cd'),pips=$$('.pips button');let cur=-1,pos=0,to=0,raf=0;
const read=()=>{const r=S.getBoundingClientRect();to=clamp(-r.top/(r.height-innerHeight))*(A.length-1);if(!raf)raf=requestAnimationFrame(tick)};
function tick(){raf=0;pos+=(to-pos)*(calm?1:.13);if(Math.abs(to-pos)<.001)pos=to;const w=A[0].offsetWidth;
 A.forEach((a,i)=>{const o=i-pos,k=Math.abs(o);a.style.transform=`translate(-50%,-50%) translate3d(${o*w*.86}px,${k*k*10}px,${-k*330}px) rotateY(${clamp(-o*34,-62,62)}deg)`;a.style.setProperty('--dim',clamp(k*.55,0,.8));a.style.zIndex=50-Math.round(k*10);a.style.visibility=k>2.3?'hidden':''});
 const n=Math.round(pos);if(n!==cur){cur=n;A.forEach((a,i)=>{const v=$('video',a);a.tabIndex=i===n?0:-1;if(i===n){a.dataset.front=1;if(v&&!calm){v.play().catch(()=>{})}}else{delete a.dataset.front;v?.pause()}});
  const d=A[n].dataset;T.textContent=d.t;X.textContent=d.x;go.href=A[n].href;demo.href=d.d;demo.textContent=d.l;pips.forEach((p,i)=>p.setAttribute('aria-current',i===n))}
 if(pos!==to)raf=requestAnimationFrame(tick)}
const jump=i=>{const r=S.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-innerHeight)*i/(A.length-1),behavior:calm?'auto':'smooth'})};
pips.forEach((p,i)=>p.onclick=()=>jump(i));A.forEach((a,i)=>a.addEventListener('click',e=>{if(i!==cur){e.preventDefault();jump(i)}}));
addEventListener('scroll',read,{passive:true});addEventListener('resize',read);read();pos=to;tick()})();
// a small network joins what a visitor needs to the right service
(()=>{const cv=$('#wires'),B=$$('.net button'),A=$$('.net .ans a'),c=cv.getContext('2d');let W,H,D,N,on=0,t0=0,vis=false;
const route=B.map(b=>+b.dataset.to);
function size(){D=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;const r=cv.getBoundingClientRect(),mid=e=>{const q=e.getBoundingClientRect();return q.top+q.height/2-r.top};
 N=[B.map(b=>({x:0,y:mid(b)})),...[7,8,7].map((n,k)=>Array.from({length:n},(_,i)=>({x:W*(k+1)/4,y:H*(i+.5)/n}))),A.map(a=>({x:W,y:mid(a)}))]}
const amt=(l,i,j)=>{const a=l===0?on:-1;const h=Math.sin((l+1)*91.7+i*37.3+j*17.9+on*53.1)*43758.5;const r=h-Math.floor(h);if(l===0)return i===on?.35+.65*r:0;if(l===3)return j===route[on]?.35+.65*r:0;return r>.6?r:0};
function draw(now){if(vis)requestAnimationFrame(draw);if(!W)return;const p=calm?9:(now-t0)/330;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
 for(let l=0;l<4;l++)N[l].forEach((a,i)=>N[l+1].forEach((b,j)=>{const v=amt(l,i,j),g=clamp(p-l);c.strokeStyle='#b7c4d6';c.lineWidth=.7;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
  if(v&&g){const x=a.x+(b.x-a.x)*g,y=a.y+(b.y-a.y)*g;c.strokeStyle=l===3?'#cf2437':'#14264f';c.lineWidth=v*(l===3?3.4:2.2);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(x,y);c.stroke();
   if(!calm&&p>4){const k=(now/1500+i*.13+j*.21)%1;c.fillStyle='#cf2437';c.beginPath();c.arc(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,2.6,0,7);c.fill()}}}));
 for(let l=1;l<4;l++)N[l].forEach((a,i)=>{const lit=p>l;const h=Math.abs(Math.sin(l*12.9+i*78.2+on*31.7));c.fillStyle='#f7f9fc';c.strokeStyle='#14264f';c.lineWidth=2;c.beginPath();c.arc(a.x,a.y,9,0,7);c.fill();c.stroke();if(lit){c.fillStyle='#14264f';c.beginPath();c.arc(a.x,a.y,8*h,0,7);c.fill()}});
 A.forEach((a,i)=>a.classList.toggle('on',i===route[on]&&(p>3.8||!W)))}
const set=i=>{if(i===on&&t0)return;on=i;t0=performance.now();B.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));A.forEach((a,j)=>a.classList.toggle('on',(!cv.clientWidth||calm)&&j===route[i]));if(calm&&W)draw(0)};
B.forEach((b,i)=>{b.onclick=()=>set(i);b.onpointerenter=e=>{if(e.pointerType==='mouse')set(i)}});
new IntersectionObserver(([e])=>{const was=vis;vis=e.isIntersecting;if(vis&&!was){if(!W)size();t0=performance.now();requestAnimationFrame(draw)}},{threshold:.2}).observe(cv);
addEventListener('resize',()=>{if(cv.clientWidth)size()});set(0)})();
