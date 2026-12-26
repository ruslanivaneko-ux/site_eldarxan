const IMG=['images/cappuccino.webp','images/latte.webp','images/raf.webp','images/room.webp'],$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
all('[data-i]').forEach(e=>e.src=IMG[e.dataset.i]);
const D=[['CAPPUCCINO','Плотный эспрессо и бархатная молочная пена.','320 ₽'],['LATTE','Мягкий вкус: больше молока, тонкий слой пены.','350 ₽'],['RAF','Эспрессо, сливки и ванильный сахар, взбитые вместе.','390 ₽']];
const info=$('#info'),cups=all('#stage img');let c=0,busy=false;
const text=i=>info.innerHTML=`<h3>${D[i][0]}</h3><p>${D[i][1]}</p><b>${D[i][2]}</b>`;text(0);
async function go(d){if(busy)return;busy=true;
const n=(c+d+3)%3,a=cups[c],b=cups[n],o={duration:calm?1:600,easing:'cubic-bezier(.76,0,.18,1)',fill:'both'},x=v=>calm?'none':v;
b.classList.add('on');
const arc=(side,turn)=>Array.from({length:13},(_,k)=>{const p=k/12,q=p*Math.PI/2;return{transform:calm?'none':`translate(${side*Math.sin(q)*85}%,${-(1-Math.cos(q))*55}%) rotate(${side*turn*p}deg) scale(${1-.55*p})`,opacity:1-p*p}});
const A=a.animate(arc(-d,50),o),B=b.animate(arc(d,50).reverse(),o);
const half={duration:o.duration/2,fill:'forwards',easing:'ease'};
await info.animate([{opacity:1,transform:'none'},{opacity:0,transform:x(`translateX(${-d*30}px)`)}],half).finished;
text(n);info.animate([{opacity:0,transform:x(`translateX(${d*30}px)`)},{opacity:1,transform:'none'}],half);
await B.finished;a.classList.remove('on');A.cancel();B.cancel();c=n;busy=false}
$('#next').onclick=()=>go(1);$('#prev').onclick=()=>go(-1);
addEventListener('keydown',e=>{if(scrollY<300){if(e.key=='ArrowRight')go(1);if(e.key=='ArrowLeft')go(-1)}});
let sx;$('#stage').onpointerdown=e=>sx=e.clientX;$('#stage').onpointerup=e=>{const d=e.clientX-sx;if(Math.abs(d)>40)go(d<0?1:-1)};
const M={'Кофе':[['Капучино','Эспрессо и бархатная пена',320,0],['Латте','Нежный и молочный',350,1],['Раф','Сливки и ваниль',390,2]],
'Чай':[['Сенча','Свежий зелёный чай',290],['Эрл Грей','Чёрный чай с бергамотом',290],['Облепиховый','С мёдом и апельсином',340]],
'Авторские напитки':[['Раф «Лаванда»','Сливочный, с цветочной нотой',430,2],['Латте «Солёная карамель»','Домашняя карамель и морская соль',420,1],['Капучино «Апельсин»','Цедра и пряности',390,0]],
'Десерты':[['Тирамису','Маскарпоне и эспрессо',450],['Чизкейк','С ягодным соусом',420],['Шоколадный брауни','С шоколадной глазурью',400],['Эклеры','С шоколадом и орехом',380]]};
function menu(k){$('#cards').innerHTML=M[k].map(([n,t,p])=>`<article class="card text"><div><h3>${n}</h3><b>${p} ₽</b></div><p>${t}</p></article>`).join('');
all('#tabs button').forEach(b=>{b.classList.toggle('on',b.textContent==k);b.setAttribute('aria-pressed',b.textContent==k)});
if(!calm)$('#cards').animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],500)}
Object.keys(M).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>menu(k);$('#tabs').append(b)});menu('Кофе');
const nav=$('nav'),bg=$('#burger'),set=v=>{bg.setAttribute('aria-expanded',v);if(v){nav.classList.add('open');return}if(!nav.classList.contains('open')||nav.dataset.closing)return;if(calm){nav.classList.remove('open');return}nav.dataset.closing=1;const run=[...nav.children].reverse().map((l,i)=>l.animate([{opacity:1,translate:'0 0'},{opacity:0,translate:'-24px 0'}],{duration:320,delay:i*60,easing:'ease-in',fill:'forwards'}));const p=nav.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:380,delay:380,easing:'cubic-bezier(.76,0,.18,1)',fill:'forwards'});p.onfinish=()=>{nav.classList.remove('open');delete nav.dataset.closing;p.cancel();run.forEach(a=>a.cancel())}};
bg.onclick=()=>set(!nav.classList.contains('open'));nav.onclick=()=>set(false);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.1});all('.rv').forEach(e=>io.observe(e));
if(!calm)addEventListener('scroll',()=>all('[data-par]').forEach(e=>{const r=e.parentNode.getBoundingClientRect();e.style.setProperty('--y',(r.top+r.height/2-innerHeight/2)*-.06+'px')}),{passive:true});

