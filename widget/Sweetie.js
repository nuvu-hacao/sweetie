// Widget Sweetie cho app Scriptable (iPhone). Dán cả file vào một script mới, bấm chạy một lần để nhập mã.
// Mã nằm trong Keychain của máy, không nằm trong file này.
const WEB='https://nuvu-hacao.github.io/sweetie/',KHOA='sweetie.ma';
const LUNAR={"2026":["02-17","09-25"],"2027":["02-06","09-15"],"2028":["01-26","10-03"],"2029":["02-13","09-22"],"2030":["02-02","09-12"],"2031":["01-23","10-01"],"2032":["02-11","09-19"],"2033":["01-31","09-08"],"2034":["02-19","09-26"],"2035":["02-08","09-16"],"2036":["01-28","10-04"],"2037":["02-15","09-24"],"2038":["02-04","09-13"],"2039":["01-24","10-02"],"2040":["02-12","09-20"],"2041":["02-01","09-09"],"2042":["01-22","09-28"],"2043":["02-10","09-17"],"2044":["01-30","10-05"],"2045":["02-17","09-25"],"2046":["02-06","09-15"],"2047":["01-26","10-04"],"2048":["02-14","09-22"],"2049":["02-02","09-11"],"2050":["01-23","09-30"]};
const CANH=['thanhpho','dalat','halong','seoul','nhatban','phuquoc','paris','hue','bangkok','daibac','truongthanh','sapa','santorini','bali','singapore','rome','hoian','amsterdam','thuysi','newyork','london'],WEEK0=13;
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const num=s=>{const[y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)/864e5};
const nay=iso(new Date()),con=s=>num(s)-num(nay),so=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.');
const fm=FileManager.local(),tep=n=>fm.joinPath(fm.cacheDirectory(),'sweetie-'+n);
const nho=(n,v)=>{const p=tep(n+'.json');if(v!==undefined)return fm.writeString(p,JSON.stringify(v));try{return JSON.parse(fm.readString(p))}catch{return null}};

// cùng cách chọn cảnh với app.js: ngày lễ trước, còn lại mỗi tuần một nơi
function canh(t,start){
  const y=t.slice(0,4),md=t.slice(5),L=LUNAR[y],d=k=>num(t)-num(y+'-'+k);
  if(start&&start.slice(5)===md&&start<t)return'dongco';
  if(md==='02-14')return'valentine';if(md==='12-31'||md==='01-01')return'nammoi';
  if(L&&d(L[0])>=-7&&d(L[0])<=6)return'tet';
  if(md==='02-13'||md==='02-12')return'valentine';
  if(['04-30','05-01','09-01','09-02'].includes(md))return'quockhanh';
  if(L&&d(L[1])>=-5&&d(L[1])<=0)return'trungthu';
  if(md>='12-18'&&md<='12-25')return'noel';
  return CANH[(Math.floor((num(t)+3)/7)-WEEK0)%CANH.length];
}

// chỉ giữ tên, ngày yêu và các ngày đặc biệt; mất mạng thì dùng bản lần trước
async function layKho(ma){
  const cu=nho('kho')||{};
  try{
    const c=await new Request(WEB+'config.js?'+Date.now()).loadString(),url=/KHO_URL='([^']+)'/.exec(c)?.[1];
    if(!url)return{...cu,loi:'App chưa nối kho'};
    const r=new Request(url);r.method='POST';r.timeoutInterval=20;r.headers={'content-type':'text/plain'};r.body=JSON.stringify({ma,viec:'xem',ban:cu.ban||''});
    const j=await r.loadJSON();
    if(j.loi)return{...cu,loi:j.loi==='sai_ma'?'Mã chưa đúng':'Kho chưa sẵn sàng',sai:j.loi==='sai_ma'};
    if(!j.docs)return cu;
    const moi={ban:j.ban,cap:j.docs['meta/couple']||null,ngay:Object.keys(j.docs).filter(k=>k.startsWith('events/')).map(k=>j.docs[k])};
    nho('kho',moi);return moi;
  }catch{return cu.cap?cu:{loi:'Chưa có mạng'}}
}
async function layAnh(ten){
  const p=tep(ten);
  if(fm.fileExists(p))return fm.readImage(p);
  try{
    const im=await new Request(WEB+'widget/'+ten).loadImage();
    for(const f of fm.listContents(fm.cacheDirectory()))if(/^sweetie-.*\.jpg$/.test(f)&&!f.includes(ten.split('-')[0]))fm.remove(fm.joinPath(fm.cacheDirectory(),f));
    fm.writeImage(p,im);return im;
  }catch{ // mất mạng: dùng tạm tranh cùng cỡ đã có
    const f=fm.listContents(fm.cacheDirectory()).find(f=>/^sweetie-.*\.jpg$/.test(f)&&f.endsWith(ten.split('-')[2]));
    return f?fm.readImage(fm.joinPath(fm.cacheDirectory(),f)):null;
  }
}
const hangNam=s=>{const y=+nay.slice(0,4),t=y+s.slice(4);return con(t)<0?(y+1)+s.slice(4):t};
function sapToi(k){
  const L=[],st=k.cap?.start;
  if(st){const n=-con(st),h=(Math.floor(Math.max(n-1,0)/100)+1)*100;L.push([so(h)+' ngày bên nhau',h-n]);const y=hangNam(st),nam=y.slice(0,4)-st.slice(0,4);if(nam>0)L.push(['Kỷ niệm '+nam+' năm',con(y)])}
  for(const e of k.ngay||[]){const c=con(e.yearly?hangNam(e.date):e.date);if(c>=0)L.push([e.title,c])}
  return L.sort((a,b)=>a[1]-b[1])[0];
}

