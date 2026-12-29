/* Màn hình sống ở trang mẫu Sương kính: khách lau kính, viết tên quán, đổi cảnh.
   Dùng lại suong-kinh/kinh.js, chỉ tải khi trang đã mở xong. */
(() => {
const $=s=>document.querySelector(s),V=$('.song'),bai=$('.chot'),cv=$('.song canvas'),oTen=$('#song-ten'),cho=$('.song-cho'),chuTinh=$('.song-cho span'),im=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!V)return;
const dt=matchMedia('(max-width:820px)').matches,m=dt?'-m':'',goc='suong-kinh/media/',tk=navigator.connection?.saveData;
let K,W=0,H=0,tyle=Math.min(devicePixelRatio||1,dt?1.6:1.5),thay=false,chay=0,luc=0,gio=0,A='doi',B='doi',t=1,om=[],san=false,lau=false;
const c=document.createElement('canvas'),x=c.getContext('2d');let viet=null,vach=null;

/* ---- chữ viết tay trên kính ---- */
const TB='Ngontay,"Arima"';
function chia(s,n){const w=s.split(/\s+/);if(n==1)return[s];if(w.length<n)return null;let tot=null,ngan=1e9;
  const thu=(i,d)=>{if(d.length==n-1){const r=[...d,w.slice(i).join(' ')],l=Math.max(...r.map(a=>x.measureText(a).width));if(l<ngan){ngan=l;tot=r}return}for(let j=i+1;j<=w.length-(n-1-d.length);j++)thu(j,[...d,w.slice(i,j).join(' ')])};thu(0,[]);return tot}
function sapChu(){const s=(oTen.value.trim()||'Sương kính').replace(/\s+/g,' '),b=cho.getBoundingClientRect(),v=V.getBoundingClientRect(),o={x:b.left-v.left,y:b.top-v.top,w:b.width,h:b.height};
  let hay=null;for(let n=1;n<=3;n++){x.font=`100px ${TB}`;const d=chia(s,n);if(!d)break;const r=Math.max(...d.map(a=>x.measureText(a).width)),co=Math.min(o.w*.94/r*100,o.h/(n*1.12+.12));if(!hay||co>hay.co)hay={d,co,r:r*co/100}}
  return{...hay,...o}}
function ve(k){const q=viet.o,z=.75;c.width=Math.round(W*z);c.height=Math.round(H*z);x.setTransform(z,0,0,z,0,0);x.save();
  const n=q.d.length;x.textAlign='center';x.textBaseline='middle';x.font=`${q.co}px ${TB}`;x.lineWidth=q.co*.045;x.lineJoin='round';x.translate(q.x+q.w/2,q.y+q.h/2);x.rotate(-.03);
  q.d.forEach((l,i)=>{const p=Math.max(0,Math.min(1,k*n-i)),y=(i-(n-1)/2)*q.co*1.1;if(!p)return;x.save();x.beginPath();x.rect(-q.r/2-q.co*.3,y-q.co,(q.r+q.co*.6)*p,q.co*2);x.clip();x.fillText(l,0,y);x.strokeText(l,0,y);x.restore()});
  x.restore();K.dongChu(c)}
function vietChu(ngay){if(!K||!W)return;viet={o:sapChu(),k:0};if(ngay||im){viet.k=1;ve(1)}else K.xoaChu()}
/* một vệt lau mẫu dưới tên, để thấy là kính lau được */
function vachMau(){const q=viet.o,y=Math.min(q.y+q.h/2+q.co*(q.d.length*.55)+q.co*.12,q.y+q.h);vach={k:0,x0:q.x+q.w/2-q.r*.44,x1:q.x+q.w/2+q.r*.5,y,b:q.co*.05}}

/* ---- kích thước ---- */
function doOm(){const v=V.getBoundingClientRect();om=[...V.querySelectorAll('[data-om]')].map(e=>{const b=e.getBoundingClientRect();return[b.left-v.left,b.top-v.top,b.width,b.height,.97,[.89,.94,.935]]})}
function co(ep){const w=V.clientWidth,h=V.clientHeight;if(!ep&&w==W&&h==H)return;W=w;H=h;K.doLai(W,H,tyle);doOm();vietChu(true)}

/* ---- vòng vẽ ---- */
let tong=0,so=0,giam=0;
function vong(n){if(!thay||document.hidden||!san){chay=0;return}chay=requestAnimationFrame(vong);const d=Math.min(.05,(n-luc)/1000||.016),tho=(n-luc)/1000;luc=n;
  const yen=im||bai.tat;if(!yen)gio+=d;if(t<1)t=im?1:Math.min(1,t+d/1.5);
  if(viet&&viet.k<1){viet.k=Math.min(1,viet.k+d/(.9*viet.o.d.length));ve(viet.k);if(viet.k==1&&!lau&&!oTen.value)vachMau()}
  if(vach){const a=vach,k0=a.k;a.k=Math.min(1,k0+d/.75);const P=k=>{const e=k*k*(3-2*k);return[a.x0+(a.x1-a.x0)*e,a.y-Math.sin(e*3.14)*a.b]},p=P(k0),q=P(a.k);K.vet(...p,...q,dt?13:17,1);if(a.k==1){if(!im)K.nho(q[0]-8,q[1]+16,dt?3:4.5);vach=null}}
  if(!yen&&!dt&&Math.random()<d*.35)K.nho(W*(Math.random()<.5?Math.random()*.1:.9+Math.random()*.1),Math.random()*H*.4,2.4+Math.random()*2);
  K.khungHinh({A,B,t,nen:.95,mau:[.87,.93,.93],duc:.66,chu:1,mua:1,om,gio,yen},d);
  if(tho<.2){tong+=tho;if(++so>=60){const tb=tong/so;tong=so=0;if(tb>.026&&giam<3){giam++;tyle*=.78;co(true)}}}}
const bat=()=>{if(!chay&&san&&thay){luc=performance.now();chay=requestAnimationFrame(vong)}};
document.addEventListener('visibilitychange',bat);

/* ---- lau ---- */
let tay=null;
function quet(cx,cy,r,id){if(!K||!san)return;const v=V.getBoundingClientRect(),a=cx-v.left,b=cy-v.top,n=performance.now();
  if(tay&&tay.id===id&&n-tay.t<160){const l=Math.hypot(a-tay.x,b-tay.y);K.vet(tay.x,tay.y,a,b,r,1);tay.di+=l;if(l>2)lau=true;if(tay.di>420&&!im){tay.di=0;K.nho(a,b+r*.8,2.4+Math.random()*2.4)}Object.assign(tay,{x:a,y:b,t:n})}else tay={id,x:a,y:b,t:n,di:0}}
V.addEventListener('pointermove',e=>{if(e.pointerType=='mouse')quet(e.clientX,e.clientY,30,0)},{passive:true});
['touchstart','touchmove'].forEach(k=>V.addEventListener(k,e=>{const q=e.touches[0];quet(q.clientX,q.clientY,26,q.identifier+1)},{passive:true}));

/* ---- cảnh, tên ---- */
const nut=[...bai.querySelectorAll('[data-canh]')];
nut.forEach(b=>b.onclick=()=>{const k=b.dataset.canh;nut.forEach(z=>z.setAttribute('aria-pressed',z==b));if(!K||k==B)return;const c=K.canh[k];
  const qua=()=>{if(b.getAttribute('aria-pressed')!='true'||k==B)return;A=B;B=k;t=im?1:0;if(!im&&!tk)K.napVideo(k)};
  if(c.san)qua();else{c.o.xong=qua;K.nap(k)}});
let hen;oTen.addEventListener('input',()=>{clearTimeout(hen);if(!K)chuTinh.textContent=oTen.value.trim()||'Sương kính';hen=setTimeout(()=>vietChu(),350)});
$('.song-tay').onsubmit=e=>{e.preventDefault();oTen.blur();V.scrollIntoView({behavior:im?'auto':'smooth',block:'nearest'})};

/* ---- tải ---- */
let goi=false;
function tai(){if(goi)return;goi=true;const s=document.createElement('script');s.src='suong-kinh/kinh.js';s.onload=()=>{
  try{K=Kinh.tao(cv)}catch(e){console.warn('Kính:',e.message)}if(!K)return;
  cv.addEventListener('webglcontextlost',()=>{san=false;V.classList.remove('chay')});
  K.them('doi',{anh:goc+`doi${m}.webp`,video:goc+`doi${m}.mp4`,nen:[92,112,104,255],tam:[.5,.62],xong:()=>{san=true;co();V.classList.add('chay');K.xoaChu();viet=null;chuTinh.textContent='Sương kính';mo()}});
  K.them('pho',{anh:goc+`pho${m}.webp`,nen:[170,165,155,255],tam:[.72,.45]});
  K.them('lua',{anh:goc+`lua${m}.webp`,video:goc+`lua${m}.mp4`,nen:[26,18,14,255],tam:[.4,.8]});
  document.fonts.load('100px Ngontay','Sương kính').catch(()=>{}).then(()=>{K.canh.doi.r=[0,-.32,1,1.32];if(dt)K.canh.pho.r=[0,-.26,1,1.26];K.nap('doi')});
  new ResizeObserver(()=>san&&co()).observe(V)};document.body.append(s)}
function mo(){if(!san||!thay)return;if(!viet)vietChu();if(!im&&!tk)K.napVideo(B);bat()}
new IntersectionObserver(e=>{thay=e.at(-1).isIntersecting;if(thay){tai();mo()}},{threshold:.15}).observe(V);
new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){o.disconnect();tai()}},{rootMargin:'1400px 0px'}).observe(V);

/* ---- tiếng chim ---- */
const nt=$('#nghe-chim');let am;if(nt)nt.onclick=()=>{am??=Object.assign(new Audio(goc+'chim.mp3'),{loop:true,volume:.8});const p=am.paused;p?am.play().catch(()=>{}):am.pause();nt.textContent=p?'Tắt tiếng chim':'Nghe thử tiếng chim';nt.setAttribute('aria-pressed',p)};
})();