addEventListener('pointerdown',e=>{const b=e.target.closest('button,nav a,footer a,.logo');if(!b||calm)return;const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='rip';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';b.append(s);setTimeout(()=>s.remove(),600)});
const DS=[["Тирамису", 450, "images/tiramisu.webp"], ["Чизкейк", 420, "images/cheesecake.webp"], ["Шоколадный брауни", 400, "images/brownie.webp"], ["Эклеры", 380, "images/eclairs.webp"]];
$('#dlist').innerHTML=DS.map(([n,p,src])=>`<article class="dc"><div><img src="${src}" alt="${n}"><p><span>${n}</span><b>${p} ₽</b><button class="add" data-n="${n}" data-p="${p}">Добавить</button></p></div></article>`).join('');
const dio=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.2});
function route(h){const d=h=='#desserts';$('main').hidden=$('footer').hidden=d;$('#desserts').hidden=!d;all('.dc').forEach(x=>{x.classList.remove('in');dio.unobserve(x)});
if(d){scrollTo({top:0,behavior:'instant'});setTimeout(()=>all('.dc').forEach(x=>dio.observe(x)),80)}else if(/^#[a-z]+$/.test(h))$(h)?.scrollIntoView({behavior:calm?'auto':'smooth'})}
all('a[href^="#"]').forEach(l=>l.addEventListener('click',e=>{e.preventDefault();const h=l.getAttribute('href');location.hash==h?route(h):location.hash=h}));
addEventListener('hashchange',()=>route(location.hash));if(location.hash)route(location.hash);
let cart={};try{cart=JSON.parse(localStorage.getItem('cart'))||{}}catch(e){}
const panel=$('#cart'),open=v=>{panel.classList.toggle('open',v);panel.inert=!v};
function draw(){const a=Object.entries(cart);$('#count').textContent=a.reduce((s,[,v])=>s+v[1],0);
$('#items').innerHTML=a.map(([n,[p,q]])=>`<div class="it"><span>${n}<br><small>${p*q} ₽</small></span><button data-q="-1" data-k="${n}" aria-label="Убрать">−</button>${q}<button data-q="1" data-k="${n}" aria-label="Ещё">+</button></div>`).join('')||'<p>Пока пусто</p>';
$('#total').textContent='Итого: '+a.reduce((s,[,[p,q]])=>s+p*q,0)+' ₽';$('#order').disabled=!a.length;try{localStorage.setItem('cart',JSON.stringify(cart))}catch(e){}}
function add(n,p,q=1){const x=cart[n]||[p,0];x[1]+=q;x[1]>0?cart[n]=x:delete cart[n];$('#msg').textContent='';draw()}
const bump=()=>calm||$('#cartbtn').animate([{scale:1},{scale:1.35},{scale:1}],{duration:400});
function addCup(){if(busy)return;const n=['Капучино','Латте','Раф'][c];add(n,[320,350,390][c]);
if(calm)return;const img=cups[c],r=img.getBoundingClientRect(),to=$('#cartbtn').getBoundingClientRect(),f=img.cloneNode();f.className='fly';
Object.assign(f.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',visibility:'visible',animation:'none'});document.body.append(f);
const dx=to.left+to.width/2-r.left-r.width/2,dy=to.top+to.height/2-r.top-r.height/2;
f.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.3}px,${dy*.6-40}px) scale(.55) rotate(-8deg)`,opacity:1},{transform:`translate(${dx}px,${dy}px) scale(.05)`,opacity:.3}],{duration:750,easing:'ease-in-out'}).onfinish=()=>{f.remove();bump()}}
$('#stage').onpointerup=e=>{const d=e.clientX-sx;if(Math.abs(d)>40)go(d<0?1:-1);else if(Math.abs(d)<10)addCup()};
$('#stage').onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();addCup()}};
$('#dlist').onclick=e=>{const b=e.target.closest('.add');if(b){add(b.dataset.n,+b.dataset.p);bump()}};
$('#items').onclick=e=>{const b=e.target.closest('[data-q]');if(b)add(b.dataset.k,0,+b.dataset.q)};
$('#cartbtn').onclick=()=>open(true);$('#close').onclick=()=>open(false);addEventListener('keydown',e=>e.key=='Escape'&&open(false));
$('#order').onclick=()=>{cart={};draw();$('#msg').textContent='Спасибо! Это демо: заказ никуда не отправляется.'};draw();
all('.ar').forEach(b=>b.addEventListener('click',()=>calm||b.animate([{rotate:'0deg'},{rotate:(b.id=='next'?360:-360)+'deg'}],{duration:700,easing:'cubic-bezier(.3,1.4,.5,1)'})));
