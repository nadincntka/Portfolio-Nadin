const $=s=>document.querySelector(s),I={
 "m0": "assets/img/f1-01.webp",
 "m1": "assets/img/f1-02.webp",
 "m2": "assets/img/f1-03.webp",
 "m3": "assets/img/f1-04.webp",
 "m4": "assets/img/f1-05.webp",
 "m5": "assets/img/f1-06.webp",
 "m6": "assets/img/f1-07.webp",
 "m7": "assets/img/f1-08.webp",
 "c38": "assets/img/cultura-38.webp",
 "c2": "assets/img/cultura-02.webp",
 "c3": "assets/img/cultura-03.webp",
 "c11": "assets/img/cultura-11.webp",
 "c19": "assets/img/cultura-19.webp",
 "c20": "assets/img/cultura-20.webp",
 "c21": "assets/img/cultura-21.webp",
 "c29": "assets/img/cultura-29.webp",
 "b0": "assets/img/bazzle-set-1.webp",
 "b1": "assets/img/bazzle-set-2.webp",
 "b2": "assets/img/bazzle-set-3.webp",
 "k0": "assets/img/bazzle-kotak-1.webp",
 "k1": "assets/img/bazzle-kotak-2.webp",
 "k2": "assets/img/bazzle-kotak-3.webp",
 "k3": "assets/img/bazzle-kotak-4.webp",
 "k4": "assets/img/bazzle-kotak-5.webp",
 "k5": "assets/img/bazzle-kotak-6.webp",
 "k6": "assets/img/bazzle-kotak-7.webp",
 "k7": "assets/img/bazzle-kotak-8.webp",
 "die1": "assets/img/risol-kemasan-1.webp",
 "die2": "assets/img/risol-kemasan-2.webp",
 "logo": "assets/img/risol-logo.webp",
 "nlogo": "assets/img/nyamin-logo.webp",
 "risol": "assets/img/risol-produk.webp",
 "bh": "assets/img/nyamin-banner-horizontal.webp",
 "bv": "assets/img/nyamin-banner-vertikal.webp",
 "g0": "assets/img/gojek-1.webp",
 "g1": "assets/img/gojek-2.webp",
 "g2": "assets/img/gojek-3.webp",
 "g3": "assets/img/gojek-4.webp",
 "g4": "assets/img/gojek-5.webp",
 "g5": "assets/img/gojek-6.webp",
 "g6": "assets/img/gojek-7.webp",
 "p0": "assets/img/poster-who-i-am.webp",
 "p1": "assets/img/poster-through-my-lens.webp",
 "p2": "assets/img/poster-sustainable.webp",
 "p3": "assets/img/poster-green-trends.webp",
 "p4": "assets/img/poster-go-green.webp",
 "p5": "assets/img/poster-generation.webp",
 "p6": "assets/img/poster-maulid.webp"
};
document.querySelectorAll('.nav').forEach(n=>n.innerHTML='<a class="home" href="#home">Home</a><div><a href="#profile">Profile</a><a href="#work">Work</a><a href="#contact">Contact</a></div>');
$('#xp').innerHTML=[[2024,'Participant Artist','Posko Visual Exhibition'],[2025,'Event Division','KOPPI<br>(Komunitas Photography Polimedia Medan)'],[2026,'Publication','Sport of Polimedia Medan'],[2026,'Publication','Dinamika Exhibition'],[2026,'Display Division','Dinamika Exhibition']].map(a=>`<span>${a[0]}</span><b>${a[1]}<br><i>${a[2]}</i></b>`).join('');
$('.rows').innerHTML=[['BRANDING','branding'],['EDITORIAL','editorial'],['POSTER','poster'],['UI/UX','cultura'],['3D','3d']].map(a=>`<a href="#${a[1]}">${a[0]}<span aria-hidden="true">→</span></a>`).join('');
const img=(k,c,a,s='')=>`<img class="${c}" src="${I[k]}" alt="${a}" style="${s}">`,p=(...t)=>t.map(x=>`<p>${x}</p>`).join('');
const L={b:[['branding','Bazzle'],['risol','Risol Ibu'],['nyam','Nyam’in Ajahhh']],e:[['editorial','F1 Magazine']],p:[['poster','Poster Collection']],u:[['cultura','Cultura Photobooth'],['gojek','Gojek UI Clone']],d:[['3d','Beverage Can'],['candy','3D Candy'],['stage','Outdoor Talkshow Stage']]};
let slide=0;const car=['b0','b2','b1'];
const P={
branding:['b','#fffefb',p('Bazzle is a math-based battle puzzle game for elementary school students. Players compete to solve math problems and complete the puzzle, turning math practice into a fun challenge.','The design uses bright, contrasting colors, simple shapes, and large, readable type to suit children. Each player or team can be identified by color, while a clear layout helps them read the problems and match the puzzle pieces easily.'),()=>`<div class="hs mag bz">${['b0','b2','b1',...[0,1,2,3,4,5,6,7].map(i=>'k'+i)].map(k=>img(k,'','Bazzle packaging')).join('')}</div><button class="nxt" data-puz aria-label="Play the Bazzle puzzle">›</button>`],
risol:['b','#fffefb',p('Risol Ibu is a homemade-style risol product with the tagline “Hangatnya Dapur Rumah.” This project aims to introduce the product as a familiar snack to share with family and friends.','The design uses illustrations and warm colors to create a homey, appetizing impression. The product name and risol are the main focus, supported by readable text and a consistent visual style that makes the brand easy to recognize.'),()=>`<div class="hs rsl"><div class="fs">${img('logo','','Logo Risol Ibu')}${img('risol','','Risol Ibu product')}</div><div class="fs"><img src="assets/img/risol-foto-4.webp" alt="Risol Ibu photo with the box open"></div><div class="fs"><img src="assets/img/risol-foto-3.webp" alt="Risol Ibu photo from above"></div></div><p class="tip">Swipe to see more photos · click a photo to see the packaging</p>`],
nyam:['b','#fffefb',p('Nyam’in Ajahhh is a small food business serving tasty chicken dishes. This design project aims to introduce the business and strengthen its identity so that customers can recognize it more easily.','The design uses bright colors, expressive typography, and simple chicken-themed graphics create an appetizing and friendly impression, applied consistently across its media.'),()=>`<div class="comp ny">${img('bh','','Banner horizontal','left:-2.6%;top:39.1%;width:77.8%')}${img('bv','','Banner vertikal','left:62%;top:1.1%;width:56.1%')}${img('nlogo','','Logo Nyam’in Ajahhh','left:15.5%;top:0;width:29.7%')}</div>`],
editorial:['e','#fffefb',p('This magazine is a beginner-friendly guide to Formula 1. It introduces the teams, drivers, circuits, race weekend format, flags, tyre types, and basic rules, helping new fans understand and enjoy the sport.','The design uses a dark theme of black, blue, and red to reflect the speed and intensity of racing. Bold typography, photographs, infographics, and a clear grid keep the content dynamic and easy to read.'),()=>`<div class="hs mag">${[0,1,2,3,4,5,6,7].map(i=>img('m'+i,'','F1 magazine page '+(i+1))).join('')}</div><button class="nxt" data-mag aria-label="Open the magazine flipbook">›</button>`],
poster:['p','#262626',p('This collection features posters created for various purposes, including design competitions, exhibition participation, and college assignments.'),()=>`<div class="col">${[[2,1,2,154,192],[3,115,39,154,192],[4,202,8,156,195],[1,308,62,124,155],[0,0,198,138,195],[5,152,219,128,181],[6,293,214,115,163]].map(([i,x,y,w,hh])=>`<img src="${I['p'+i]}" alt="Poster ${i+1}" ${POP[i]?`data-pop="${POP[i]}" tabindex="0" role="button"`:''} style="left:${x/4.36}%;top:${y/4.02}%;width:${w/4.36}%;height:${hh/4.02}%">`).join('')}</div>`],
cultura:['u','#d8d8d5',p('Cultura is a web photobooth whose design combines traditional ornaments from the eight native ethnic groups of North Sumatra in a modern style. The ornaments are simplified and applied to the interface and photo frames, giving each ethnic group a distinct identity while keeping the overall look consistent. A clean layout and simple navigation make the website easy to use.'),()=>`<button class="web" data-web aria-label="Open the Cultura website">${img('c38','lap','Cultura website preview')}<span>Click to try the website</span></button>`],
gojek:['u','#d8d8d5',p('This project is a group college assignment completed by Nadin Cantika, Atta Mahira, and Lumban Tobing Michael Jazz, recreating the user interface of the Gojek app. Together, we aimed to practice our UI design skills by studying its layout, visual hierarchy, icons, color use, and component consistency.'),()=>`<div class="hs">${[0,1,2,3,4,5,6].map(i=>img('g'+i,'','Gojek screen '+(i+1))).join('')}</div><button class="web" data-gojek><span>Click to try the app</span></button>`],
'3d':['d','#262626',p('This project is a 3D model of a beverage can made for a college assignment. The process includes modeling the can’s shape, applying the label design, and setting the materials to resemble a metal surface. Lighting and rendering are used to present the product clearly and realistically.'),()=>`<video class="v3d" src="assets/video/can.mp4" aria-label="Video 3D Beverage Can" controls autoplay muted loop playsinline></video>`],
candy:['d','#262626',p('This project is a 3D model of candy made for a college assignment. It focuses on creating the candy’s shape and applying suitable colors and textures. The materials and lighting are adjusted to make the product look appealing and show its details.'),()=>`<video class="v3d" src="assets/video/candy.mp4" aria-label="Video 3D Candy" controls autoplay muted loop playsinline></video>`],
stage:['d','#262626',p('3D stage design for an outdoor talk show, made for a college assignment. It includes the stage area, seating, backdrop, and lighting. The layout is designed to provide comfort for the speakers and a clear view for the audience.'),()=>`<iframe class="v3d" src="https://www.youtube-nocookie.com/embed/-rFHOeFRdSI?start=60&autoplay=1&mute=1&rel=0" title="Video Outdoor Talkshow Stage" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`]};
let last=0,cur='';const FIGMA='https://www.figma.com/proto/12iTwpU3zhiYjzy36lLFLV/Prototype-Gojek?node-id=9-5374&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=21%3A6048';const SITE='https://nadincntka.github.io/Cultura/';
const POP=['who','lens','mbloc','mbloc','mbloc','gen','maulid'],SHOW={mbloc:[[2,3,4],'M Bloc Design Week 2024'],lens:[[1],'Poster Competition Dimensi Exhibition 2024'],gen:[[5],'Poster Competition Dies Natalis Polimedia Medan 2025'],maulid:[[6],'Poster Competition IMIP (Ikatan Mahasiswa Islam Polimedia) 2025'],who:[[0],'Participant Posko Visual Exhibition 2024']};
function pop(k){const[a,c]=SHOW[k];open(`<div class="pops">${a.map(i=>`<img src="${I['p'+i]}" alt="">`).join('')}</div><p>${c}</p>`)}
function route(){const h=location.hash.slice(1)||'home',d=P[h];close();
 if(d){if(!cur)last=scrollY;cur=h;slide=0;const[g,bg,t,r]=d,dark=bg=='#262626';$('#main').style.display='none';const s=$('#proj');s.style.display='grid';s.className=g=='p'?'poster':g=='d'?'d3':'';s.style.setProperty('--bg',bg);s.style.setProperty('--fg',dark?'#fff':'#222');
  $('.side').innerHTML=`<ul>${L[g].map(a=>`<li><a href="#${a[0]}" ${a[0]==h?'aria-current="page"':''}>${a[1]}</a></li>`).join('')}</ul>${t}`;$('.stage').innerHTML=r?r():'<div class="video">Video</div>';$('.stage').scrollTop=0;$('.side').scrollTop=0;scrollTo({top:0,behavior:'instant'})}
 else{const was=cur;cur='';$('.stage').innerHTML='';$('#proj').style.display='none';$('#main').style.display='';
  if(h=='home')scrollTo({top:0,behavior:was?'instant':'smooth'});else document.getElementById(h)?.scrollIntoView({behavior:was?'instant':'smooth'})}}
