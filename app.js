{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const HEART='M12 20.5S3.5 15 3.5 9A4.7 4.7 0 0 1 12 6.3 4.7 4.7 0 0 1 20.5 9c0 6-8.5 11.5-8.5 11.5z';
const heart=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART}" fill="#e2694c"/></svg>`;

/* ---------- ngày tháng (luôn theo giờ máy) ---------- */
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const okDate=s=>/^\d{4}-\d\d-\d\d$/.test(s||'');
const day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>iso(new Date());
const num=s=>{const[y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)/864e5};
const until=s=>num(s)-num(today());
const add=(s,n)=>{const d=day(s);d.setDate(d.getDate()+n);return iso(d)};
const fmt=s=>okDate(s)?day(s).toLocaleDateString('vi-VN',{day:'numeric',month:'numeric',year:'numeric'}):'';
const nextYearly=s=>{const d=day(s),y=new Date().getFullYear();let n=iso(new Date(y,d.getMonth(),d.getDate()));return until(n)<0?iso(new Date(y+1,d.getMonth(),d.getDate())):n};

/* ---------- dữ liệu ---------- */
const S={meta:null,events:[],memories:[],letters:[],bucket:[],regions:[]};
let db=null,assets=null,mapKind='vn',recallId=null;
const seen=new Set();
const REG=new Map([...MAPS.vn,...MAPS.w].map(r=>[r[0],r]));
const regName=id=>REG.get(id)?.[1]||'';
const nameA=()=>S.meta?.a||'người thứ nhất',nameB=()=>S.meta?.b||'người thứ hai';
const src=(id,nho)=>Kho.url(id,nho);
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
const words=e=>e?.say||'Chưa lưu được. Kiểm tra mạng rồi thử lại nhé.';
const need=()=>{if(!db||!Kho.co())throw{say:'Chưa kết nối được kho dữ liệu, nên chưa lưu được.'}};
const say=(t,label,fn)=>{const o=$('toast');o.textContent=t;if(label){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{o.hidden=true;fn()};o.append(b)}o.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>o.hidden=true,label?9000:4000)};
const note=t=>{$('status').textContent=t||'';$('status').hidden=!t};

function hoiMa(){
  if($('d-vao').open)return;const ngoai=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
  $('v-ios').hidden=ngoai||!/iPhone|iPad/.test(navigator.userAgent);open('vao');
}
function connect(){
  db=Kho.db;assets=Kho.assets;
  const got=(k,s)=>{if(!s.metadata.fromCache)seen.add(k);render(k)};
  db.doc('meta/couple').onSnapshot(s=>{S.meta=s.exists?s.data():null;got('meta',s)});
  for(const k of['events','memories','letters','bucket','regions'])
    db.collection(k).onSnapshot(s=>{S[k]=s.docs.map(d=>({...d.data(),id:d.id}));got(k,s)});
  Kho.nghe.khoa=hoiMa;Kho.nghe.on=()=>note('');
  Kho.nghe.loi=e=>{if(e.code!=='sai_ma')note(e.say||'Đang mất mạng, app hiện bản đã lưu trong máy.')};
  navigator.storage?.persist?.().catch(()=>{});
  if(Kho.co())Kho.xem().catch(()=>{});else{$('since').textContent='';hoiMa()}
}

/* ---------- vẽ ---------- */
const byDate=()=>S.memories.filter(m=>okDate(m.date)).sort((a,b)=>b.date.localeCompare(a.date)||(b.at||0)-(a.at||0));
const where=m=>[m.place,regName(m.region)].filter(Boolean).join(', ');
const card=m=>`<button class="card" data-act="view" data-id="${esc(m.id)}"><div class="pic">${heart}${m.photos?.[0]?`<img src="${esc(src(m.photos[0],1))}" alt="">`:''}${m.photos?.length>1?`<i>${m.photos.length} ảnh</i>`:''}</div><h3>${esc(m.title)}</h3><p>${esc([fmt(m.date),where(m)].filter(Boolean).join(' · '))}</p></button>`;

