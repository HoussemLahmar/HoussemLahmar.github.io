(async()=>{
const D=await (await fetch('data/content.json')).json();
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let L=localStorage.getItem('lang')||(navigator.language||'fr').slice(0,2);if(!['fr','en'].includes(L))L='fr';
const ids=['about','skills','projects','experience','education','research','leadership','contact'];
const rows=(a,f)=>a.map(x=>`<div class="row"><div class="mono mu">${esc(x.p||'')}${x.o?'<br>'+esc(x.o):''}</div><div><h3>${esc(x[L][0])}</h3><p>${esc(x[L][1])}</p></div></div>`).join('');
function render(){
const u=D.ui[L],k=D.links;document.documentElement.lang=L;
document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
$('#nav').innerHTML=ids.map((i,n)=>`<a href="#${i}">${esc(u.nav[n])}</a>`).join('');
const cv=k.cv?`<a class="btn p" href="${esc(k.cv)}" download>${esc(u.cvBtn)}</a>`:'';
$('#app').innerHTML=`
<div class="hero"><div><p class="mono mu">${esc(u.role)}</p><h1>Houssem Eddine Lahmar</h1><p class="lead">${esc(u.lead)}</p>
<canvas id="wave" aria-hidden="true"></canvas>
<div class="cta">${cv}<a class="btn" href="${k.github}">${esc(u.ghBtn)}</a><a class="btn" href="${k.linkedin}">LinkedIn</a></div></div>
<img src="assets/photo.png" alt="Houssem Eddine Lahmar" width="480" height="600"></div>
<section id="about"><h2>${esc(u.about)}</h2><p style="max-width:46rem">${esc(u.aboutT)}</p></section>
<section id="skills"><h2>${esc(u.skills)}</h2>${D.skills.map(s=>`<div class="row"><h3>${esc(s[L])}</h3><div class="tags" style="margin:0">${s.proof.map(p=>`<span>${esc(p)}</span>`).join('')}</div></div>`).join('')}</section>
<section id="projects"><h2>${esc(u.proj)}</h2><p class="note">${esc(u.projNote)}</p><br><div class="grid">${D.projects.map(p=>`<details class="card"><summary><h3>${esc(p.name)}</h3><span class="mono mu">${esc(p.lang)}</span></summary><p>${esc(p[L])}</p><div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div><p><a href="${k.github}/${esc(p.name)}">${esc(u.open)}</a></p></details>`).join('')}</div></section>
<section id="experience"><h2>${esc(u.exp)}</h2>${rows(D.experience)}</section>
<section id="education"><h2>${esc(u.edu)}</h2>${rows(D.education)}<h3 style="margin-top:2rem">${esc(u.cert)}</h3>${D.certs.map(c=>`<div class="row"><div class="mono mu">${c[1]}</div><div>${esc(c[0])}</div></div>`).join('')}</section>
<section id="research"><h2>${esc(u.res)}</h2><p style="max-width:46rem">${esc(u.resT)}</p></section>
<section id="leadership"><h2>${esc(u.lead2)}</h2>${rows(D.leadership)}</section>
<section id="contact"><h2>${esc(u.contact)}</h2><div class="cta" style="margin:0">${k.email?`<a class="btn p" href="mailto:${esc(k.email)}">${esc(k.email)}</a>`:''}<a class="btn" href="${k.linkedin}">LinkedIn</a><a class="btn" href="${k.github}">GitHub</a>${cv}</div></section>`;
$('#foot').textContent='© '+new Date().getFullYear()+' Houssem Eddine Lahmar · '+u.foot;
wave();}
function wave(){ // signal continu puis version quantifiée : clin d'oeil à la quantification
const c=$('#wave'),x=c.getContext('2d'),w=c.width=c.clientWidth*devicePixelRatio,h=c.height=c.clientHeight*devicePixelRatio;
const f=t=>.55*Math.sin(t*2*Math.PI*3)*(.6+.4*Math.sin(t*2*Math.PI*.7)),q=v=>Math.round(v*4)/4,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let p=reduce?1:0;
(function draw(){x.clearRect(0,0,w,h);const n=Math.floor(w*p);
x.lineWidth=1.5*devicePixelRatio;x.strokeStyle='#98a6c3';x.beginPath();
for(let i=0;i<=n;i++){const y=h/2-f(i/w)*h;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke();
x.strokeStyle='#4fd1c5';x.beginPath();
for(let i=0;i<=n;i++){const y=h/2-q(f(Math.floor(i/(w/48))/48*1))*h,y2=y;i?x.lineTo(i,y2):x.moveTo(i,y2)}x.stroke();
if(p<1){p=Math.min(1,p+.012);requestAnimationFrame(draw)}})();}
document.querySelector('.lang').addEventListener('click',e=>{if(e.target.dataset.l){L=e.target.dataset.l;localStorage.setItem('lang',L);render()}});
render();
})();