function open(h){const o=$('#ov');o.innerHTML=h;o.classList.add('on');o.focus()}function close(){const o=$('#ov');o.classList.remove('on');o.innerHTML=''}
document.addEventListener('click',e=>{const t=e.target,a=t.closest('a[href^="#"]');if(a){if(a.hash==location.hash){e.preventDefault();route()}return}
 if(t.closest('[data-puz]')||t.closest('[data-r]')){const r=t.closest('[data-r]')?.dataset.r;if(r)set=r;return puzzle()}if(t.closest('.pz')){if(t.matches('.pz')&&!geserKlik(e))close();return}
 if(t.matches('.fs img')&&Math.hypot(e.clientX-tekan[0],e.clientY-tekan[1])<6)return open(`<div class="kms"><img src="assets/img/risol-kemasan-1.webp" alt="Lunch box packaging design"><img src="assets/img/risol-kemasan-2.webp" alt="Pillow box packaging design"></div>`);
 if(t.closest('[data-mag]'))return book();if(t.closest('.fb')){const r=t.closest('.fb').getBoundingClientRect(),a=e.clientX>r.left+r.width/2?1:-1;return (leaf==0&&a<0)||(leaf==8&&a>0)?close():flip(a)}
 if(t.closest('#ov')){if(!t.closest('.lt,.ph,.kms img,.boxes img')&&!geserKlik(e))close();return}const b=t.closest('[data-d]');if(b){if(slide==2&&b.dataset.d=='1')return open(`<div class="boxes">${[[64.6,55.9,15.5],[63.5,16.8,17.8],[82.7,42,15],[39.1,67.2,22.6],[28.4,16.8,15.7],[6.8,23.4,16],[44.4,28.3,15],[15.8,55.1,22.7]].map((a,i)=>img('k'+i,'','Bazzle box',`--x:${a[0]}%;--y:${a[1]}%;--w:${a[2]}%`)).join('')}</div>`);slide+=+b.dataset.d;$('.car img').src=I[car[slide]];return arrows()}
 if(t.closest('[data-gojek]')){open(`<div class="ph">${img('g0','','')}<div class="pv"><p>Loading prototype…<br>please wait</p><iframe src="https://embed.figma.com/proto/12iTwpU3zhiYjzy36lLFLV/Prototype-Gojek?node-id=9-5374&starting-point-node-id=21%3A6048&page-id=0%3A1&scaling=contain&content-scaling=fixed&hide-ui=1&device-frame=false&embed-host=portfolio" title="Gojek prototype" allowfullscreen></iframe></div></div>`);const t2=$('.pv p');$('.pv iframe').onload=()=>setTimeout(()=>t2.remove(),6000);return}if(t.closest('[data-web]')){open(`<div class="lt">${img('c38','','')}<div class="scr"><iframe src="${SITE}" title="Cultura website" allow="camera; microphone; fullscreen"></iframe></div></div>`);return fit()}const q=t.closest('[data-pop]');if(q&&!moved)return pop(q.dataset.pop);});
