/* Màn gói Điện ảnh: video tràn màn hình, tên quán của khách hiện như tên phim, đổi cảnh, bật tắt video và tiếng. */
(() => {
const $=s=>document.querySelector(s),V=$('.vip');if(!V)return;
const h=$('.vip h2'),oTen=$('#vip-ten'),dung=$('#vip-dung'),nut=[...V.querySelectorAll('[data-canh]')],im=matchMedia('(prefers-reduced-motion:reduce)').matches;
const m=matchMedia('(max-width:820px)').matches?'-m':'',goc='suong-kinh/media/';
let canh=null,thay=false,tat=im||!!navigator.connection?.saveData,hen;

/* ---- video ---- */
function lop(k){let v=V.querySelector(`video[data-k="${k}"]`);if(!v){v=Object.assign(document.createElement('video'),{muted:true,loop:true,playsInline:true,preload:'none',poster:`${goc}${k}${m}.webp`});v.dataset.k=k;v.setAttribute('aria-hidden','true');v.tabIndex=-1;$('.vip-phim').append(v)}return v}
function chay(){V.querySelectorAll('video').forEach(v=>{if(v.dataset.k==canh&&thay&&!tat){if(!v.src)v.src=`${goc}${v.dataset.k}${m}.mp4`;v.play().catch(()=>{})}else v.pause()});dung.textContent=tat?'Chạy video':'Dừng video'}
function doi(k){canh=k;const a=lop(k);V.querySelectorAll('video').forEach(v=>v.classList.toggle('hien',v==a));nut.forEach(b=>b.setAttribute('aria-pressed',b.dataset.canh==k));chay()}
nut.forEach(b=>b.onclick=()=>doi(b.dataset.canh));
dung.onclick=()=>{tat=!tat;chay()};
new IntersectionObserver(e=>{thay=e.at(-1).isIntersecting;if(thay&&!canh)doi('rot');else if(canh)chay()},{threshold:.1}).observe(V);

/* ---- tên quán như tên phim ---- */
const o=$('.vip-tren');
function vua(){h.style.fontSize='';const cao=m?300:o.clientHeight;let c=parseFloat(getComputedStyle(h).fontSize);while(c>30&&(h.offsetHeight>cao||h.scrollWidth>o.clientWidth))h.style.fontSize=(c*=.94)+'px'}
let rong=0;new ResizeObserver(()=>{const r=V.clientWidth+'x'+(m?0:V.clientHeight);if(r!=rong){rong=r;vua()}}).observe(V);document.fonts?.ready.then(vua);
function ten(){const s=oTen.value.trim().replace(/\s+/g,' ')||'Quán của bạn';h.textContent=s;vua();if(!im){h.classList.remove('len-phim');void h.offsetWidth;h.classList.add('len-phim')}}
oTen.addEventListener('input',()=>{clearTimeout(hen);hen=setTimeout(ten,300)});
$('.vip form').onsubmit=e=>{e.preventDefault();oTen.blur();V.scrollIntoView({behavior:im?'auto':'smooth'})};

/* ---- tiếng chim ---- */
const nt=$('#vip-tieng');let am;if(nt)nt.onclick=()=>{am??=Object.assign(new Audio(goc+'chim.mp3'),{loop:true,volume:.8});const p=am.paused;p?am.play().catch(()=>{}):am.pause();nt.textContent=p?'Tắt tiếng chim':'Nghe thử tiếng chim';nt.setAttribute('aria-pressed',p)};
})();
