(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=window.TM,im=matchMedia('(prefers-reduced-motion:reduce)').matches;
const tien=n=>n.toLocaleString('vi-VN')+' đ',an=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---- tách lớn ---- */
const mo=$('.mo'),tran=$('.tran'),tl=new Tach($('#tach-lon')),MA=['kinh','suong','gac','ghe','meo','then'],MAU={kinh:'#0f4b45',suong:'#b93622',gac:'#4c3492',ghe:'#ffd032',meo:'#8fd3b3',then:'#070403'};
const tai={};const nap=k=>tai[k]??=tl.nap(k,`media/mat-${k}.webp`);
let nay='kinh',lan=0;
nap('kinh').then(()=>tl.dat('kinh')).catch(()=>{});
const sau=window.requestIdleCallback||(f=>setTimeout(f,600));addEventListener('load',()=>sau(()=>MA.forEach(k=>nap(k).catch(()=>{}))));
async function doi(k){if(k==nay)return;const l=++lan;nay=k;$$('.khay button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.q==k));
  if(tl.g)await nap(k).catch(()=>{});if(l!=lan)return;tl.rot(k);$('.mat',mo).src=`media/mat-${k}.webp`;
  const xong=()=>{if(l==lan){mo.dataset.ban=k;tran.style.background='none'}};
  if(im){xong();return}
  tran.style.background=MAU[k];const r=$('#tach-lon').getBoundingClientRect(),h=mo.getBoundingClientRect(),x=r.left+r.width/2-h.left,y=r.top+r.height/2-h.top;
  const a=tran.animate([{clipPath:`circle(${r.width*.3}px at ${x}px ${y}px)`},{clipPath:`circle(${Math.hypot(Math.max(x,h.width-x),Math.max(y,h.height-y))+20}px at ${x}px ${y}px)`}],{duration:1150,easing:'cubic-bezier(.6,0,.2,1)'});
  setTimeout(()=>{if(l==lan)mo.style.setProperty('--chu',['ghe','meo'].includes(k)?'#17205a':'#fff')},420);
  a.onfinish=()=>{xong();if(l==lan){mo.style.removeProperty('--chu')}}}
$$('.khay button').forEach(b=>b.onclick=()=>{doi(b.dataset.q);{const y=b.parentNode;y.scrollTo({left:b.offsetLeft-(y.clientWidth-b.offsetWidth)/2,behavior:im?'auto':'smooth'})}});
const ke=()=>doi(MA[(MA.indexOf(nay)+1)%MA.length]);
tl.nghe=q=>{if(q>3.2&&tl.t>=1)ke()};            // khuấy đủ vòng thì sang quán khác
{let p;tl.cv.addEventListener('pointerdown',e=>p=[e.clientX,e.clientY]);tl.cv.addEventListener('click',e=>{if(!p||Math.hypot(e.clientX-p[0],e.clientY-p[1])<8)ke()})}

/* ---- clip trang mẫu ---- */
const tatCa=$$('.quan'),chay=q=>$$('video',q).forEach(v=>{if(!v.offsetParent)return;if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}),nghi=q=>$$('video',q).forEach(v=>v.pause());
const ap=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ap.unobserve(e.target);$$('video',e.target).forEach(v=>{if(v.offsetParent)v.poster=v.dataset.poster})}}),{rootMargin:'1100px 0px'});const bia=()=>tatCa.forEach(q=>ap.observe(q));document.readyState=='complete'?bia():addEventListener('load',bia);
const io=new IntersectionObserver(es=>es.forEach(e=>{const q=e.target;q.thay=e.isIntersecting;q.thay&&!q.tat?chay(q):nghi(q)}),{threshold:.12});
tatCa.forEach(q=>{q.tat=im;const b=$('.dung',q),ghi=()=>{b.textContent=q.tat?'Chạy clip':'Dừng clip'};b.removeAttribute('aria-pressed');ghi();b.onclick=()=>{q.tat=!q.tat;ghi();q.tat?nghi(q):chay(q)};io.observe(q)});