const draw={
  home(){
    paintScene();const m=S.meta,ok=m&&okDate(m.start),known=seen.has('meta')||ok;
    if(!known)return;
    $('setup').hidden=!!ok;$('editmeta').hidden=!ok;$('days').hidden=!ok;
    $('names').textContent=ok?`${m.a} và ${m.b}`:'Sweetie';
    if(ok){const n=-until(m.start);$('days').textContent=Math.abs(n).toLocaleString('vi-VN');$('since').textContent=n>=0?`ngày bên nhau, từ ${fmt(m.start)}`:'ngày nữa là bắt đầu'}
    else $('since').textContent='';
    const L=[];
    if(ok){
      const n=-until(m.start),h=(Math.floor(Math.max(n-1,0)/100)+1)*100;
      L.push({t:`${h.toLocaleString('vi-VN')} ngày bên nhau`,d:add(m.start,h)});
      let y=nextYearly(m.start),k=+y.slice(0,4)-+m.start.slice(0,4);
      if(k<1){y=iso(new Date(+m.start.slice(0,4)+1,day(m.start).getMonth(),day(m.start).getDate()));k=1}
      L.push({t:`Kỷ niệm ${k} năm yêu`,d:y});
    }
    for(const e of S.events)if(okDate(e.date)){const d=e.yearly?nextYearly(e.date):e.date;if(until(d)>=0)L.push({t:e.title,d,id:e.id})}
    for(const l of S.letters)if(okDate(l.open)&&!l.readAt)L.push({t:until(l.open)>0?`Mở thư: ${l.title}`:`Có thư chờ mở: ${l.title}`,d:until(l.open)>0?l.open:today(),go:1});
    L.sort((a,b)=>a.d.localeCompare(b.d));
    $('events').innerHTML=L.slice(0,8).map(e=>{const n=until(e.d);return`<li><button ${e.id?`data-act="event" data-id="${esc(e.id)}"`:e.go?'data-act="goletters"':'tabindex="-1"'}><b>${n?n.toLocaleString('vi-VN')+'<small>ngày nữa</small>':'<small>Hôm nay</small>'}</b><span>${esc(e.t)}<small>${fmt(e.d)}</small></span></button></li>`}).join('')||'<li class="empty">Thêm sinh nhật hoặc chuyến đi sắp tới để đếm ngược.</li>';
    const ms=byDate(),md=today().slice(5);
    const cur=ms.find(x=>x.id===recallId)||ms.find(x=>x.date.slice(5)===md&&x.date<today())||ms[num(today())%ms.length];
    recallId=cur?.id;$('shuffle').hidden=ms.length<2;
    $('recall').innerHTML=cur?card(cur):'<div class="empty"><p>Chưa có kỷ niệm nào. Kỷ niệm đầu tiên có thể là hôm hai đứa gặp nhau.</p><button class="btn" data-act="memory">Thêm kỷ niệm</button></div>';
  },
  timeline(){
    const all=byDate(),q=$('q').value.trim().toLowerCase();$('q').hidden=all.length<4&&!q;
    const L=q?all.filter(m=>[m.title,where(m),m.na,m.nb,m.cap,fmt(m.date)].join(' ').toLowerCase().includes(q)):all;
    let y='',h='';
    for(const m of L){const v=m.date.slice(0,4);if(v!==y){h+=(y?'</div>':'')+`<h2 class="year">${v}</h2><div class="cards">`;y=v}h+=card(m)}
    $('timeline').innerHTML=h?h+'</div>':q?'<p>Không thấy kỷ niệm nào khớp.</p>':seen.has('memories')?'<div class="empty"><h2>Bắt đầu từ ảnh cũ cho nhanh</h2><p>Chọn một loạt ảnh trong máy hoặc lấy lại bài đăng Instagram. App tự xếp theo ngày, hai đứa chỉ cần thêm lời.</p><button class="btn" data-act="import">Nhập nhiều ảnh</button></div>':'<p>Đang lấy kỷ niệm…</p>';
  },
  letters(){
    const L=S.letters.filter(l=>okDate(l.open)).sort((a,b)=>a.open.localeCompare(b.open));
    const st=l=>until(l.open)>0?'':l.readAt?'read':'ready';
    const env=l=>{const s=st(l),n=until(l.open);return`<button class="env ${s}" data-act="read" data-id="${esc(l.id)}"><span class="seal"><svg viewBox="0 0 24 24"><path d="${HEART}"/></svg></span><div><h3>${esc(l.title)}</h3><p>${s===''?`Còn ${n.toLocaleString('vi-VN')} ngày, mở ${fmt(l.open)}`:s==='ready'?'Tới ngày rồi, mở thôi':'Đã mở, đọc lại'}</p></div></button>`};
    const grp=(t,s)=>{const x=L.filter(l=>st(l)===s);return x.length?`<h2 style="margin-bottom:14px">${t}</h2><div class="lets">${x.map(env).join('')}</div>`:''};
    $('letters').innerHTML=grp('Mở được rồi','ready')+grp('Đang chờ ngày','')+grp('Đã đọc','read')||(seen.has('letters')?'<div class="empty"><h2>Viết cho hai đứa của sau này</h2><p>Chọn ngày mở là sinh nhật, ngày kỷ niệm hay đúng một năm nữa. Tới ngày, phong bì sẽ tự mở khoá.</p><button class="btn" data-act="letter">Viết lá thư đầu tiên</button></div>':'<p>Đang lấy thư…</p>');
  },
  bucket(){
    const L=[...S.bucket].sort((a,b)=>!!a.done-!!b.done||(b.at||0)-(a.at||0)),d=L.filter(x=>x.done).length;
    $('bcount').textContent=L.length?`Xong ${d} trên ${L.length}`:'';$('bbar').hidden=!L.length;$('bbar').firstElementChild.style.width=L.length?d/L.length*100+'%':0;
    const ideas=['Đi biển ngắm bình minh','Tự nấu một bữa thật xịn','Chụp ảnh photobooth','Đi xem một concert','Cắm trại qua đêm','Học một môn mới cùng nhau'];
    $('ideas').innerHTML=!L.length&&seen.has('bucket')?`<p>Chưa nghĩ ra? Chạm để thêm:</p><div class="chips">${ideas.map(t=>`<button type="button" data-act="idea">${t}</button>`).join('')}</div>`:'';
    $('bucket').innerHTML=L.map(x=>`<li class="${x.done?'done':''}"><button class="tick" data-act="tick" data-id="${esc(x.id)}" aria-pressed="${!!x.done}" aria-label="Đánh dấu đã làm: ${esc(x.title)}"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="6"/>${x.done?'<path d="M8 12l3 3 5-6" fill="none"/>':''}</svg></button><span>${esc(x.title)}${x.done&&okDate(x.on)?`<small>Làm ngày ${fmt(x.on)}</small>`:''}</span>${x.done?(S.memories.some(m=>m.id===x.mem)?`<button class="btn soft" data-act="view" data-id="${esc(x.mem)}">Xem</button>`:`<button class="btn soft" data-act="memory" data-bucket="${esc(x.id)}">Ghi lại</button>`):''}<button class="btn danger" data-act="delbucket" data-id="${esc(x.id)}" aria-label="Xoá ${esc(x.title)}">Xoá</button></li>`).join('');
  },
  map(){
    const mem={};for(const m of S.memories)if(m.region)mem[m.region]=(mem[m.region]||0)+1;
    const on=new Set([...S.regions.map(r=>r.id),...Object.keys(mem)].filter(i=>REG.has(i)));
    const vnN=[...on].filter(i=>i[0]==='V').length;if(vnN)on.add('W-VNM');
    const L=MAPS[mapKind],svg=$('map'),vn=mapKind==='vn';
    if(svg.dataset.k!==mapKind){
      svg.dataset.k=mapKind;svg.setAttribute('class',mapKind);cam=null;
      const at=r=>`data-act="place" data-id="${r[0]}" tabindex="0" role="button" aria-label="${esc(r[1])}"`;
      const p=MAPS.proj.vn,xy=(o,a)=>[(o-p.lon0)*p.kx,(p.lat1-a)*p.ky];
      const isl=(id,pts,label,lx,ly)=>pts.map(q=>{const[x,y]=xy(...q);return`<circle class="dot" data-act="place" data-id="${id}" cx="${x}" cy="${y}" r="3.5"/>`}).join('')+`<text x="${lx}" y="${ly}">${label}</text>`;
      svg.innerHTML=L.map(r=>r[2]?`<path d="${r[2]}" ${at(r)}/>`:'').join('')+L.filter(r=>r[5]).map(r=>`<circle class="dot" cx="${r[3]}" cy="${r[4]}" r="3" stroke-width=".5" ${at(r)}/>`).join('')
        +(vn?isl('VN-DN',[[111.6,16.5],[112.3,16.8],[111.8,16.05],[112.7,16.6]],'Quần đảo Hoàng Sa',405,340)+isl('VN-34',[[111.9,8.65],[113.8,10.4],[114.4,10.2],[114.3,11.4],[112.9,8.9],[113.3,9.6],[114.7,9.7]],'Quần đảo Trường Sa',455,630):'')+'<g id="hearts"></g>';
      $('mapnote').textContent='Chụm hai ngón hoặc bấm + và − để phóng to, thu nhỏ. '+(vn?'Bản đồ dùng 63 tỉnh thành trước đợt sáp nhập 2025, để những chuyến cũ vẫn đúng tên. Nơi có trái tim là nơi đã có kỷ niệm.':'Đánh dấu một tỉnh ở Việt Nam là Việt Nam tự sáng.');
      $('pick').innerHTML='<option value="">Chọn một nơi</option>'+[...L].sort((a,b)=>a[1].localeCompare(b[1],'vi')).map(r=>`<option value="${r[0]}">${esc(r[1])}</option>`).join('');
    }
    for(const e of svg.querySelectorAll('[data-id]'))e.classList.toggle('on',on.has(e.dataset.id));
    $('hearts').innerHTML=L.filter(r=>mem[r[0]]).map(r=>`<path class="heart" data-x="${r[3]}" data-y="${r[4]}" d="${HEART}"/>`).join('');moveCam();
    const mine=L.filter(r=>on.has(r[0]));
    $('mapcount').innerHTML=`${mine.length}<small>${vn?'trên 63 tỉnh thành':'nước và vùng lãnh thổ'}</small>`;
    $('places').innerHTML=mine.sort((a,b)=>(mem[b[0]]||0)-(mem[a[0]]||0)||a[1].localeCompare(b[1],'vi')).map(r=>`<li><button data-act="place" data-id="${r[0]}">${esc(r[1])}${mem[r[0]]?` <small>${mem[r[0]]} kỷ niệm</small>`:''}</button></li>`).join('');
  }
};
const DEP={meta:['home'],events:['home'],memories:['home','timeline','bucket','map'],letters:['home','letters'],bucket:['bucket'],regions:['map']};
const render=k=>DEP[k].forEach(f=>draw[f]());