let drag,moved,z=1,pan,lock=0;
document.addEventListener('wheel',e=>{const s=e.target.closest('.stage')?.querySelector('.hs');if(!s||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;e.preventDefault();if(Date.now()<lock)return;lock=Date.now()+350;s.scrollBy({left:Math.sign(e.deltaY)*(s.firstElementChild.offsetWidth+s.clientWidth*.02),behavior:'smooth'})},{passive:false});
document.addEventListener('pointerdown',e=>{const s=e.target.closest('.hs');if(s&&!e.target.closest('.drag')&&e.pointerType=='mouse'){e.preventDefault();pan={s,x:e.clientX,l:s.scrollLeft};s.style.scrollSnapType='none'}});
document.addEventListener('pointermove',e=>{if(pan)pan.s.scrollLeft=pan.l+pan.x-e.clientX});
document.addEventListener('pointerup',()=>{if(pan){pan.s.style.scrollSnapType='';pan=null}});
document.addEventListener('pointerdown',e=>{const b=e.target;if(!b.matches('.boxes img,.comp .drag,.col img'))return;e.preventDefault();b.setPointerCapture(e.pointerId);b.style.zIndex=++z;const r=b.getBoundingClientRect();moved=false;drag={b,x:e.clientX,y:e.clientY,dx:e.clientX-r.left,dy:e.clientY-r.top}});
document.addEventListener('pointermove',e=>{if(!drag)return;const{b,dx,dy}=drag;if(!moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;moved=true;const p=b.parentNode.getBoundingClientRect();const a=(b.closest('.stage')||$('#ov')).getBoundingClientRect(),cl=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));b.style.left=cl(e.clientX-dx,a.left,a.right-b.offsetWidth)-p.left+'px';b.style.top=cl(e.clientY-dy,a.top,a.bottom-b.offsetHeight)-p.top+'px'});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>drag=null));
function arrows(){const b=document.querySelectorAll('[data-d]');if(b[0]){b[0].style.visibility=slide?'':'hidden';b[1].style.visibility=''}}
addEventListener('keydown',e=>{if(e.key=='Escape')close();if(e.key=='Enter'&&e.target.dataset.pop)pop(e.target.dataset.pop)});function tint(){const n=$('#hero .nav'),y=parseFloat(getComputedStyle(n).height)/2,w=$('#work').getBoundingClientRect().top,p=$('#profile').getBoundingClientRect().top;n.className='nav'+(w<=y?(w<-innerHeight*.25?' g':' w'):p<=y?' p':'')}
addEventListener('scroll',tint,{passive:true});addEventListener('resize',tint);
addEventListener('hashchange',()=>{route();arrows()});route();arrows();

