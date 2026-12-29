// Kho chung: nói chuyện với Apps Script trong Google Sheet của hai đứa. Giữ một bản sao trên máy để mở app là thấy ngay.
window.Kho=(()=>{
  const KEY='nha.kho',MA='nha.ma',ANH='nha-anh-v1',TRONG='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==#anh=';
  const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{return null}};
  let ma=ls(MA)||'',ban='',docs={},subs=[],cho=0,hang=Promise.resolve(),moi=false,nghe={};
  try{const c=JSON.parse(ls(KEY)||'{}');docs=c.docs||{};ban=c.ban||''}catch{}
  const loi=(code,say)=>Object.assign(new Error(code),{code,say});
  async function goi(viec,them={},dung=ma){
    if(!window.KHO_URL)throw loi('chua_noi','App chưa được nối với Google Sheet.');
    let r;
    try{
      const c=new AbortController(),t=setTimeout(()=>c.abort(),viec==='anh'?90000:30000);
      // text/plain để trình duyệt gửi thẳng, Apps Script không trả lời được câu hỏi CORS trước
      const p=await fetch(KHO_URL,{method:'POST',body:JSON.stringify({ma:dung,viec,...them}),headers:{'content-type':'text/plain;charset=utf-8'},signal:c.signal,credentials:'omit'});
      r=await p.json();clearTimeout(t);
    }catch{throw loi('mang')}
    if(r.loi==='sai_ma'){if(dung===ma)nghe.khoa?.();throw loi('sai_ma','Mã chưa đúng.')}
    if(r.loi)throw loi(r.loi,r.loi==='chua_cai'?'Kho chưa cài xong: chạy hàm caiDat trong Apps Script, và mã ở ô B1 cần ít nhất 10 ký tự.':/xoá|dài quá/.test(r.chi_tiet||'')?r.chi_tiet+'.':undefined);
    return r;
  }
  const cat=()=>ls(KEY,JSON.stringify({ban,docs}));
  const bao=k=>subs.forEach(s=>(!k||s.k===k)&&s.f());
  // mọi lượt đọc và ghi đi lần lượt, để bản cũ không đè lên thứ vừa lưu
  const xep=fn=>{const p=hang.then(fn);hang=p.catch(()=>{});return p};
  const nhan=r=>{ban=r.ban;if(r.docs){docs=r.docs}const dau=!moi;moi=true;cat();if(r.docs||dau)bao()};
  const xem=()=>xep(async()=>{const r=await goi('xem',{ban});if(!cho)nhan(r)}).then(()=>nghe.on?.(),e=>{nghe.loi?.(e);throw e});
  function ghi(p,viec,d){
    const k=p.split('/')[0],cu=docs[p];
    if(viec==='update'&&!cu)return Promise.reject(loi('mat','Mục này đã bị xoá.'));
    if(viec==='delete')delete docs[p];else docs[p]=JSON.parse(JSON.stringify(viec==='update'?{...cu,...d}:d));
    cho++;bao(k);
    return xep(()=>goi('ghi',{ops:[{p,viec,d}]})).then(()=>{cho--;ban='';cat();setTimeout(()=>xem().catch(()=>{}),300)},e=>{cho--;if(cu===undefined)delete docs[p];else docs[p]=cu;bao(k);throw e});
  }
  const snap=p=>({id:p.slice(p.indexOf('/')+1),exists:p in docs,data:()=>docs[p]&&structuredClone(docs[p]),metadata:{fromCache:!moi}});
  const theo=(k,f)=>{subs.push({k,f});if(moi||Object.keys(docs).length)setTimeout(f)};
  const db={
    doc:p=>({onSnapshot:f=>theo(p.split('/')[0],()=>f(snap(p))),set:d=>ghi(p,'set',d),update:d=>ghi(p,'update',d),delete:()=>ghi(p,'delete')}),
    collection:c=>({onSnapshot:f=>theo(c,()=>f({docs:Object.keys(docs).filter(p=>p.startsWith(c+'/')).map(snap),metadata:{fromCache:!moi}}))})
  };

  /* ảnh: mã dạng <ảnh lớn>.<ảnh nhỏ>, tải về một lần rồi giữ trong máy */
  const url={},viecAnh=[];let chay=0;
  const kho=()=>window.caches?caches.open(ANH).catch(()=>null):Promise.resolve(null);
  const giu=async(id,b)=>{url[id]=URL.createObjectURL(b);const c=await kho();await c?.put('_anh/'+id,new Response(b)).catch(()=>{})};
  const b64=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(b)});
  const tai={};
  const lay=id=>tai[id]??=(async()=>{
    if(url[id])return url[id];
    const s=await(await kho())?.match('_anh/'+id);if(s)return url[id]=URL.createObjectURL(await s.blob());
    if(chay>=4)await new Promise(r=>viecAnh.push(r));chay++;
    try{const r=await goi('layanh',{id}),u=Uint8Array.from(atob(r.b),c=>c.charCodeAt(0));await giu(id,new Blob([u],{type:'image/jpeg'}));return url[id]}
    finally{chay--;viecAnh.shift()?.()}
  })().catch(e=>{delete tai[id];throw e});
  const thay=im=>{const id=im.src.split('#anh=')[1];if(!id)return;im.classList.add('cho');lay(id).then(u=>{if(im.src.endsWith('#anh='+id)){im.src=u;im.classList.remove('cho')}},()=>{im.classList.remove('cho');im.alt='Chưa tải được ảnh'})};
  const io=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);thay(e.target)}}),{rootMargin:'400px'});
  new MutationObserver(M=>{for(const m of M)for(const n of m.addedNodes)if(n.nodeType===1)for(const im of n.matches('img')?[n]:n.querySelectorAll('img'))if(im.src.includes('#anh='))io.observe(im)}).observe(document.documentElement,{childList:true,subtree:true});
  const assets={
    async upload(to,nho){const r=await goi('anh',{to:await b64(to),nho:await b64(nho)}),[a,b]=r.id.split('.');await Promise.all([giu(a,to),giu(b,nho)]);return{id:r.id}},
    async delete(id){await goi('xoaanh',{id});const c=await kho();for(const i of id.split('.')){delete url[i];delete tai[i];await c?.delete('_anh/'+i)}}
  };
  const hien=()=>{if(document.visibilityState==='visible'&&ma&&!cho)xem().catch(()=>{})};
  document.addEventListener('visibilitychange',hien);setInterval(hien,25000);
  return{db,assets,xem,nghe,
    co:()=>!!ma,
    url(id,nho){const[a,b]=String(id).split('.'),i=nho&&b||a;return/^[\w-]+$/.test(i)?url[i]||TRONG+i:''},
    async vao(m){m=m.trim();const r=await goi('xem',{ban:''},m);ma=m;ls(MA,m);nhan(r)},
    async ra(){ma='';docs={};ban='';moi=false;ls(MA,null);ls(KEY,null);await window.caches?.delete(ANH);location.reload()}
  };
})();