/* ---- bảng tính thử ---- */
const mon=D.mon.map(([t,g])=>({t,g,c:true})),ob=$('#o-bang'),om=$('#o-menu');
ob.innerHTML=mon.map((m,i)=>`<tr><td>${an(m.t)}</td><td><input id="g${i}" data-i="${i}" inputmode="numeric" maxlength="4" value="${m.g}.000" aria-label="Giá ${an(m.t)}"></td><td><select id="c${i}" data-i="${i}" aria-label="Còn bán ${an(m.t)}"><option>Có</option><option>Không</option></select></td></tr>`).join('');
$$('input',ob).forEach(i=>i.maxLength=9);
const veMenu=moi=>{om.innerHTML=mon.map((m,i)=>m.c?`<li class="${i===moi?'moi':''}"><span>${an(m.t)}</span><b>${m.g>0?(m.g*1000).toLocaleString('vi-VN')+' đ':'Hỏi quán'}</b></li>`:'').join('')||'<li>Hôm nay quán hết món rồi</li>'};veMenu();
ob.addEventListener('input',e=>{const i=+e.target.dataset.i,m=mon[i];if(e.target.tagName=='SELECT')m.c=e.target.value=='Có';else{const n=parseInt(e.target.value.replace(/\D/g,'')||0);m.g=n<1000?n:n/1000}veMenu(i)});
ob.addEventListener('change',e=>{if(e.target.tagName=='INPUT')e.target.value=(mon[+e.target.dataset.i].g*1000).toLocaleString('vi-VN')});

/* ---- giá ---- */
const goi=D.goi.filter(g=>g.hien!==false);$('#con-suat').textContent=D.conSuat;
$('#o-goi').innerHTML=goi.map(g=>`<article class="${g.nen?'nen':g.vip?'vipgoi':''}">${g.vip?'<div class="vg-phim" aria-hidden="true"></div><button class="vg-dung" type="button">Dừng phim</button>':''}<h3>${g.ten}${g.nhan?`<span>${g.nhan}</span>`:''}</h3><p class="cau">${g.cau}</p><p class="so">${tien(g.gia)}</p><p class="lau">Bàn giao: ${g.lau}</p><ul>${g.co.map(c=>c.map?`<li><button type="button" data-phim="${c[1]}">${c[0]}</button></li>`:`<li>${c}</li>`).join('')}</ul>${g.ghi?`<p class="ghi">${g.ghi}</p>`:''}<a class="nut" href="#tinh" data-chon="${g.ma}">Tính với gói ${g.ten}</a>${g.mau?`<p class="vidu">Muốn xem thử một trang làm theo gói này, bạn mở <a href="${g.mau[1]}" target="_blank" rel="noopener">trang mẫu ${g.mau[0]}</a>.</p>`:''}</article>`).join('');
/* bậc báo giá riêng: đứng ngoài bảng tính */
{const o=$('#doc-ban'),g=D.docban;if(!g||g.hien===false){o.remove();$$('a[href="#doc-ban"]').forEach(a=>{a.href='#lien-he';a.textContent='Báo giá riêng'})}else{
  o.innerHTML=`<div><h3>${g.ten}</h3><p class="cau">${g.cau}</p><p class="so">${g.gia}</p><p class="lau">${g.lau}</p></div><div><ul>${g.co.map(c=>`<li>${c}</li>`).join('')}</ul><p class="hang"><button class="nut" type="button">Chép lời nhắn, mở Zalo</button><a class="chu" href="#q-then">Xem mẫu Then</a></p><p class="bao" role="status"></p></div>`;
  $('.nut',o).onclick=async()=>{const w=window.open('https://zalo.me/'+D.zalo,'_blank');if(w)w.opener=null;$('.bao',o).textContent=await chep(`Chào tachmade, mình muốn hỏi giá gói ${g.ten}, kiểu trang Then.`)?'Đã chép lời nhắn. Sang Zalo rồi dán vào nhé.':HONG}}}