/* ---------- tranh nền: ngày lễ trước, còn lại mỗi tuần một điểm đến; mỗi cảnh có bản sáng và bản tối ---------- */
// năm: [mùng 1 Tết, rằm tháng Tám] theo âm lịch Việt Nam
const LUNAR={"2026":["02-17","09-25"],"2027":["02-06","09-15"],"2028":["01-26","10-03"],"2029":["02-13","09-22"],"2030":["02-02","09-12"],"2031":["01-23","10-01"],"2032":["02-11","09-19"],"2033":["01-31","09-08"],"2034":["02-19","09-26"],"2035":["02-08","09-16"],"2036":["01-28","10-04"],"2037":["02-15","09-24"],"2038":["02-04","09-13"],"2039":["01-24","10-02"],"2040":["02-12","09-20"],"2041":["02-01","09-09"],"2042":["01-22","09-28"],"2043":["02-10","09-17"],"2044":["01-30","10-05"],"2045":["02-17","09-25"],"2046":["02-06","09-15"],"2047":["01-26","10-04"],"2048":["02-14","09-22"],"2049":["02-02","09-11"],"2050":["01-23","09-30"]};
const PLACES=[['thanhpho','Phố Hạt Dẻ'],['dalat','Đà Lạt'],['halong','Vịnh Hạ Long'],['seoul','Seoul, Hàn Quốc'],['nhatban','Núi Phú Sĩ, Nhật Bản'],['phuquoc','Phú Quốc'],['paris','Paris, Pháp'],['hue','Huế'],['bangkok','Bangkok, Thái Lan'],['daibac','Đài Bắc, Đài Loan'],['truongthanh','Vạn Lý Trường Thành, Trung Quốc'],['sapa','Sa Pa'],['santorini','Santorini, Hy Lạp'],['bali','Bali, Indonesia'],['singapore','Singapore'],['rome','Rome, Ý'],['hoian','Hội An'],['amsterdam','Amsterdam, Hà Lan'],['thuysi','Dãy Alps, Thụy Sĩ'],['newyork','New York, Mỹ'],['london','London, Anh']];
const FEASTS=[['tet','Tết này bên nhau'],['valentine','Valentine của hai đứa'],['quockhanh','Mừng ngày lễ lớn'],['trungthu','Trung thu ngắm trăng'],['noel','Giáng sinh ấm áp'],['nammoi','Chào năm mới'],['dongco','Kỷ niệm ngày yêu']];
const WEEK0=13; // để tuần 28/12/2026 bắt đầu ở cảnh đầu danh sách
let peek=null,skyTop='#2472b9';
const canh=Canh($('scene'));
// ở trang Nhà, màu nền trang theo màu trời để thanh trên cùng của điện thoại liền với tranh
const tint=()=>{const xa=$('v-nha').hidden||scrollY>innerHeight*.6,c=xa?'#edf4dc':skyTop;$('tren').hidden=!xa;if(tint.c===c)return;tint.c=c;document.documentElement.style.background=document.body.style.background=c;document.querySelector('meta[name=theme-color]').content=c};
addEventListener('scroll',tint,{passive:true});
new ResizeObserver(()=>document.documentElement.style.setProperty('--nav',$('nav').offsetHeight+'px')).observe($('nav'));
function sceneOf(t){
  const y=t.slice(0,4),md=t.slice(5),L=LUNAR[y],d=k=>num(t)-num(y+'-'+k);
  if(okDate(S.meta?.start)&&S.meta.start.slice(5)===md&&S.meta.start<t)return'dongco';
  if(md==='02-14')return'valentine';if(md==='12-31'||md==='01-01')return'nammoi';
  if(L&&d(L[0])>=-7&&d(L[0])<=6)return'tet';
  if(md==='02-13'||md==='02-12')return'valentine';
  if(['04-30','05-01','09-01','09-02'].includes(md))return'quockhanh';
  if(L&&d(L[1])>=-5&&d(L[1])<=0)return'trungthu';
  if(md>='12-18'&&md<='12-25')return'noel';
  return PLACES[(Math.floor((num(t)+3)/7)-WEEK0)%PLACES.length][0]; // tuần bắt đầu từ thứ Hai
}
function paintScene(){
  const h=new Date().getHours(),night=peek?peek.night:h<6||h>=18,k=peek?peek.k:sceneOf(today()),place=PLACES.find(p=>p[0]===k),name=(place||FEASTS.find(p=>p[0]===k))[1];
  $('where').textContent=peek||!place?name:'Tuần này: '+name;$('wish').hidden=!place||k==='thanhpho';$('wish').dataset.place=name;
  canh.set(k,night);skyTop=canh.top(k,night);tint();$('scene').setAttribute('aria-label',`Tranh động: chú thỏ trắng và chú cáo đeo kính bên nhau, ${name}, ${night?'buổi tối':'ban ngày'}`);
}