function fit(){const x=$('.scr');if(x)x.firstChild.style.transform=`scale(${x.clientWidth/1280})`}addEventListener('resize',fit);

/* jejak foto di Profile: hanya selebar nama */
let tx=0,ty=0;
$('#profile').addEventListener('pointermove',e=>{const n=$('#profile h1').getBoundingClientRect(),s=$('.stack').getBoundingClientRect();
 if(e.clientX<n.left||e.clientX>n.right||e.clientY<s.top-20||e.clientY>n.bottom+20||Math.hypot(e.clientX-tx,e.clientY-ty)<35)return;
 tx=e.clientX;ty=e.clientY;const i=new Image();i.src='assets/img/foto-nadin.webp';i.alt='';i.className='trail';
 const w=n.width*.4;i.style.width=w+'px';i.style.left=Math.max(n.left,Math.min(tx-w/2,n.right-w))+'px';i.style.top=ty-w*.6+'px';
 document.body.append(i);setTimeout(()=>i.remove(),900)});
/* preview karya nongol dari garis pembatas tiap kategori */
const PV={branding:I.risol,editorial:I.m0,poster:I.p0,cultura:I.c38,'3d':'assets/img/stage-3d.webp'};
document.querySelectorAll('.rows a').forEach(a=>{const src=PV[a.hash.slice(1)];if(src)a.insertAdjacentHTML('beforeend',`<span class="nongol" aria-hidden="true"><img src="${src}" alt=""></span>`)});

