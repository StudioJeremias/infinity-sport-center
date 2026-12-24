{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t)=>{a.href="https://wa.me/5532998192581?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Infinity e quero saber como começar a treinar."));
$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// passar o mouse ou tocar na logo: mais uma volta no anel
const lg=$(".topo__l"),t0=performance.now(),corre=()=>{if(performance.now()-t0<3600||lg.classList.contains("de-novo"))return;lg.classList.add("de-novo");setTimeout(()=>lg.classList.remove("de-novo"),1300)};lg.onpointerenter=corre;lg.onclick=corre;
// o anel dos espaços: gira sem fim, para sempre no espaço mais perto
const im=$$(".foto img"),bt=$$(".lista button"),gira=$(".gira"),sv=$(".roda__s"),N=im.length,A=360/N;let ang=0,at=0,z=1;
const poe=(a,anima)=>{ang=a;gira.style.transition=anima&&!calmo?"":"none";gira.style.transform=`rotate(${a}deg)`};
const mostra=i=>{if(i==at&&im[i].classList.contains("on")&&$("[data-envia]").dataset.ok)return;at=i;const e=im[i];e.style.zIndex=++z;im.forEach(x=>x.classList.toggle("on",x==e));bt.forEach((b,k)=>b.setAttribute("aria-pressed",k==i));$$(".no").forEach((n,k)=>n.classList.toggle("on",k==i));
$("[data-nome]").textContent=e.dataset.n;$("[data-diz]").textContent=e.dataset.x;const l=$("[data-envia]");l.dataset.ok=1;liga(l,`Olá! Vi o site da Infinity e quero saber sobre ${e.dataset.m}. Como funciona?`)};
const vai=i=>{let d=(-i*A-ang)%360;d=((d+540)%360)-180;poe(ang+d,true);mostra(i)};
const perto=()=>((Math.round(-ang/A)%N)+N)%N;
bt.forEach((b,i)=>b.onclick=()=>vai(i));
const mira=e=>{const r=sv.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};let p=null;
gira.addEventListener("pointerdown",e=>{p={a:mira(e),s:0,i:e.target.closest(".no")?.dataset.i};sv.setPointerCapture(e.pointerId);sv.classList.add("pega");e.preventDefault()});
sv.addEventListener("pointermove",e=>{if(!p)return;const n=mira(e);let d=n-p.a;d=((d+540)%360)-180;p.a=n;p.s+=Math.abs(d);poe(ang+d,false);if(p.s>4)mostra(perto())});
const solta=()=>{if(!p)return;const q=p;p=null;sv.classList.remove("pega");gira.getBoundingClientRect();vai(q.s<4&&q.i!=null?+q.i:perto())};sv.addEventListener("pointerup",solta);sv.addEventListener("pointercancel",solta);
// no celular: gesto para o lado gira o anel, gesto para cima ou para baixo rola a página
let t0t=null,lado=null;gira.addEventListener("touchstart",e=>{t0t=e.touches[0];lado=null},{passive:true});
gira.addEventListener("touchmove",e=>{const t=e.touches[0];if(lado===null)lado=Math.abs(t.clientX-t0t.clientX)>=Math.abs(t.clientY-t0t.clientY);if(lado&&e.cancelable)e.preventDefault()},{passive:false});
mostra(0);
// horário de São João del Rei
const H={0:[9,11],1:[5,22],2:[5,22],3:[5,22],4:[5,22],5:[5,21],6:[7,12]};
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),n=+p.hour+p.minute/60,[a,f]=H[d],on=n>=a&&n<f;
const e=on?"Aberta agora":"Fechada agora",s=on?`até as ${f}h de hoje`:n<a?`abre hoje às ${a}h`:`abre amanhã às ${H[(d+1)%7][0]}h`;
document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;
$$("[data-d]").forEach(x=>x.classList.toggle("hoje",+x.dataset.d==d));$(".pont").setAttribute("transform",`rotate(${(n*15).toFixed(1)} 250 250)`)};
hora();setInterval(hora,6e4);
$$(".dias li").forEach(l=>{const g=$(`.aneis g[data-d="${l.dataset.d}"]`),m=v=>()=>{l.classList.toggle("ve",v);g.classList.toggle("ve",v)};l.onpointerenter=m(true);l.onpointerleave=m(false);g.onpointerenter=m(true);g.onpointerleave=m(false)});
// cada bloco entra uma vez
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(e.classList.contains("roda")&&!calmo){poe(-240,false);gira.getBoundingClientRect();poe(0,true)}}),{threshold:.14,rootMargin:"0px 0px -5% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-68px 0px 0px"}).observe(lg)}