/* ---------- phóng to, thu nhỏ bản đồ: cam = {x,y: tâm nhìn, s: số px cho mỗi đơn vị bản đồ} ---------- */
var cam=null,camRaf=0;
const LAND={vn:[0,0,560,655],w:[0,40,972,415]};
function moveCam(){
  const svg=$('map'),w=svg.clientWidth,h=svg.clientHeight;if(!w||!h)return; // trang đang ẩn, ResizeObserver sẽ gọi lại
  const vn=mapKind==='vn',[X,Y,W,H]=LAND[mapKind],fit=Math.min(w/W,h/H),max=vn?14:20;
  if(!cam)cam=vn?{x:X+W/2,y:Y+H/2,s:fit}:{x:777,y:Y+H/2,s:Math.max(w/W,h/H)};
  cam.s=Math.min(Math.max(cam.s,fit),max);
  const hold=(c,a,len,px)=>px/cam.s>=len?a+len/2:Math.min(Math.max(c,a+px/cam.s/2),a+len-px/cam.s/2);
  cam.x=hold(cam.x,X,W,w);cam.y=hold(cam.y,Y,H,h);
  const s=cam.s;svg.setAttribute('viewBox',`${cam.x-w/s/2} ${cam.y-h/s/2} ${w/s} ${h/s}`);
  // chấm đảo, tim và chữ giữ cỡ dễ nhìn dù phóng to bao nhiêu
  const g=Math.min(1.8,Math.pow(s/fit,.35));
  for(const d of svg.querySelectorAll('circle.dot'))d.setAttribute('r',(vn?3:2.6)*g/s);
  for(const p of $('hearts').children)p.setAttribute('transform',`translate(${p.dataset.x-12*.7*g/s},${p.dataset.y-12*.7*g/s}) scale(${.7*g/s})`);
  for(const t of svg.querySelectorAll('text'))t.setAttribute('style',`font-size:${11*g/s}px`);
  svg.classList.toggle('near',s>fit*1.02||!vn);$('zin').disabled=s>=max*.999;$('zout').disabled=s<=fit*1.001;
}
const camSoon=()=>{camRaf||=requestAnimationFrame(()=>{camRaf=0;moveCam()})};
// phóng quanh một điểm trên màn hình, điểm đó đứng yên
function zoomAt(f,px,py){
  if(!cam)return;const b=$('map').getBoundingClientRect(),dx=(px??b.left+b.width/2)-b.left-b.width/2,dy=(py??b.top+b.height/2)-b.top-b.height/2;
  const s0=cam.s,[,,W,H]=LAND[mapKind],s=Math.min(Math.max(s0*f,Math.min(b.width/W,b.height/H)),mapKind==='vn'?14:20);
  cam.x+=dx/s0-dx/s;cam.y+=dy/s0-dy/s;cam.s=s;camSoon();
}
{const svg=$('map'),P=new Map();let went=0,drag=false;
  svg.addEventListener('pointerdown',e=>{if(e.button)return;if(!P.size){went=0;drag=false}P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size>1)drag=true});
  addEventListener('pointermove',e=>{
    const o=P.get(e.pointerId);if(!o||!cam)return;const n=[e.clientX,e.clientY];
    if(P.size===1){
      went+=Math.hypot(n[0]-o[0],n[1]-o[1]);if(went>6)drag=true;
      if(drag){cam.x-=(n[0]-o[0])/cam.s;cam.y-=(n[1]-o[1])/cam.s;camSoon()}
    }else{
      const q=[...P].find(([i])=>i!==e.pointerId)[1],d0=Math.hypot(o[0]-q[0],o[1]-q[1]),d1=Math.hypot(n[0]-q[0],n[1]-q[1]);
      cam.x-=(n[0]-o[0])/2/cam.s;cam.y-=(n[1]-o[1])/2/cam.s;
      if(d0>8&&d1>8)zoomAt(d1/d0,(n[0]+q[0])/2,(n[1]+q[1])/2);
    }
    P.set(e.pointerId,n);
  });
  for(const t of['pointerup','pointercancel'])addEventListener(t,e=>P.delete(e.pointerId));
  // kéo xong thì không tính là chạm vào một tỉnh
  svg.addEventListener('click',e=>{if(drag&&e.detail){e.stopPropagation();e.preventDefault()}drag=false},true);
  // hai ngón là của bản đồ, một ngón vẫn cuộn trang khi chưa phóng to
  svg.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
  svg.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoomAt(Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.012),e.clientX,e.clientY)},{passive:false});
  // đi bằng phím Tab thì đưa nơi đang chọn vào khung nhìn
  svg.addEventListener('focusin',e=>{if(!cam||!e.target.matches(':focus-visible')||!e.target.getBBox)return;const b=e.target.getBBox(),x=b.x+b.width/2,y=b.y+b.height/2;if(Math.abs(x-cam.x)>svg.clientWidth/cam.s*.45||Math.abs(y-cam.y)>svg.clientHeight/cam.s*.45){cam.x=x;cam.y=y;camSoon()}});
  new ResizeObserver(camSoon).observe(svg);
}

/* ---------- chuyển trang ---------- */
const VIEWS=['nha','kyniem','thu','muonlam','bando'];
function route(){
  const v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'nha';
  for(const x of VIEWS)$('v-'+x).hidden=x!==v;
  for(const a of document.querySelectorAll('#nav a'))a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  scrollTo(0,0);tint();
}
addEventListener('hashchange',route);