/* thẻ Điện ảnh: phim trên thẻ chạy lần lượt theo từng dòng, bấm dòng nào xem dòng đó */
{const v=$('.vipgoi');if(v){const m=innerWidth<=820?'-m':'',S='suong-kinh/media/',C={doi:[S+`doi${m}.webp`,S+`doi${m}.mp4`],rot:[S+`rot${m}.webp`,S+`rot${m}.mp4`],meo:['media/meo.webp','media/meo.mp4'],mon:['suong-kinh/assets/menu-bacxiu.webp'],lua:[S+`lua${m}.webp`,S+`lua${m}.mp4`]},
  o=$('.vg-phim',v),ds=$$('[data-phim]',v),dg=$('.vg-dung',v),GIAY=5000;let i=0,thay=false,tat=im,ghim=false,luc=0,troi=0,ve=0;
  const lop=k=>{let e=$(`[data-l="${k}"]`,o);if(!e){const[a,p]=C[k];e=document.createElement(p?'video':'img');if(p)Object.assign(e,{muted:true,loop:true,playsInline:true,preload:'none',poster:a});else{e.src=a;e.alt=''}e.dataset.l=k;o.append(e);void e.offsetWidth}return e};
  const ph=()=>$$('video',o).forEach(e=>{if(e.classList.contains('hien')&&thay&&!tat){if(!e.src)e.src=C[e.dataset.l][1];e.play().catch(()=>{})}else e.pause()});
  const sang=n=>{i=n;troi=0;const e=lop(ds[i].dataset.phim);[...o.children].forEach(x=>x.classList.toggle('hien',x==e));ds.forEach((b,j)=>{b.setAttribute('aria-pressed',ghim&&j==i)});ph()};
  const vong=n=>{ve=0;if(!thay||tat||ghim)return;troi+=Math.min(100,n-luc);luc=n;if(troi>=GIAY)sang((i+1)%ds.length);ve=requestAnimationFrame(vong)};
  const bat=()=>{if(!ve&&thay&&!tat&&!ghim){luc=performance.now();ve=requestAnimationFrame(vong)}};
  const ghi=()=>dg.textContent=tat?'Chạy phim':'Dừng phim';ghi();
  ds.forEach((b,j)=>b.onclick=()=>{ghim=true;sang(j)});
  dg.onclick=()=>{tat=!tat;if(!tat)ghim=false;ghi();ph();bat()};
  new IntersectionObserver(e=>{thay=e.at(-1).isIntersecting;if(thay)v.classList.add('thay');if(thay&&!o.children.length)sang(0);else ph();bat()},{threshold:.15}).observe(v)}}
$('#o-chon').innerHTML=goi.map(g=>`<label><input type="radio" name="goi" value="${g.ma}" ${g.nen?'checked':''}><span>${g.ten}</span></label>`).join('')+(D.docban&&D.docban.hien!==false?`<label><input type="radio" name="goi" value="docban"><span>${D.docban.ten}</span></label>`:'');
$('#o-sau').innerHTML=D.sau.map((s,i)=>`<label class="dong"><input type="radio" name="sau" value="${i}" ${i?'':'checked'}><span>${s.ten}<small>${s.ghi}</small></span><b>${s.gia?tien(s.gia)+'/tháng':'0 đ'}</b></label>`).join('');
const f=$('#tinh'),chonThem=new Set;let phieu='';
function tinh(){const db=f.goi.value=='docban';$('#f-sau').hidden=db;$('.phieu').classList.toggle('doc',db);$('#chep').textContent=db?'Chép lời nhắn để gửi Zalo':'Chép phiếu để gửi Zalo';$('#bao').textContent='';
  if(db){const b=D.docban;$('#o-them').innerHTML=`<p class="khongthem">${b.them}</p>`;$('#p-dong').innerHTML=b.phieu.map(x=>`<li><span>${x[0]}</span><span>${x[1]}</span></li>`).join('');$('#p-tong').textContent=b.gia;$('#p-chia').textContent=b.chot;$('#p-thang').textContent=b.gon;phieu=`Chào tachmade, mình muốn nói chuyện về gói ${b.ten}.\nTên quán: \nMón muốn dựng 3D: `;return}
  const g=goi.find(x=>x.ma==f.goi.value);
  $('#o-them').innerHTML=D.them.map((t,i)=>{const s=t.saN?.includes(g.ma);return`<label class="dong ${s?'gom':''}"><input type="checkbox" id="t${i}" value="${i}" ${s||chonThem.has(i)?'checked':''} ${s?'disabled':''}><span>${t.ten}${t.ghi?`<small>${t.ghi}</small>`:''}</span><b>${s?'Đã gồm':tien(t.gia)}</b></label>`}).join('');
  const d=[[`Gói ${g.ten}`,g.gia],...D.them.flatMap((t,i)=>chonThem.has(i)&&!t.saN?.includes(g.ma)?[[t.ten,t.gia]]:[])],T=d.reduce((a,x)=>a+x[1],0),coc=Math.round(T*.3/1000)*1000,s=D.sau[+f.sau.value];
  $('#p-dong').innerHTML=d.map(x=>`<li><span>${x[0]}</span><span>${tien(x[1])}</span></li>`).join('');$('#p-tong').textContent=tien(T);$('#p-chia').textContent=`Cọc ${tien(coc)}, còn ${tien(T-coc)} trả khi bàn giao.`;
  $('#p-thang').textContent=s.gia?`Từ tháng thứ tư: ${tien(s.gia)} mỗi tháng.`:'Không có phí hằng tháng.';
  phieu=`Phiếu tính tạm, website tachmade\n${d.map(x=>`- ${x[0]}: ${tien(x[1])}`).join('\n')}\nTrả một lần: ${tien(T)} (cọc ${tien(coc)}, bàn giao trả ${tien(T-coc)})\n${s.gia?`Sau 3 tháng: ${s.ten}, ${tien(s.gia)}/tháng`:'Không có phí hằng tháng'}\nGiá chưa gồm VAT.`;$('#bao').textContent=''}
