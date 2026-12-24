const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
// videos play only while they are on screen
const vio=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:i})=>{if(i&&!calm){v.preload='auto';v.play().catch(()=>{})}else v.pause()}),{threshold:.25});
$$('video[data-auto]').forEach(v=>vio.observe(v));
// bars grow when first seen
const bio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');bio.unobserve(e.target)}}),{threshold:.35});
$$('.bars[data-grow]').forEach(b=>{if(!calm){b.classList.add('wait');bio.observe(b)}});
// keep one shared element per page so thumbnails can morph into the project page
addEventListener('pageswap',e=>{const to=e.activation?.entry?.url;if(!e.viewTransition||!to)return;const a=$$('a[data-shot]').find(a=>a.href===to&&a.getBoundingClientRect().height&&(!a.closest('.ring')||a.dataset.front));if(a){a.style.viewTransitionName='shot';e.viewTransition.finished.finally(()=>a.style.viewTransitionName='')}});
// contact form opens the visitor's own email app
$('#mail')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);location.href='mailto:shanalisolangipk@gmail.com?subject='+encodeURIComponent('Project: '+f.get('type'))+'&body='+encodeURIComponent(`Hi Shan,\n\n${f.get('msg')}\n\nBudget: ${f.get('budget')}\n\n${f.get('name')}`)});