/* ---------- hộp thoại ---------- */
let ctx={};              // đang sửa gì: {id, bucket, keep:[mã ảnh cũ]}
let files=[];            // ảnh mới chọn, chưa tải lên
let drafts=[];           // các kỷ niệm nháp khi nhập nhiều ảnh
const opened=()=>document.querySelector('dialog[open]');
function open(n,vals={},c={}){
  opened()?.close();const d=$('d-'+n);ctx={...c};
  d.querySelector('form')?.reset();const e=d.querySelector('.err');if(e)e.textContent='';
  for(const b of d.querySelectorAll('.danger')){b.hidden=!c.id;b.textContent='Xoá';delete b.dataset.sure}
  for(const[i,v]of Object.entries(vals)){const f=$(i);if(f)f.type==='checkbox'?f.checked=!!v:f.value=v??''}
  d.showModal();d.scrollTop=0;
}
const clearFiles=()=>{files.forEach(f=>URL.revokeObjectURL(f.url));files=[]};
const sure=b=>{if(b.dataset.sure)return true;b.dataset.sure=1;b.textContent='Chạm lần nữa để xoá';setTimeout(()=>{delete b.dataset.sure;b.textContent='Xoá'},4000);return false};
const thumbs=()=>$('k-photos').innerHTML=[...(ctx.keep||[]).map((p,i)=>[src(p,1),'keep',i]),...files.map((f,i)=>[f.url,'new',i])].map(([u,k,i])=>`<div><img src="${esc(u)}" alt=""><button type="button" data-act="unphoto" data-k="${k}" data-i="${i}" aria-label="Bỏ ảnh này"></button></div>`).join('');
const regionOptions=()=>{const o=L=>[...L].sort((a,b)=>a[1].localeCompare(b[1],'vi')).map(r=>`<option value="${r[0]}">${esc(r[1])}</option>`).join('');return`<option value="">Chưa chọn</option><optgroup label="Việt Nam">${o(MAPS.vn)}</optgroup><optgroup label="Nước khác">${o(MAPS.w.filter(r=>r[0]!=='W-VNM'))}</optgroup>`};
$('k-region').innerHTML=regionOptions();
function memoryForm(m={},c={}){
  clearFiles();$('k-la').textContent='Lời của '+nameA();$('k-lb').textContent='Lời của '+nameB();
  $('k-capbox').hidden=!m.cap;$('k-head').textContent=c.id?'Sửa kỷ niệm':'Kỷ niệm mới';
  open('memory',{'k-title':m.title,'k-date':m.date||today(),'k-region':m.region||'','k-place':m.place,'k-cap':m.cap,'k-a':m.na,'k-b':m.nb},{...c,keep:[...(m.photos||[])]});thumbs();
}
function letterForm(){
  $('l-from').innerHTML=`<option value="a">${esc(nameA())}</option><option value="b">${esc(nameB())}</option>`;
  const y=new Date();const q=[['1 tháng nữa',iso(new Date(y.getFullYear(),y.getMonth()+1,y.getDate()))],['1 năm nữa',iso(new Date(y.getFullYear()+1,y.getMonth(),y.getDate()))]];
  if(okDate(S.meta?.start)&&until(nextYearly(S.meta.start))>0)q.unshift(['Ngày kỷ niệm tới',nextYearly(S.meta.start)]);
  $('l-quick').innerHTML=q.map(([t,d])=>`<button type="button" data-act="quick" data-d="${d}">${t}</button>`).join('');
  $('l-open').min=add(today(),1);open('letter',{'l-from':store('me')==='b'?'b':'a'});
}
function view(id){
  const m=S.memories.find(x=>x.id===id);if(!m)return;const ph=m.photos||[];
  $('view').innerHTML=(ph.length?`<div class="gal" id="gal" tabindex="0" aria-label="Ảnh">${ph.map((p,i)=>`<img src="${esc(src(p))}" alt="Ảnh ${i+1} của ${esc(m.title)}">`).join('')}</div>`:'')+(ph.length>1?'<div class="galnav"><button class="btn soft" data-act="gal" data-d="-1">Ảnh trước</button><button class="btn soft" data-act="gal" data-d="1">Ảnh sau</button></div>':'')
  +`<h2>${esc(m.title)}</h2><p class="meta">${esc([fmt(m.date),where(m)].filter(Boolean).join(' · '))}</p>`
  +(m.cap?`<div class="say c">${esc(m.cap)}</div>`:'')+(m.na?`<div class="say a"><b>${esc(nameA())}</b>${esc(m.na)}</div>`:'')+(m.nb?`<div class="say b"><b>${esc(nameB())}</b>${esc(m.nb)}</div>`:'')
  +`<footer><button class="btn danger" data-act="delmemory">Xoá</button><button class="btn soft" data-act="close">Đóng</button><button class="btn" data-act="editmemory">${m.na&&m.nb?'Sửa':'Thêm lời'}</button></footer>`;
  open('view',{},{id});
}
const gal=d=>$('gal')?.scrollBy({left:d*$('gal').clientWidth,behavior:'smooth'});
addEventListener('keydown',e=>{if($('d-view').open&&document.activeElement!==$('gal')&&/^Arrow(Left|Right)$/.test(e.key))gal(e.key==='ArrowLeft'?-1:1);
  if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('#map')&&e.target.dataset.id){e.preventDefault();place(e.target.dataset.id)}});
function readLetter(id){
  const l=S.letters.find(x=>x.id===id);if(!l)return;const n=until(l.open),who=esc(l.from==='b'?nameB():nameA());
  $('read').innerHTML=n>0?`<h2>${esc(l.title)}</h2><p style="margin-top:10px">${who} đã dán lá thư này. Còn ${n.toLocaleString('vi-VN')} ngày, tới ${fmt(l.open)} mới mở được.</p>`:`<h2>${esc(l.title)}</h2><p class="hint">${who} viết ngày ${fmt(l.wrote)}</p><p class="body">${esc(l.body??'Đang lấy thư, đóng rồi mở lại sau vài giây nhé.')}</p>`;
  $('read').innerHTML+='<footer><button class="btn danger" data-act="delletter">Xoá</button><button class="btn" data-act="close">Đóng</button></footer>';
  open('read',{},{id});
  if(n<=0&&!l.readAt&&l.body!=null)db.doc('letters/'+id).update({readAt:Date.now()}).catch(()=>{});
}
function place(id){
  const ms=byDate().filter(m=>m.region===id),marked=S.regions.some(r=>r.id===id),vn=id==='W-VNM';
  $('place').innerHTML=`<h2>${esc(regName(id))}</h2>`+(vn?'<p style="margin-top:10px">Chuyển sang bản đồ Việt Nam để đánh dấu từng tỉnh.</p>':ms.length?`<div class="cards" style="margin-top:16px">${ms.slice(0,30).map(card).join('')}</div>`:`<p style="margin-top:10px">${marked?'Hai đứa đã tới đây.':'Hai đứa đã tới đây chưa?'}</p>`)
  +`<footer><button class="btn soft" data-act="close">Đóng</button>${vn?'':`${ms.length?'':`<button class="btn soft" data-act="mark">${marked?'Bỏ đánh dấu':'Đã tới'}</button>`}<button class="btn" data-act="memoryhere">Thêm kỷ niệm ở đây</button>`}</footer>`;
  open('place',{},{id});
}