/* flipbook majalah: halaman 2 = sampul depan, halaman 1 = sampul belakang */
let leaf=0;const MAG=[...Array(15)].map((_,i)=>i+2).concat(1).map(n=>`assets/img/mag-${String(n).padStart(2,'0')}.webp`);
function book(){leaf=0;open(`<div class="fbw"><div class="fb">${[0,1,2,3,4,5,6,7].map(i=>`<div class="leaf"><img src="${MAG[2*i]}" alt="Page ${2*i+1}"><img src="${MAG[2*i+1]}" alt="Page ${2*i+2}"></div>`).join('')}</div>`);flip(0)}
function flip(n){const l=document.querySelectorAll('.leaf');if(!l.length)return;leaf=Math.max(0,Math.min(l.length,leaf+n));
 l.forEach((x,i)=>{x.classList.toggle('turn',i<leaf);x.style.zIndex=i<leaf?i+1:l.length-i});
 $('.fb').style.translate=leaf==0?'-25%':leaf==l.length?'25%':'0'}
addEventListener('keydown',e=>{if(e.key=='ArrowRight')flip(1);if(e.key=='ArrowLeft')flip(-1)});
/* tombol next muncul setelah digeser sampai akhir */
document.addEventListener('scroll',e=>{const x=e.target;if(x.classList?.contains('mag'))$('.nxt').classList.toggle('on',x.scrollLeft+x.clientWidth>=x.scrollWidth-8)},true);