f.addEventListener('change',e=>{if(e.target.type=='checkbox'){const i=+e.target.value;e.target.checked?chonThem.add(i):chonThem.delete(i);const id=e.target.id;tinh();$('#'+id).focus({preventScroll:true})}else tinh()});f.onsubmit=e=>e.preventDefault();tinh();
document.addEventListener('click',e=>{const a=e.target.closest('[data-chon]');if(!a)return;const r=$(`#o-chon input[value="${a.dataset.chon}"]`);if(r){r.checked=true;tinh()}});
async function chep(t){try{await navigator.clipboard.writeText(t);return true}catch{const x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.append(x);x.select();let k=false;try{k=document.execCommand('copy')}catch{}x.remove();return k}}
const HONG=`Máy không cho chép tự động. Bạn nhắn thẳng Zalo 0342 667 112 nhé.`;
$('#chep').onclick=async()=>{$('#bao').textContent=await chep(phieu)?'Đã chép. Mở Zalo rồi dán vào tin nhắn.':HONG};

/* ---- tách cuối: viết tên quán bằng bọt sữa ---- */
const cuoi=$('#tach-cuoi'),otn=$('#o-ten');let tc;
function hinhTen(ten){const n=1024,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),g=x.createRadialGradient(n*.42,n*.4,60,n/2,n/2,n*.55);g.addColorStop(0,'#8a4d25');g.addColorStop(.6,'#6b3517');g.addColorStop(1,'#3a190a');x.fillStyle=g;x.fillRect(0,0,n,n);
  let sd=7;const rd=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<900;i++){const a=rd()*6.3,r=n*.5*Math.sqrt(rd());x.fillStyle=`rgba(${rd()>.5?'205,140,84':'50,20,8'},${rd()*.13})`;x.beginPath();x.ellipse(n/2+Math.cos(a)*r,n/2+Math.sin(a)*r,4+rd()*34,2+rd()*10,a+1.57,0,7);x.fill()}
  const tu=(ten||'Quán của bạn').trim().split(/\s+/),d=[''];for(const w of tu){const l=d[d.length-1];if(l&&(l+' '+w).length>9)d.push(w);else d[d.length-1]=(l+' '+w).trim()}
  let co=d.length>3?150:210;x.textAlign='center';x.textBaseline='middle';for(;co>50;co-=6){x.font=`700 ${co}px Arima`;if(d.every((l,i)=>{const y=(i-(d.length-1)/2)*co*1.05,b=Math.abs(y)+co*.45;return b<n*.4&&x.measureText(l).width<2*Math.sqrt((n*.44)**2-b*b)}))break}
  x.shadowColor='#c98b55';x.shadowBlur=12;x.fillStyle='#f8e7cd';x.strokeStyle='#f8e7cd';x.lineWidth=co*.045;x.lineJoin='round';d.forEach((l,i)=>{const y=n/2+(i-(d.length-1)/2)*co*1.05+co*.06;x.strokeText(l,n/2,y);x.fillText(l,n/2,y)});return c}
let doiCho=0;async function vietTen(dau){if(!tc)return;const c=hinhTen(otn.value);const k=tc.b=='x'?'y':'x';await tc.nap(k,c);if(!tc.g){return}dau?tc.dat(k):tc.rot(k)}
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();tc=new Tach(cuoi);if(!tc.g){const c=hinhTen('');c.className='mat';cuoi.prepend(c);otn.oninput=()=>{const m=hinhTen(otn.value);m.className='mat';$('.mat',cuoi).replaceWith(m)};return}
  tc.thay=true;document.fonts.load('700 100px Arima','Quán củạ').then(()=>vietTen(true));otn.oninput=()=>{clearTimeout(doiCho);doiCho=setTimeout(()=>vietTen(),420)}},{rootMargin:'500px'}).observe(cuoi);
$('#ten-quan').onsubmit=e=>{e.preventDefault();otn.blur()};
$('#nhan').onclick=async()=>{const t=otn.value.trim();const w=window.open('https://zalo.me/'+D.zalo,'_blank');if(w)w.opener=null;
  const k=await chep(`Chào tachmade, ${t?`mình ở ${/^(quán|tiệm|cà phê|cafe|coffee|trà)/i.test(t)?'':'quán '}${t}`:'mình có một quán'}. Mình muốn hỏi về làm website cho quán.`);$('#bao2').textContent=k?'Đã chép lời nhắn. Sang Zalo rồi dán vào nhé.':HONG};
})();