/* ---------- ảnh ---------- */
const load=u=>load[u]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{delete load[u];no({say:'Không tải được công cụ đọc file. Kiểm tra mạng rồi thử lại.'})};document.head.append(s)});
async function shrink(blob,dai=1800,net=.84){
  const u=URL.createObjectURL(blob);
  try{
    const im=new Image();im.src=u;await im.decode();
    const k=Math.min(1,dai/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');
    c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);
    const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
    const b=await new Promise(r=>c.toBlob(r,'image/jpeg',net));c.width=0;if(!b)throw 0;return b;
  }catch{throw{say:'Có ảnh không đọc được (có thể là HEIC hoặc file hỏng). Đổi sang JPG rồi thử lại.'}}
  finally{URL.revokeObjectURL(u)}
}
async function upload(blob){
  const to=await shrink(blob),nho=await shrink(to,560,.8);
  try{return(await assets.upload(to,nho)).id}catch(e){throw e?.say?e:{say:'Tải ảnh lên bị lỗi. Kiểm tra mạng rồi bấm Lưu lại.'}}
}
/* tìm tỉnh hoặc nước chứa toạ độ */
const rings={};
function locate(lat,lon){
  for(const k of['vn','w']){
    const p=MAPS.proj[k],x=(lon-p.lon0)*p.kx,y=(p.lat1-lat)*p.ky;let best=null,bd=k==='vn'?6:1.5;
    for(const r of MAPS[k]){
      const R=rings[r[0]]??=r[2].split('M').slice(1).map(s=>s.replace('Z','').split(' ').map(q=>q.split(',').map(Number)));
      let inside=false;
      for(const g of R)for(let i=0,j=g.length-1;i<g.length;j=i++){const[a,b]=g[i],[c,d]=g[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;const e=Math.hypot(a-x,b-y);if(e<bd){bd=e;best=r[0]}}
      if(inside)return r[0]==='W-VNM'?'':r[0];
    }
    if(best)return best==='W-VNM'?'':best;
  }
  return'';
}
async function inspect(f){
  let date='',region='',guess=false;
  try{
    await load('exifr.js');
    const x=await exifr.parse(f);
    const t=x?.DateTimeOriginal||x?.CreateDate;if(t instanceof Date&&!isNaN(t))date=iso(t);
    if(Number.isFinite(x?.latitude)&&Number.isFinite(x?.longitude))region=locate(x.latitude,x.longitude);
  }catch{}
  if(!date){const m=/(20\d\d)[-_]?(0[1-9]|1[0-2])[-_]?(0[1-9]|[12]\d|3[01])/.exec(f.name);if(m)date=m.slice(1).join('-')}
  if(!date){date=iso(new Date(f.lastModified||Date.now()));guess=true}
  return{date,region,guess};
}

/* ---------- nhập nhiều ảnh ---------- */
const imsg=t=>$('i-msg').textContent=t;
const dropDrafts=()=>{drafts.forEach(d=>d.url&&URL.revokeObjectURL(d.url));drafts=[];$('i-list').innerHTML='';$('i-save').hidden=true;$('i-pick').hidden=false;imsg('')};
function showDrafts(){
  $('i-pick').hidden=drafts.length>0;$('i-save').hidden=!drafts.length;
  $('i-list').innerHTML=drafts.map((d,i)=>`<div class="draft"><input type="checkbox" id="i-c${i}" ${d.on?'checked':''} aria-label="Lưu mục này">${d.url?`<img src="${d.url}" alt="" loading="lazy">`:'<div class="no"></div>'}<div class="f"><input id="i-t${i}" maxlength="120" value="${esc(d.title)}" aria-label="Tên kỷ niệm"><input type="date" id="i-d${i}" value="${d.date}" aria-label="Ngày"><small>${[d.blobs.length+' ảnh',regName(d.region),d.guess?'không rõ ngày chụp, nhớ kiểm tra lại':'',d.dup?'đã nhập trước đó':''].filter(Boolean).map(esc).join(' · ')}</small></div></div>`).join('');
  countDrafts();
}
const countDrafts=()=>{const n=drafts.filter(d=>d.on).length;$('i-save').textContent=`Lưu ${n} kỷ niệm`;$('i-save').disabled=!n};
$('i-list').addEventListener('input',e=>{const m=/^i-([ctd])(\d+)$/.exec(e.target.id);if(!m)return;const d=drafts[m[2]];if(m[1]==='c')d.on=e.target.checked;if(m[1]==='t')d.title=e.target.value;if(m[1]==='d')d.date=e.target.value;countDrafts()});
$('i-files').onchange=async e=>{
  const L=[...e.target.files];e.target.value='';if(!L.length)return;const g=new Map();let n=0;
  $('i-pick').hidden=true;
  for(const f of L){imsg(`Đang đọc ảnh ${++n} trên ${L.length}`);const x=await inspect(f);const k=x.date+x.guess;const d=g.get(k)||{...x,blobs:[],on:true,cap:''};d.region||=x.region;d.blobs.push(f);g.set(k,d)}
  drafts=[...g.values()].sort((a,b)=>b.date.localeCompare(a.date));
  drafts.forEach(d=>{d.title=d.region?`Ở ${regName(d.region)}`:`Ngày ${fmt(d.date)}`;d.url=URL.createObjectURL(d.blobs[0])});
  imsg(`${L.length} ảnh gom thành ${drafts.length} kỷ niệm. Bỏ tick cái không muốn giữ, đặt lại tên nếu thích.`);showDrafts();
};
const unmoji=s=>{try{return decodeURIComponent(escape(s))}catch{return s}}; // Instagram xuất chữ có dấu bị sai mã
$('i-zip').onchange=async e=>{
  const Z=[...e.target.files];e.target.value='';if(!Z.length)return;const err=$('d-import').querySelector('.err');err.textContent='';
  $('i-pick').hidden=true;
  try{
    imsg('Đang mở file zip, file lớn sẽ hơi lâu');
    await load('jszip.js');
    const all={},posts=[];
    for(const z of Z){const q=await JSZip.loadAsync(z).catch(()=>{throw{say:'Không mở được file zip này.'}});q.forEach((p,f)=>{if(!f.dir)all[p]=f})}
    const names=Object.keys(all);
    for(const p of names.filter(p=>/(^|\/)posts_\d+\.json$/.test(p))){const j=JSON.parse(await all[p].async('string'));posts.push(...(Array.isArray(j)?j:[j]))}
    if(!posts.length)throw{say:names.some(p=>/posts_\d+\.html$/.test(p))?'File này ở định dạng HTML. Xuất lại trên Instagram và chọn JSON nhé.':'Không thấy bài đăng nào trong file này. Kiểm tra xem lúc xuất đã chọn Bài viết và JSON chưa.'};
    const find=u=>all[u]||all[names.find(n=>n.endsWith('/'+u))];
    const have=new Set(S.memories.map(m=>m.id));let vid=0;
    for(const p of posts){
      const M=p.media||[],t=p.creation_timestamp||M[0]?.creation_timestamp;if(!t)continue;
      const pics=M.filter(x=>/\.(jpe?g|png|webp|heic)$/i.test(x.uri||'')&&find(x.uri));vid+=M.length-pics.length;if(!pics.length)continue;
      const cap=unmoji(p.title||M[0]?.title||'').trim(),date=iso(new Date(t*1000)),id='ig-'+t,ex=M.map(x=>x.media_metadata?.photo_metadata?.exif_data||[]).flat().find(x=>x.latitude&&x.longitude);
      const first=await find(pics[0].uri).async('blob'),line=cap.split('\n')[0];
      drafts.push({id,date,cap,title:line?(line.length>70?line.slice(0,68).trimEnd()+'…':line):`Ngày ${fmt(date)}`,region:ex?locate(+ex.latitude,+ex.longitude):'',blobs:pics.map(x=>find(x.uri)),url:URL.createObjectURL(first),on:!have.has(id),dup:have.has(id)});
      imsg(`Đã đọc ${drafts.length} bài đăng`);
    }
    drafts.sort((a,b)=>b.date.localeCompare(a.date));
    if(!drafts.length)throw{say:'File không có ảnh nào. Nếu Instagram chia nhiều file zip, chọn tất cả cùng lúc.'};
    imsg(`Tìm thấy ${drafts.length} bài có ảnh.${vid?` Bỏ qua ${vid} video hoặc ảnh thiếu file.`:''} Bỏ tick cái không muốn giữ.`);showDrafts();
  }catch(x){dropDrafts();err.textContent=x?.say||'Không đọc được file này.'}
};
async function saveDrafts(){
  need();const L=drafts.filter(d=>d.on);let n=0;
  for(const d of L){
    if(!okDate(d.date)||!d.title.trim())throw{say:'Có mục thiếu tên hoặc ngày.'};
    d.ids??=[];
    for(let i=d.ids.length;i<d.blobs.length;i++){imsg(`Đang lưu ${n+1} trên ${L.length}, ảnh ${i+1} trên ${d.blobs.length}`);const b=d.blobs[i];d.ids.push(await upload(b instanceof Blob?b:await b.async('blob')))}
    await db.doc('memories/'+(d.id??=crypto.randomUUID())).set({title:d.title.trim(),date:d.date,region:d.region||'',place:'',cap:d.cap||'',na:'',nb:'',photos:d.ids,at:Date.now()});
    d.on=false;d.dup=true;n++;
  }
  dropDrafts();location.hash='kyniem';say(`Đã lưu ${n} kỷ niệm`);
}

/* ---------- lưu form ---------- */
const val=i=>$(i).value.trim();
const SAVE={
  vao:()=>Kho.vao(val('v-ma')).then(()=>note('')),
  async meta(){need();await db.doc('meta/couple').set({a:val('m-a'),b:val('m-b'),start:val('m-start')})},
  async event(){need();await db.doc('events/'+(ctx.id||crypto.randomUUID())).set({title:val('e-title'),date:val('e-date'),yearly:$('e-yearly').checked})},
  async memory(c,btn){
    need();const old=S.memories.find(m=>m.id===c.id);
    while(files.length){btn.textContent=`Còn ${files.length} ảnh`;const id=await upload(files[0].blob);c.keep.push(id);URL.revokeObjectURL(files.shift().url)}
    const d={title:val('k-title'),date:val('k-date'),region:val('k-region'),place:val('k-place'),cap:val('k-cap'),photos:c.keep,at:old?.at||Date.now()};
    // chỉ ghi lời nào vừa sửa, để hai người sửa cùng lúc không đè nhau
    if(!old||val('k-a')!==(old.na||''))d.na=val('k-a');if(!old||val('k-b')!==(old.nb||''))d.nb=val('k-b');
    const id=c.id||(c.newId??=crypto.randomUUID()),ref=db.doc('memories/'+id);
    await(old?ref.update(d):ref.set(d));
    for(const p of old?.photos||[])if(!c.keep.includes(p))assets?.delete(p).catch(()=>{});
    if(c.bucket)await db.doc('bucket/'+c.bucket).update({mem:id}).catch(()=>{});
    say('Đã lưu kỷ niệm');
  },
  async letter(){need();if(until(val('l-open'))<1)throw{say:'Ngày mở phải từ ngày mai trở đi.'};store('me',val('l-from'));await db.doc('letters/'+(ctx.newId??=crypto.randomUUID())).set({from:val('l-from'),title:val('l-title'),body:$('l-body').value,open:val('l-open'),wrote:today()});say('Đã dán thư')},
  import:saveDrafts
};
for(const f of document.querySelectorAll('dialog form'))f.addEventListener('submit',async e=>{
  e.preventDefault();const d=f.closest('dialog'),b=f.querySelector('footer .btn:last-child'),err=f.querySelector('.err'),t=b.textContent;
  if(b.disabled)return;err.textContent='';b.disabled=true;d.dataset.busy=1;
  try{await SAVE[d.id.slice(2)](ctx,b);b.disabled=false;b.textContent=t;delete d.dataset.busy;d.close()}
  catch(x){b.disabled=false;b.textContent=t;delete d.dataset.busy;err.textContent=words(x);if(d.id==='d-memory')thumbs();if(d.id==='d-import'){showDrafts();imsg('')}}
});
for(const d of document.querySelectorAll('dialog'))d.addEventListener('cancel',e=>{if(d.dataset.busy||d.id==='d-vao')e.preventDefault()});
$('d-memory').addEventListener('close',clearFiles);$('d-import').addEventListener('close',dropDrafts);
$('k-files').onchange=async e=>{
  const L=[...e.target.files];e.target.value='';const fresh=!files.length&&!ctx.keep.length&&!ctx.id;
  files.push(...L.map(blob=>({blob,url:URL.createObjectURL(blob)})));thumbs();
  if(fresh&&L[0]){const x=await inspect(L[0]);if(!x.guess&&$('k-date').value===today())$('k-date').value=x.date;if(x.region&&!$('k-region').value)$('k-region').value=x.region}
};
const addBucket=async t=>{need();await db.doc('bucket/'+crypto.randomUUID()).set({title:t,done:false,at:Date.now()})};
$('badd').onsubmit=async e=>{e.preventDefault();const t=val('btitle');if(!t)return;try{await addBucket(t);$('btitle').value=''}catch(x){say(words(x))}};
$('q').oninput=()=>draw.timeline();
$('pick').onchange=e=>{const v=e.target.value;e.target.value='';if(v)place(v)};

const ACT={
  close:()=>{const d=opened();if(d&&!d.dataset.busy)d.close()},
  thoat:async b=>{if(b.dataset.sure)return Kho.ra();b.dataset.sure=1;b.textContent='Chạm lần nữa để thoát';setTimeout(()=>{delete b.dataset.sure;b.textContent='Thoát khỏi máy này'},4000)},
  meta:()=>open('meta',{'m-a':S.meta?.a,'m-b':S.meta?.b,'m-start':S.meta?.start}),
  event:b=>{const e=S.events.find(x=>x.id===b.dataset.id);open('event',e?{'e-title':e.title,'e-date':e.date,'e-yearly':e.yearly}:{},e?{id:e.id}:{})},
  del:async b=>{if(sure(b)){await db.doc('events/'+ctx.id).delete();opened()?.close()}},
  shuffle:()=>{const L=S.memories.filter(m=>m.id!==recallId);recallId=L[Math.floor(Math.random()*L.length)]?.id;draw.home()},
  // lần lượt xem mọi cảnh: bản sáng rồi bản tối, hết vòng thì về cảnh của hôm nay
  scene:()=>{const all=[...PLACES,...FEASTS].flatMap(p=>[{k:p[0],night:false},{k:p[0],night:true}]);if(!peek){const c=sceneOf(today()),h=new Date().getHours(),n=h<6||h>=18;peek={k:c,night:!n,from:c,left:all.length-1}}else{const i=all.findIndex(a=>a.k===peek.k&&a.night===peek.night),q=peek.left-1;peek=q>0?{...all[(i+1)%all.length],left:q}:null}paintScene()},
  wish:async b=>{const t='Đi '+b.dataset.place;if(S.bucket.some(x=>x.title===t)){say('Đã có trong Muốn làm rồi');return}await addBucket(t);say('Đã thêm vào Muốn làm','Xem',()=>location.hash='muonlam')},
  goletters:()=>location.hash='thu',
  memory:b=>{const x=S.bucket.find(i=>i.id===b.dataset.bucket);memoryForm(x?{title:x.title,date:x.on}:{},x?{bucket:x.id}:{})},
  memoryhere:()=>memoryForm({region:ctx.id}),
  editmemory:()=>memoryForm(S.memories.find(m=>m.id===ctx.id),{id:ctx.id}),
  delmemory:async b=>{if(!sure(b))return;const m=S.memories.find(x=>x.id===ctx.id);await db.doc('memories/'+ctx.id).delete();opened()?.close();for(const p of m?.photos||[])assets?.delete(p).catch(()=>{})},
  view:b=>view(b.dataset.id),gal:b=>gal(+b.dataset.d),
  unphoto:b=>{const i=+b.dataset.i;if($('d-memory').dataset.busy)return;b.dataset.k==='keep'?ctx.keep.splice(i,1):URL.revokeObjectURL(files.splice(i,1)[0].url);thumbs()},
  import:()=>{dropDrafts();open('import')},
  letter:letterForm,quick:b=>$('l-open').value=b.dataset.d,read:b=>readLetter(b.dataset.id),
  delletter:async b=>{if(sure(b)){await db.doc('letters/'+ctx.id).delete();opened()?.close()}},
  idea:b=>addBucket(b.textContent),
  tick:async b=>{need();const x=S.bucket.find(i=>i.id===b.dataset.id),done=!x.done;await db.doc('bucket/'+x.id).update({done,on:done?today():''});if(done&&!x.mem)say('Xong một điều!','Ghi thành kỷ niệm',()=>memoryForm({title:x.title},{bucket:x.id}))},
  delbucket:async b=>{need();const x=S.bucket.find(i=>i.id===b.dataset.id),{id,...d}=x;await db.doc('bucket/'+id).delete();say('Đã xoá','Hoàn tác',()=>db.doc('bucket/'+id).set(d).catch(e=>say(words(e))))},
  map:b=>{mapKind=b.dataset.m;for(const s of document.querySelectorAll('.seg button'))s.setAttribute('aria-pressed',s===b);draw.map()},
  down:()=>$('below').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}),
  zoom:b=>zoomAt(+b.dataset.d>0?1.7:1/1.7),
  place:b=>place(b.dataset.id),
  mark:async()=>{need();const r=db.doc('regions/'+ctx.id);await(S.regions.some(x=>x.id===ctx.id)?r.delete():r.set({at:Date.now()}));opened()?.close()}
};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;try{await ACT[b.dataset.act](b)}catch(x){say(words(x))}});

paintScene();route();draw.timeline();draw.letters();draw.bucket();draw.map();connect();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
// qua nửa đêm thì đếm lại
let last=today();setInterval(()=>{if(!peek)paintScene();if(today()!==last){last=today();draw.home();draw.letters()}},60000);
}