async function ve(k,co){
  const w=new ListWidget(),gio=new Date().getHours(),toi=gio<6||gio>=18,st=k.cap?.start,n=st?so(Math.abs(con(st))):'…',sap=sapToi(k),dong=sap&&(sap[1]?`${sap[1]} ngày nữa: ${sap[0]}`:`Hôm nay: ${sap[0]}`);
  w.url=WEB;
  const moc=new Date();moc.setHours(gio<6?6:gio<18?18:24,1,0,0);const h3=new Date(Date.now()+3*36e5);w.refreshAfterDate=moc<h3?moc:h3;
  if(co.startsWith('accessory')){ // màn hình khoá
    if(co==='accessoryInline'){w.addText(`♥ ${n} ngày`);return w}
    if(co==='accessoryCircular'){w.addAccessoryWidgetBackground=true;const a=w.addText(n);a.font=Font.boldRoundedSystemFont(16);a.centerAlignText();a.minimumScaleFactor=.6;a.lineLimit=1;const b=w.addText('ngày');b.font=Font.systemFont(10);b.centerAlignText();return w}
    const a=w.addText(`♥ ${n} ngày`);a.font=Font.boldRoundedSystemFont(17);if(dong){const b=w.addText(dong);b.font=Font.systemFont(12);b.lineLimit=2}return w;
  }
  const vua=co==='medium',anh=await layAnh(`${canh(nay,st)}-${toi?'toi':'sang'}-${vua?'vua':'nho'}.jpg`);
  if(anh)w.backgroundImage=anh;else w.backgroundColor=new Color(toi?'#1b2c6b':'#2f7fc6');
  w.setPadding(vua?16:11,vua?18:12,vua?14:10,vua?170:12);
  const chu=(t,f,min=.7)=>{const x=w.addText(t);x.font=f;x.textColor=Color.white();x.shadowColor=new Color('#0c1d3a',.75);x.shadowRadius=3;x.lineLimit=1;x.minimumScaleFactor=min;if(!vua)x.centerAlignText();return x};
  if(k.loi&&!st){chu('Sweetie',Font.boldRoundedSystemFont(18));chu(k.loi,Font.mediumSystemFont(12));w.addSpacer();return w}
  if(vua)w.addSpacer();
  chu(`${k.cap?.a||''} và ${k.cap?.b||''}`,Font.semiboldRoundedSystemFont(vua?14:11));
  chu(n,Font.heavyRoundedSystemFont(vua?44:28));
  if(vua){chu(con(st)<=0?'ngày bên nhau':'ngày nữa là bắt đầu',Font.semiboldRoundedSystemFont(13));w.addSpacer();if(dong)chu(dong,Font.mediumSystemFont(12)).lineLimit=2}
  else w.addSpacer();
  return w;
}
async function hoiMa(){
  const a=new Alert();a.title='Sweetie';a.message='Nhập mã của hai đứa. Mã chỉ lưu trong máy này.';a.addTextField('Mã');a.addAction('Lưu');a.addCancelAction('Thôi');
  if(await a.presentAlert()<0)return;Keychain.set(KHOA,a.textFieldValue(0).trim());nho('kho',{});
}
let k={loi:'Mở Scriptable để nhập mã'};
if(!Keychain.contains(KHOA)&&!config.runsInWidget)await hoiMa();
if(Keychain.contains(KHOA)){k=await layKho(Keychain.get(KHOA));if(k.sai&&!config.runsInWidget){await hoiMa();k=await layKho(Keychain.get(KHOA))}}
const w=await ve(k,config.widgetFamily||'medium');
if(config.runsInWidget)Script.setWidget(w);else await w.presentMedium();
Script.complete();
