(async()=>{
const D=await (await fetch('data/content.json')).json();
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let L=localStorage.getItem('lang')||(navigator.language||'fr').slice(0,2);if(!['fr','en'].includes(L))L='fr';
const T=x=>esc(typeof x==='string'?x:x[L]),ids=['about','skills','projects','experience','education','research','leadership','contact'];
const rows=a=>a.map(x=>`<div class="row"><div class="mono mu">${esc(x.p)}${x.o?'<br>'+T(x.o):''}</div><div><h3>${T(x.r)}</h3>${x.d?`<p>${T(x.d)}</p>`:''}</div></div>`).join('');
const tags=s=>`<div class="tags">${s.split(' · ').map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
const card=(p,u,g)=>`<details class="card"><summary><h3>${T(p.name)}</h3><span class="mono mu">${esc(p.period||'')}${p.period?' · ':''}${T(p.type)}</span></summary><p>${T(p.d)}</p>${tags(p.tech)}${p.repo?`<p><a href="${g}/${esc(p.repo)}">${esc(u.open)}</a></p>`:''}</details>`;
function render(){
const u=D.ui[L],k=D.links,r=D.research;document.documentElement.lang=L;
document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
$('#nav').innerHTML=ids.map((i,n)=>`<a href="#${i}">${esc(u.nav[n])}</a>`).join('');
const cv=k.cv?`<a class="btn p" href="${esc(k.cv)}" download>${esc(u.cvBtn)}</a>`:'';
const f=D.featured;
$('#app').innerHTML=`
<div class="hero"><div><p class="mono mu">${esc(u.role)}</p><h1>Houssem Eddine Lahmar</h1><p class="mono" style="color:var(--ac)">${esc(u.title)}</p><p class="lead">${esc(u.lead)}</p>
<canvas id="wave" aria-hidden="true"></canvas><p class="mono mu">« ${T(D.motto)} »</p>
<div class="cta">${cv}<a class="btn p" href="#contact">Contact</a><a class="btn" href="${k.github}">GitHub</a><a class="btn" href="${k.linkedin}">LinkedIn</a></div></div>
<img src="assets/photo.png" alt="Houssem Eddine Lahmar" width="480" height="600"></div>
<section id="about"><h2>${esc(u.about)}</h2>${u.aboutT.map(t=>`<p style="max-width:46rem">${esc(t)}</p>`).join('')}<p class="mu">${esc(u.langsT)} : ${T(D.langs)}</p></section>
<section id="skills"><h2>${esc(u.skills)}</h2>${D.levels.map(l=>`<div class="row"><h3>${T(l)}</h3><p style="margin:0">${T(l.items)}</p></div>`).join('')}
<h3 style="margin:2rem 0 .5rem">${esc(u.tools)}</h3>${D.tools.map(t=>`<div class="row"><div class="mono mu">${esc(t[0])}</div>${tags(t[1])}</div>`).join('')}</section>
<section id="projects"><h2>${esc(u.proj)}</h2><p class="note">${esc(u.projNote)}</p>
<div class="feat"><p class="mono mu">${esc(u.feat)} · ${esc(f.period)}</p><h3>${T(f.name)}</h3><p>${T(f.goal)}</p><ul>${f.points.map(p=>`<li>${T(p)}</li>`).join('')}</ul>${tags(f.tech)}</div>
<div class="grid">${D.projects.map(p=>card(p,u,k.github)).join('')}</div>
<h3 style="margin:2rem 0 .5rem">${esc(u.others)}</h3>${D.others.map(o=>`<div class="row"><h3>${esc(o[0])}</h3><p style="margin:0">${T(o[1])} · <span class="mono mu">${esc(o[2])}</span></p></div>`).join('')}</section>
<section id="experience"><h2>${esc(u.exp)}</h2>${rows(D.experience)}</section>
<section id="education"><h2>${esc(u.edu)}</h2>${rows(D.education)}<h3 style="margin-top:2rem">${esc(u.cert)}</h3>${D.certs.map(c=>`<div class="row"><div class="mono mu">${c[1]}</div><div>${esc(c[0])}</div></div>`).join('')}</section>
<section id="research"><h2>${esc(u.res)}</h2><h3 style="max-width:44rem">${T(r.title)}</h3><p class="mono mu">LARA · ENIT · 2026 – 2029${D.showSupervision?'<br>'+T(D.supervision):''}</p>
<p style="max-width:46rem">${T(r.ctx)}</p><h3 style="margin-top:1.5rem">${esc(u.axes)}</h3><ul>${r.axes.map(a=>`<li>${T(a)}</li>`).join('')}</ul>
<h3>${esc(u.flow)}</h3><p class="mono">${esc(r.flow)}</p><h3>${esc(u.plat)}</h3>${tags(r.platforms)}
<h3 style="margin-top:1.5rem">${esc(u.tg)}</h3><p class="note">${esc(u.tgNote)}</p><table class="tbl">${r.targets.map(t=>`<tr><td>${T(t[0])}</td><td class="mono">${T(t[1])}</td></tr>`).join('')}</table></section>
<section id="leadership"><h2>${esc(u.lead2)}</h2>${rows(D.leadership)}</section>
<section id="contact"><h2>${esc(u.contact)}</h2>${k.emails.map(e=>`<div class="row"><div class="mono mu">${esc(e[0])}</div><div><a href="mailto:${esc(e[1])}">${esc(e[1])}</a> <button class="cp" data-m="${esc(e[1])}">${esc(u.copy)}</button></div></div>`).join('')}
<div class="cta"><a class="btn" href="${k.linkedin}">LinkedIn</a><a class="btn" href="${k.github}">GitHub</a>${cv}</div></section>`;
$('#foot').textContent='© '+new Date().getFullYear()+' Houssem Eddine Lahmar · '+u.foot;
document.querySelectorAll('.cp').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.m);b.textContent=u.copied}catch(e){}});
wave();}
function wave(){
const c=$('#wave'),x=c.getContext('2d'),w=c.width=c.clientWidth*devicePixelRatio,h=c.height=c.clientHeight*devicePixelRatio;
const f=t=>.55*Math.sin(t*2*Math.PI*3)*(.6+.4*Math.sin(t*2*Math.PI*.7)),q=v=>Math.round(v*4)/4,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let p=reduce?1:0;
(function draw(){x.clearRect(0,0,w,h);const n=Math.floor(w*p);
x.lineWidth=1.5*devicePixelRatio;x.strokeStyle='#98a6c3';x.beginPath();
for(let i=0;i<=n;i++){const y=h/2-f(i/w)*h;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke();
x.strokeStyle='#4fd1c5';x.beginPath();
for(let i=0;i<=n;i++){const y=h/2-q(f(Math.floor(i/(w/48))/48))*h;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke();
if(p<1){p=Math.min(1,p+.012);requestAnimationFrame(draw)}})();}
document.querySelector('.lang').addEventListener('click',e=>{if(e.target.dataset.l){L=e.target.dataset.l;localStorage.setItem('lang',L);render()}});
render();
})();