/* puzzle Bazzle: seret (atau ketuk) jawaban ke soal yang cocok */
const SOAL='5+2 6-3 8+2 6-2 9+3 4+4 7-2 10+4 12-3 3-1 7+4 9-3 9+6 2-1 8+5 20-4 9+9 20-1 9+8 11+9'.split(' ');
const jawab=s=>{const[,x,o,y]=s.match(/(\d+)([+-])(\d+)/);return o=='+'?+x+ +y:x-y},no=n=>String(n).padStart(2,'0');
let set='y',kp,zz=10;
function puzzle(){
 const W=innerWidth,H=innerHeight,tegak=W<H,R=1.168;
 /* ukuran keping: kiri-kanan papan di laptop, atas-bawah di HP */
 const w=tegak?Math.min(W/5.4,(H-90)/8.6*R):Math.min(W/9.8,(H-90)/5.3*R),h=w/R,x0=(W-5*w)/2,y0=(H-60-4*h)/2;
 const acak=SOAL.map((q,i)=>i).sort(()=>Math.random()-.5),geser=()=>(Math.random()-.5)*w*.14;
 const keping=acak.map((i,k)=>{let x,y;
  if(tegak){x=x0+(k%5)*w;const b=Math.floor(k/5);y=b<2?y0-(2-b)*h*1.04-6:y0+4*h+(b-2)*h*1.04+6}
  else{const j=k%10;x=(k<10?x0-2.2*w:x0+5.1*w)+(j%2)*w*1.08;y=(H-60-5*h*1.05)/2+Math.floor(j/2)*h*1.05}
  x=Math.max(0,Math.min(x+geser(),W-w));y=Math.max(0,Math.min(y+geser(),H-h-55));
  return `<div class="kp" data-n="${jawab(SOAL[i])}" style="width:${w}px;height:${h}px;left:${x}px;top:${y}px;rotate:${(Math.random()-.5)*16}deg;background-image:url(assets/img/puzzle-${set}.webp);background-size:500% 400%;background-position:${(i%5)*25}% ${Math.floor(i/5)*100/3}%"><span>${no(jawab(SOAL[i]))}</span></div>`}).join('');
 open(`<div class="pz ${set}"><div class="papan" style="left:${x0}px;top:${y0}px;width:${5*w}px;grid-auto-rows:${h}px">${SOAL.map(q=>`<div class="sel" data-a="${jawab(q)}">${q}</div>`).join('')}</div>${keping}<div class="bar"><button data-r="y">Puzzle 01</button><button data-r="b">Puzzle 02</button><button data-r>Shuffle</button><p></p></div></div>`)}
document.addEventListener('pointerdown',e=>{const p=e.target.closest('.kp:not(.pas)');if(!p)return;e.preventDefault();p.style.zIndex=++zz;
 kp={p,dx:e.clientX-p.offsetLeft,dy:e.clientY-p.offsetTop}});
document.addEventListener('pointermove',e=>{if(!kp)return;const{p,dx,dy}=kp;
 p.style.left=Math.max(0,Math.min(e.clientX-dx,innerWidth-p.offsetWidth))+'px';p.style.top=Math.max(0,Math.min(e.clientY-dy,innerHeight-p.offsetHeight))+'px'});
addEventListener('pointerup',()=>{if(!kp)return;const{p}=kp;kp=null;
 const x=p.offsetLeft+p.offsetWidth/2,y=p.offsetTop+p.offsetHeight/2,P=$('.papan');
 const c=[...P.children].find(c=>{const l=P.offsetLeft+c.offsetLeft,t=P.offsetTop+c.offsetTop;return x>=l&&x<l+c.offsetWidth&&y>=t&&y<t+c.offsetHeight});
 if(!c||c.classList.contains('isi'))return;
 if(c.dataset.a!=p.dataset.n){p.animate([{translate:'0'},{translate:'-8px'},{translate:'8px'},{translate:'0'}],300);return}
 c.classList.add('isi');p.classList.add('pas');p.style.cssText+=`;left:${P.offsetLeft+c.offsetLeft}px;top:${P.offsetTop+c.offsetTop}px;rotate:0deg;z-index:0`;
 if(!document.querySelector('.sel:not(.isi)'))$('.bar p').textContent='The Winners! Puzzle complete 🎉'});
addEventListener('pointercancel',()=>kp=null);

let tekan=[0,0];addEventListener('pointerdown',e=>tekan=[e.clientX,e.clientY],true);

/* klik setelah menggeser tidak dianggap menutup popup */
function geserKlik(e){return Math.hypot(e.clientX-tekan[0],e.clientY-tekan[1])>6}
addEventListener('keydown',e=>{if(e.key=='Escape')close()});

