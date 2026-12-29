(()=>{
// Thỏ (a) và cáo (b): áo trơn một màu, mắt chấm. Gốc toạ độ: giữa hai bạn, sát đất. t: giây; mỗi khung hình vẽ lại một lần.
const CACHE=new Map();
const couple=(x,o,t,night)=>{
const P=d=>{let p=CACHE.get(d);if(!p){p=new Path2D(d);if(CACHE.size<600)CACHE.set(d,p)}return p};
const n=c=>{if(!night||c[0]!=='#')return c;let q=CACHE.get('n'+c);if(!q){const v=parseInt(c.slice(1),16),f=(a,b)=>Math.round(a*.8+b*.2);q=`rgb(${f(v>>16,40)},${f(v>>8&255,44)},${f(v&255,120)})`;CACHE.set('n'+c,q)}return q};
const F=(d,f)=>{x.fillStyle=n(f);x.fill(P(d))};
const I='#4a2c3a',L=(d,w,s=I)=>{x.strokeStyle=n(s);x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke(P(d))};
const LL=(q,w,s)=>{x.strokeStyle=n(s);x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(q[0],q[1]);x.quadraticCurveTo(q[2],q[3],q[4],q[5]);x.stroke()}; // tay cử động
const E=(X,Y,a,b,f,r=0)=>{x.fillStyle=n(f);x.beginPath();x.ellipse(X,Y,a,b,r,0,7);x.fill()};
const at=(X,Y,a,fn,sx=1,sy=1)=>{x.save();x.translate(X,Y);x.rotate(a*Math.PI/180);x.scale(sx,sy);fn();x.restore()};
const two=(d,f,g,s)=>{F(d,f);x.save();x.clip(P(d));F(s,g);x.restore()};
const W='#ffffff',WS='#ebe3ef',K='#f28c40',KS='#d8712a',CR='#fff0dc',pose=o.pose,c=o.col,S=(w,p=0)=>Math.sin(t*w+p);
// chớp mắt: đóng nhanh, mở nhanh; vẫy tai thỉnh thoảng
const blink=(per,off)=>{const p=(t+off)%per;return p<.16?Math.max(.12,Math.abs(p-.08)/.08):1};
const flick=(per,off)=>{const p=(t+off)%per;return p<.6?Math.sin(p/.6*Math.PI*3)*(1-p/.6):0};
const eye=(X,Y,shut,b)=>{if(shut)L(`M${X-7} ${Y+2}Q${X} ${Y-7} ${X+7} ${Y+2}`,3.2);else at(X,Y,0,()=>{E(0,0,6,6,I);if(b>.6)E(-2,-2,2,2,'#ffffff')},1,b)};
function rabbit(shut,laugh){ // gốc: cằm
  const b=blink(4.3,1);
  at(-22,-82,S(1.3)*1.6+flick(7,2)*9,()=>{two('M-12 8C-32-70-8-86-4-84C18-84 16-8 12 6Z',W,WS,'M8-98H32V22H4Q12-48 8-98Z');F('M-4-2C-16-56-4-70-2-70C10-60 8-16 4-2Z','#ffb3c1')});
  at(23,-76,S(1.3,.7)*1.8+flick(7,5.2)*9,()=>{two('M-13 0C-11-82 11-88 17-88C39-74 17-4 13 8Z',W,WS,'M13-104H47V16H-1Q17-54 13-104Z');F('M-3-6C1-60 11-70 15-72C23-58 11-18 7-4Z','#ffb3c1')});
  two('M0-96C34-96 57-76 57-47C57-17 34 2 0 2S-57-17-57-47C-57-76-34-96 0-96Z',W,WS,'M32-110H80V20H-10Q48-10 32-110Z');
  eye(-18,-48,shut,b);eye(20,-48,shut,b);E(-32,-32,9,6,'#ffb3c1');E(34,-32,9,6,'#ffb3c1');
  if(laugh){F('M-8-37Q1-33 10-37Q9-21 1-21T-8-37Z','#8e3340');E(1,-24,4.5,2.8,'#ff9aa8')}else L('M-7-36q4 6 8 0q4 6 8 0',3);
}
function fox(shut){
  const b=blink(5.1,3.2);
  at(-28,-84,flick(8,4)*7,()=>{F('M-22 30L-18-28Q-15-36-7-29L20-4Z',K);F('M-13 10L-10-15L6 0Z','#7b4030')});
  at(28,-84,flick(8,.5)*7,()=>{F('M22 30L18-28Q15-36 7-29L-20-4Z',KS);F('M13 10L10-15L-6 0Z','#7b4030')});
  const h='M0-92C34-92 54-74 57-48C60-36 65-31 70-26C58-22 46-10 32-3Q16 4 0 4T-32-3C-46-10-58-22-70-26C-65-31-60-36-57-48C-54-74-34-92 0-92Z';two(h,K,KS,'M34-110H90V20H-6Q52-10 34-110Z');
  x.save();x.clip(P(h));F('M-80-34C-54-44-32-36-17-24Q0-40 17-24C32-36 54-44 80-34V20H-80Z',CR);F('M42-60Q48-18 4 8H90V-60Z','rgba(200,130,80,.2)');x.restore();
  eye(-22,-46,shut,b);eye(22,-46,shut,b);for(const s of[-1,1]){x.strokeStyle=n('#3b3140');x.lineWidth=2.8;x.beginPath();x.arc(s*22,-46,14,0,7);x.stroke()}L('M-8-48Q0-52 8-48',2.8,'#3b3140');
  E(0,-21,7,5,I);L('M-8-11Q0-4 8-11',3);
}
const near=pose==='khoac',xa=near?-58:-64,xb=near?60:66,ba=S(1.9),bb=S(1.9,.9); // nhịp thở
const body=(X,f,g,k)=>at(X,0,0,()=>two('M-49-58C-49-94-30-112 0-112S49-94 49-58V-22Q49 0 25 0H-25Q-49 0-49-22Z',f,g,'M22-120Q38-54 16 6H60V-120Z'),1+k*.007,1+k*.012);
const foot=(X,f,g)=>{E(X-21,-2,19,9.5,f);E(X+21,-2,19,9.5,g)};
E(0,2,156,13,'rgba(30,70,30,.2)');
at(xb+30,-14,S(2.1)*5,()=>{two('M0 0C34 10 68-12 66-50C65-72 52-86 38-92C42-72 34-56 18-46C4-36-4-22 0 0Z',K,KS,'M52-96Q60-32 4 8H94V-96Z');F('M38-92C52-86 65-72 66-54Q56-64 48-58Q44-68 34-68Q41-80 38-92Z',CR)});
body(xb,c.b,c.bs,bb);foot(xb,K,KS);body(xa,c.a,c.as,ba);foot(xa,W,WS);
const hold=pose==='tua';
// một cánh tay: ống tay áo, cẳng tay lông, bàn tay tròn; mọc từ vai, buông tự nhiên
const arm=(sx,sy,ex,ey,bend,sl,fur)=>{const mx=(sx+ex)/2+bend,my=(sy+ey)/2,q=.56,u=1-q,px=u*u*sx+2*u*q*mx+q*q*ex,py=u*u*sy+2*u*q*my+q*q*ey;
  LL([sx,sy,mx,my,ex,ey],13.5,fur);E(ex,ey,8.6,8.6,fur);LL([sx,sy,sx+(mx-sx)*q,sy+(my-sy)*q,px,py],19,sl)};
const sw=S(1.4)*2,joy=pose==='xoa'?S(3)*2:0;
arm(xa-36,-76,xa-50+sw*.5,-33-ba,-11,c.as,WS);arm(xb+36,-74,xb+50+sw*.5,-32-bb,11,c.bs,KS); // hai tay ngoài buông xuống
if(pose==='xoa')arm(xa+33,-74,xa+45-joy*.4,-34,9,c.as,W); // tay trong của thỏ
else{const m=(xa+xb)/2-1;arm(xa+32,-74,m-4,-38+sw,near?4:7,c.as,W);arm(xb-32,-73,m+5,-37+sw,near?-4:-7,c.bs,K)} // nắm tay
const nz=pose==='tua'?S(1.1)*1.6:0;
const f=()=>at(xb+(hold?2:0),-96-bb*1.4,(hold?4+nz*.6:pose==='khoac'?-6+S(.9)*1.2:-3+S(.9)),()=>fox(hold));
const r=()=>at(xa+(hold?12:pose==='khoac'?5:0),-96-ba*1.4,(hold?11+nz:pose==='khoac'?7+S(.9,.6)*1.2:3+S(3)*1.6),()=>rabbit(pose!=='khoac',o.laugh));
const collar=()=>at(xa+2,-94-ba,0,()=>{F('M-30-4Q-14 8 0 10L-14 26L-34 10Z',c.as);F('M30-4Q14 8 0 10L14 26L34 10Z',c.as);E(0,24,2.2,2.2,'#ffffff');E(0,35,2.2,2.2,'#ffffff')});
if(pose==='xoa'){r();if(!o.scarf)collar();const s=S(3)*6; // xoa đầu: bàn tay đưa qua đưa lại
  LL([34,-78,22,-108,12,-146],19,c.b);LL([9,-152,-2+s*.4,-188,-32+s,-190],16,K);E(-37+s,-189,13,10,K);f()}
else{f();r();if(!o.scarf)collar()}
if(o.scarf)for(const X of[xa,xb]){F(`M${X+6}-86l21-2 4 46-23 2z`,'#b3261f');F(`M${X-40}-100Q${X}-80 ${X+40}-100Q${X+45}-78 ${X}-70Q${X-45}-78 ${X-40}-100Z`,'#d8332b');L(`M${X+11}-54l17-2`,4.5,'#fff1de')}
// khoác vai: hai đứa đứng sát, tay cáo vòng sau lưng thỏ nên không thấy bàn tay
};

const W=1600,H=1100;let s=1;const R=()=>(s=(s*16807)%2147483647)/2147483647,r=(a,b)=>a+(b-a)*R(),pick=a=>a[Math.floor(R()*a.length)];
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
let x,N,lights,parts,fires;
const mixN=c=>{if(c.length===4)c='#'+[...c.slice(1)].map(q=>q+q).join('');const v=parseInt(c.slice(1),16),f=(a,b)=>Math.round(a*.44+b*.5);return`rgb(${f(v>>16,20)},${f(v>>8&255,30)},${f(v&255,96)})`};

const poly=(f,...q)=>{x.fillStyle=f;x.beginPath();q.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill()};
const path=(f,d)=>{x.fillStyle=f;x.fill(new Path2D(d))},line=(c,w,d)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke(new Path2D(d))};
const rect=(f,X,Y,w,h)=>{x.fillStyle=f;x.fillRect(X,Y,w,h)},circ=(X,Y,q,f)=>{x.fillStyle=f;x.beginPath();x.arc(X,Y,q,0,7);x.fill()},ell=(X,Y,a,b,f,t=0)=>{x.fillStyle=f;x.beginPath();x.ellipse(X,Y,a,b,t,0,7);x.fill()};
const g=(y0,y1,...c)=>{const l=x.createLinearGradient(0,y0,0,y1);c.forEach((q,i)=>l.addColorStop(i/(c.length-1),q));return l};
const lamp=(X,Y,q=26,c='255,196,92')=>lights.push(['g',X,Y,q,c]);
const win=(X,Y,w,h,c='#6f97ab')=>{rect(c,X,Y,w,h);if(R()<.75)lights.push(['w',X,Y,w,h])};
const tex=()=>{};
function moon(X,Y,q){const l=x.createRadialGradient(X,Y,q*.6,X,Y,q*3.4);l.addColorStop(0,'rgba(255,244,200,.55)');l.addColorStop(1,'rgba(255,244,200,0)');circ(X,Y,q*3.4,l);circ(X,Y,q,'#fff6d6');x.globalAlpha=.35;for(const[a,b,c]of[[-.3,-.2,.25],[.25,.2,.32],[.1,-.45,.14],[-.35,.4,.16]])circ(X+a*q,Y+b*q,c*q,'#e4cf98');x.globalAlpha=1}
const water=(y0,c0,c1)=>{rect(c0,0,y0,W,H-y0);rect(c1,0,y0+90,W,H);for(let i=0;i<26;i++){const y=y0+r(16,170),X=r(0,W);line('rgba(255,255,255,.45)',5,`M${X} ${y}h${r(24,70)}`)}};
const hill=(pts,f)=>{x.beginPath();x.moveTo(-10,H);x.lineTo(-10,pts[0][1]);for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[d,e]=pts[i+1];x.bezierCurveTo((a+d)/2,b,(a+d)/2,e,d,e)}x.lineTo(W+10,H);x.closePath();x.fillStyle=f;x.fill()};
const G={dark:'#2c5c37',l:['#b5d65c','#9bc84f','#cfe37a'],m:['#6fa942','#5d9a3e','#7db648'],d:['#2f6338','#3a7340','#28543a']},PK={dark:'#b8607e',l:['#ffe3ea','#ffd0dc','#fff2f4'],m:['#f7a9c0','#f3b6c9','#ee95b0'],d:['#cf7494','#d9839f','#b8607e']},YL={dark:'#a8761c',l:['#fff0a0','#ffe25e','#fff6c4'],m:['#f7c52e','#f2b51f','#ffd648'],d:['#c98d1c','#b87c1a','#dba02a']},PN={dark:'#1d4636',l:['#5f9a6a','#74ab74'],m:['#357050','#2f6748'],d:['#1d4636','#245340']};
const leaf=(B,w,n,P)=>{for(const b of B)circ(b[0]+b[2]*.12,b[1]+b[2]*.14,b[2]*1.12,P.m[1]);for(const b of B)circ(b[0]-b[2]*.1,b[1]-b[2]*.12,b[2],P.m[0]);for(const b of B.slice(0,4))circ(b[0]-b[2]*.3,b[1]-b[2]*.3,b[2]*.42,P.l[0])};
const tree=(X,Y,w,h,n,P=G)=>{path('#5a4632',`M${X-w*.06} ${Y}Q${X-w*.03} ${Y-h*.4} ${X-w*.1} ${Y-h*.6}L${X+w*.1} ${Y-h*.6}Q${X+w*.02} ${Y-h*.4} ${X+w*.08} ${Y}Z`);const B=[];for(let i=0;i<13;i++){const a=r(0,6.3),q=Math.sqrt(R());B.push([X+Math.cos(a)*q*w*.36,Y-h*.66+Math.sin(a)*q*h*.24,r(.15,.22)*w])}B.sort((a,b)=>a[1]-b[1]);leaf(B,w,n,P)};
const branch=(X,Y,sx,P)=>{x.save();x.translate(X,Y);x.scale(sx,1);line('#5b3f33',13,'M-20 60Q90 60 170 120T330 150');line('#5b3f33',7,'M120 90Q190 60 250 40M210 135Q250 190 300 215M60 66Q90 120 130 170');const B=[];for(const[a,b]of[[30,60],[90,90],[140,70],[190,60],[245,42],[175,125],[235,150],[300,150],[330,140],[280,210],[130,165],[100,130],[20,20],[70,30]])B.push([a,b,r(24,42)]);leaf(B,230,90,P);x.restore()};
const pine=(X,Y,h,snow)=>{for(let i=0;i<5;i++){const w=h*(.13+.075*i),y=Y-h+h*.17*i;path(snow?'#2f5f52':'#23513f',`M${X} ${y}Q${X-w*.4} ${y+h*.2} ${X-w} ${y+h*.3}Q${X} ${y+h*.24} ${X+w} ${y+h*.3}Q${X+w*.4} ${y+h*.2} ${X} ${y}Z`);path(snow?'#f4f8fb':'#4b8560',`M${X} ${y}Q${X-w*.4} ${y+h*.2} ${X-w} ${y+h*.3}Q${X-w*.4} ${y+h*.2} ${X-w*.05} ${y+h*.14}Z`)}rect('#5a4632',X-h*.02,Y-h*.08,h*.04,h*.08)};
const grass=(y0)=>hill([[0,y0+10],[420,y0-14],[900,y0+14],[1600,y0-10]],'#a9dd7c');
const petals=(n,c,snow)=>{parts={n:Math.min(n,snow?90:40),c,snow}};
const lantern=(X,Y,q,c='#d93a2b',hi='#f0705a')=>{line('#5b3b2a',2,`M${X} ${Y-q*1.6}L${X} ${Y-q}`);ell(X,Y,q*1.05,q*.85,c);ell(X-q*.25,Y-q*.1,q*.4,q*.62,hi);rect('#e8b93f',X-q*.42,Y-q,q*.84,q*.2);rect('#e8b93f',X-q*.42,Y+q*.78,q*.84,q*.2);line('#e8b93f',3,`M${X} ${Y+q}L${X} ${Y+q*1.7}`);lamp(X,Y,q*2.3,'255,120,60')};
const string=(X0,Y0,X1,Y1,n,fn)=>{line('#5b3b2a',2,`M${X0} ${Y0}Q${(X0+X1)/2} ${(Y0+Y1)/2+70} ${X1} ${Y1}`);for(let i=0;i<n;i++){const t=(i+.5)/n;fn((1-t)**2*X0+2*t*(1-t)*(X0+X1)/2+t*t*X1,(1-t)**2*Y0+2*t*(1-t)*((Y0+Y1)/2+70)+t*t*Y1,i)}};
const firework=(X,Y,q,c)=>fires.push([X,Y,q,c]);
const house=(X,Y,w,h,c,sh,roof,fl=2,n=3)=>{rect(c,X,Y-h,w,h);rect(sh,X+w*.8,Y-h,w*.2,h);if(roof){poly(roof[0],[X-w*.07,Y-h],[X+w*.1,Y-h-w*.3],[X+w*.9,Y-h-w*.3],[X+w*1.07,Y-h]);poly(roof[1],[X+w*.8,Y-h],[X+w*.78,Y-h-w*.3],[X+w*.9,Y-h-w*.3],[X+w*1.07,Y-h])}for(let i=0;i<fl;i++)for(let j=0;j<n;j++)win(X+w*(.12+j*.8/n),Y-h+h*(.13+i*.85/fl),w*.36/n+4,h*.42/fl)};
const pavement=(y,a,b)=>rect(a,0,y,W,H-y);
const flag=(X,Y,w,h)=>{path('#d8261c',`M${X} ${Y}Q${X+w*.3} ${Y-h*.16} ${X+w*.55} ${Y}T${X+w} ${Y}L${X+w} ${Y+h}Q${X+w*.75} ${Y+h*1.14} ${X+w*.55} ${Y+h}T${X} ${Y+h}Z`);star(X+w*.5,Y+h*.5,h*.3,'#ffd83a')};
const star=(X,Y,q,c)=>{const P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?q*.4:q;P.push([X+Math.cos(a)*k,Y+Math.sin(a)*k])}poly(c,...P)};
const heartp=(X,Y,q,c)=>{x.save();x.translate(X,Y);x.scale(q/12,q/12);path(c,'M0 9S-11 2-11-5A6 6 0 0 1 0-8 6 6 0 0 1 11-5C11 2 0 9 0 9Z');path('rgba(255,255,255,.45)','M-8-5A3 3 0 0 1-4-8Q-7-6-7-3Z');x.restore()};
/* từng cảnh: sky vẽ trời, land vẽ cảnh, front vẽ trước hai người */
const S={
dalat:{o:{pose:'tua',col:{a:'#f2b84b',as:'#d99a2b',b:'#b85c7a',bs:'#95445f'}},skyc:['#5f9fd0','#9cc9e2','#dbe9e6','#f7e6ea'],land(){
  hill([[0,640],[300,590],[620,650],[1000,580],[1330,640],[1600,590]],'#a9c8bf');hill([[0,720],[400,680],[820,730],[1250,670],[1600,720]],'#7fae95');
  for(let i=0;i<26;i++)pine(r(0,W),r(735,770),r(90,150));water(775,'#7fbcd0','#5da3bf');
  // nhà ga ba mái nhọn
  rect('#f3cf7a',830,640,430,200);rect('#dcb255',1190,640,70,200);for(const[X,t]of[[900,470],[1045,420],[1190,470]]){poly('#b9553f',[X-84,650],[X,t],[X+84,650]);poly('#93402f',[X,t],[X+84,650],[X+40,650]);poly('#fbe6b0',[X-50,650],[X,t+78],[X+50,650]);for(let i=-1;i<2;i++)win(X-6+i*24,650-44+Math.abs(i)*18,13,60-Math.abs(i)*18,'#6f97ab')}
  circ(1045,600,17,'#fffdf2');line('#444',3,'M1045 600V589M1045 600H1053');for(let i=0;i<8;i++)win(846+i*50,700,30,60,'#8a6a48');path('#7a4a30','M1020 840V770Q1045 742 1070 770V840Z');
  for(const[X,h]of[[60,330],[190,260],[420,390],[500,300],[1360,360],[1480,290],[1570,340]])pine(X,860,h);
  for(let i=0;i<40;i++){const X=r(0,W),Y=r(845,870);circ(X,Y,r(11,20),pick(['#8fa4e6','#b59be6','#e79bc4']))}branch(-10,330,1.25,PK);petals(30,['#f7a9c0','#ffe3ea'])}},
seoul:{o:{pose:'khoac',col:{a:'#c2503f',as:'#9c3b2d',b:'#e8dcc4',bs:'#c6b796'}},skyc:['#4a8fcb','#8fc0e0','#f3dcc0','#ffd0a6'],land(){
  let X=-20;while(X<W){const w=r(60,110),h=r(110,260);rect('#b5c4d6',X,790-h,w,h);rect('#9aadc4',X+w*.72,790-h,w*.28,h);for(let y=0;y<h/30-1;y++)for(let j=0;j<3;j++)win(X+8+j*w*.29,800-h+y*30,w*.16,13,'#dbe6ee');X+=w+6}
  hill([[0,800],[500,790],[820,700],[1050,610],[1290,700],[1600,790]],'#6f9a5a');for(let i=0;i<34;i++){const a=r(760,1360),y=640+Math.abs(a-1050)*.42+r(0,40);circ(a,y,r(20,34),pick(['#e2803a','#d8553a','#f0b13f','#7fa550']))}
  // tháp trên đồi
  rect('#eef1f4',1036,430,28,200);rect('#c9d2dc',1054,430,10,200);path('#dfe5eb','M1000 432Q1050 452 1100 432L1086 386H1014Z');path('#b9c5d1','M1066 446Q1090 442 1100 432L1086 386H1066Z');for(let i=0;i<5;i++)win(1019+i*13,396,8,18,'#5f86a0');rect('#d9dfe6',1026,366,48,20);rect('#d8433c',1044,300,12,68);line('#d8433c',4,'M1050 300V250');lamp(1050,410,90,'120,190,255');lamp(1050,252,20,'255,90,80');
  const hanok=(a,b,w)=>{rect('#f4ead6',a-w*.42,b-w*.34,w*.84,w*.34);rect('#8a5a3a',a-w*.42,b-w*.36,w*.84,w*.05);for(let i=-2;i<3;i++){rect('#8a5a3a',a+i*w*.2-4,b-w*.34,8,w*.34);if(i<2)win(a+i*w*.2+10,b-w*.25,w*.12,w*.16,'#d8bd94')}path('#4a5568',`M${a-w*.62} ${b-w*.36}Q${a-w*.42} ${b-w*.44} ${a-w*.34} ${b-w*.62}H${a+w*.34}Q${a+w*.42} ${b-w*.44} ${a+w*.62} ${b-w*.36}Q${a} ${b-w*.3} ${a-w*.62} ${b-w*.36}Z`);path('#364152',`M${a-w*.38} ${b-w*.6}Q${a} ${b-w*.66} ${a+w*.38} ${b-w*.6}L${a+w*.34} ${b-w*.67}H${a-w*.34}Z`)};
  hanok(190,850,300);hanok(500,850,250);hanok(1240,852,260);hanok(1500,850,240);tree(360,870,150,260,60,YL);tree(1390,870,170,290,60,YL);petals(34,['#f2b13c','#e2803a','#d8553a'])}},
phuquoc:{o:{pose:'xoa',laugh:1,col:{a:'#ff7a6b',as:'#e85d4f',b:'#fff6dc',bs:'#e0d2a8'}},fg:['#f8e2ae','#c4935a'],skyc:['#2f8fd8','#6cc3ea','#b9ecee','#fff0c8'],land(){
  water(720,'#3fc1c9','#27a3b8');hill([[0,735],[180,650],[330,640],[520,725],[640,745]],'#5fae7a');hill([[900,745],[1080,690],[1250,600],[1440,570],[1600,620]],'#4f9f72');rect('#3fc1c9',0,735,W,20);
  // cáp treo
  for(const[X,Y]of[[560,470],[1330,400]]){poly('#e9edf2',[X-9,Y],[X+9,Y],[X+20,760],[X-20,760]);rect('#c4ccd6',X-26,Y-6,52,9)}line('#54616f',3,'M-10 420Q280 500 560 466Q940 560 1330 396Q1480 420 1610 380');for(const[X,Y,c]of[[250,466,'#ff7a6b'],[800,508,'#ffd23f'],[1070,490,'#ff7a6b'],[1470,410,'#3f8efc']]){line('#54616f',3,`M${X} ${Y-6}V${Y+18}`);x.fillStyle=c;x.beginPath();x.roundRect(X-26,Y+18,52,40,12);x.fill();win(X-18,Y+25,15,16,'#dff3fa');win(X+3,Y+25,15,16,'#dff3fa')}
  for(const[X,Y,k]of[[1040,790,1],[420,800,.8]]){path('#c0563f',`M${X-70*k} ${Y-16*k}Q${X} ${Y+6*k} ${X+78*k} ${Y-24*k}L${X+52*k} ${Y+14*k}H${X-50*k}Z`);rect('#fff6dc',X-22*k,Y-44*k,40*k,32*k);lamp(X,Y-30*k,24)}
  const palm=(X,Y,h,l)=>{path('#9a6b42',`M${X-13} ${Y}Q${X+l*.2} ${Y-h*.5} ${X+l-6} ${Y-h}h13Q${X+l*.4+16} ${Y-h*.5} ${X+15} ${Y}Z`);for(const[a,b,c]of[[-150,-10,'#3f8f55'],[-120,60,'#2f7a48'],[150,-6,'#4fa463'],[125,66,'#3f8f55'],[-70,-70,'#5cb06c'],[80,-66,'#4fa463']])path(c,`M${X+l} ${Y-h}Q${X+l+a*.5} ${Y-h-52+b*.3} ${X+l+a} ${Y-h+b}Q${X+l+a*.45} ${Y-h-8+b*.4} ${X+l} ${Y-h+10}Z`);circ(X+l-8,Y-h+12,11,'#8a5a34');circ(X+l+10,Y-h+14,11,'#754a2a')};
  hill([[0,840],[500,825],[1000,835],[1600,815]],'#fbebc2');palm(180,880,440,70);palm(450,880,380,60);palm(1240,880,430,-60);palm(1500,880,470,-50);path('#ff7a6b','M1300 840Q1390 740 1480 840Z');path('#fff6dc','M1345 840Q1390 752 1420 840Z');line('#8a5a34',6,'M1390 780V880')}},
hue:{o:{pose:'khoac',col:{a:'#7a5bb0',as:'#5f4492',b:'#f3e3b0',bs:'#d4bf82'}},skyc:['#5f7fc4','#a99bd4','#f0bfc8','#ffe3c0'],land(){
  hill([[0,700],[350,650],[760,710],[1150,660],[1600,700]],'#9a9cc4');water(765,'#8f9fd0','#6b7fb8');hill([[700,790],[900,742],[1090,720],[1330,745],[1600,775]],'#6fa06a');rect('#8f9fd0',690,785,W,14);
  // tháp bảy tầng
  for(let i=0;i<7;i++){const w=130-i*13,y=745-i*56;rect('#f0cf9a',1050-w/2,y-48,w,50);rect('#cfa468',1050+w*.22,y-48,w*.28,50);path('#a8553f',`M${1050-w*.64} ${y-44}Q1050 ${y-56} ${1050+w*.64} ${y-44}L${1050+w*.5} ${y-58}H${1050-w*.5}Z`);path('#6b3f30',`M1040 ${y}v-20q10-14 20 0v20z`);lamp(1050,y-14,30)}path('#d8a63a','M1036 350Q1050 334 1064 350ZM1046 340L1050 300L1054 340Z');
  for(const[X,q]of[[880,120],[1240,130]]){rect('#e6c48c',X-q*.4,762-q*.45,q*.8,q*.45);path('#a8553f',`M${X-q*.62} ${762-q*.42}Q${X-q*.4} ${762-q*.5} ${X-q*.32} ${762-q*.72}H${X+q*.32}Q${X+q*.4} ${762-q*.5} ${X+q*.62} ${762-q*.42}Z`);win(X-12,736,24,26,'#7a4a34')}
  tree(760,790,120,190,40);tree(1390,800,170,260,40);
  // thuyền rồng
  for(const[X,Y,k]of[[330,835,1],[1420,850,.8]]){path('#c8302a',`M${X-150*k} ${Y-34*k}Q${X} ${Y+6*k} ${X+140*k} ${Y-26*k}L${X+110*k} ${Y+14*k}H${X-110*k}Z`);path('#e8b93f',`M${X+120*k} ${Y-20*k}Q${X+170*k} ${Y-40*k} ${X+158*k} ${Y-86*k}l${26*k} ${10*k}l${22*k} ${-6*k}l${-10*k} ${22*k}Q${X+196*k} ${Y-20*k} ${X+116*k} ${Y+4*k}Z`);rect('#f3cf7a',X-84*k,Y-74*k,150*k,50*k);path('#2f8a6a',`M${X-108*k} ${Y-70*k}Q${X-10*k} ${Y-118*k} ${X+92*k} ${Y-70*k}Z`);for(let i=0;i<4;i++)win(X-74*k+i*36*k,Y-62*k,20*k,28*k,'#8a4a34');lamp(X,Y-50*k,70)}
  for(let i=0;i<12;i++){const X=r(40,1560),Y=r(850,900);path('#f3a9c8',`M${X-22} ${Y}Q${X} ${Y+14} ${X+22} ${Y}L${X+10} ${Y-5}L${X} ${Y-15}L${X-10} ${Y-5}Z`)}petals(26,['#c9a6e6','#f3c8dc'])}},
daibac:{o:{pose:'tua',col:{a:'#3f8f8a',as:'#2c706c',b:'#ffc94a',bs:'#dfa52c'}},skyc:['#3f7fc8','#86b8e4','#f6cfc4','#ffe6b8'],land(){
  hill([[0,650],[300,600],[700,680],[1200,620],[1600,660]],'#86b09a');let X=-20;while(X<W){const w=r(60,120),h=r(120,280);if(X+w<940||X>1150){rect('#a8bccb',X,810-h,w,h);rect('#8da4b6',X+w*.72,810-h,w*.28,h);for(let y=0;y<h/30-1;y++)for(let j=0;j<3;j++)win(X+8+j*w*.29,822-h+y*30,w*.16,13,'#d6e6ec')}X+=w+6}
  // tháp nhiều đốt
  rect('#5fa8a0',985,720,130,110);rect('#478c85',1080,720,35,110);for(let i=0;i<8;i++){const y=720-i*38;poly('#74bdb4',[1010,y],[1090,y],[1106,y-36],[994,y-36]);poly('#4f978f',[1072,y],[1090,y],[1106,y-36],[1082,y-36]);for(let j=0;j<4;j++)win(1008+j*21,y-28,13,17,'#c9efe6')}rect('#74bdb4',1022,380,56,38);rect('#5fa8a0',1034,350,32,32);line('#478c85',7,'M1050 350V286');lamp(1050,288,26,'140,255,220');lamp(1050,560,150,'90,220,190');
  for(const[a,b,w,c]of[[180,850,250,'#c8553f'],[1330,850,260,'#c8553f']]){rect('#f2d9a6',a-w*.4,b-w*.36,w*.8,w*.36);for(let i=0;i<5;i++)rect('#a83a2c',a-w*.38+i*w*.18,b-w*.36,9,w*.36);path(c,`M${a-w*.62} ${b-w*.42}Q${a-w*.4} ${b-w*.4} ${a-w*.32} ${b-w*.64}H${a+w*.32}Q${a+w*.4} ${b-w*.4} ${a+w*.62} ${b-w*.42}Q${a+w*.4} ${b-w*.3} ${a} ${b-w*.33}Q${a-w*.4} ${b-w*.3} ${a-w*.62} ${b-w*.42}Z`);lantern(a-w*.25,b-w*.2,17);lantern(a+w*.25,b-w*.2,17)}
  // đèn trời
  for(const[a,b,k]of[[250,320,1],[430,440,.8],[530,380,1.1],[830,470,.75],[910,400,1],[1170,440,.9],[1300,330,1.1],[1450,430,.8],[90,470,.8]]){path('#ff9a4a',`M${a-20*k} ${b+30*k}L${a-28*k} ${b-20*k}Q${a} ${b-46*k} ${a+28*k} ${b-20*k}L${a+20*k} ${b+30*k}Z`);path('#ffd07a',`M${a-12*k} ${b+28*k}L${a-14*k} ${b-14*k}Q${a} ${b-26*k} ${a+10*k} ${b-14*k}L${a+8*k} ${b+28*k}Z`);lamp(a,b+8,64*k,'255,160,70')}}},
sapa:{o:{pose:'tua',col:{a:'#3b4fa0',as:'#2b3b7c',b:'#d8433c',bs:'#ad2f2a'}},skyc:['#3f8fd0','#8ccbe8','#d8efe8','#fdf3d2'],land(){
  poly('#8fb0c4',[-20,780],[180,520],[300,600],[470,400],[640,600],[760,540],[900,640],[1060,380],[1220,560],[1360,470],[1620,700],[1620,800]);poly('#7699b0',[1060,380],[1220,560],[1360,470],[1620,700],[1620,800],[1120,800]);
  for(const[X,Y,k]of[[300,610,1.7],[900,630,1.5],[1350,600,1.8],[560,650,1.2]]){x.save();x.globalAlpha=.85;x.translate(X-80*k,Y-34*k);x.scale(k*1.3,k);path('#fff',"M0 60q4-34 38-30 14-34 50-22 30-14 44 16 32 0 30 36z");x.restore()}
  // ruộng bậc thang
  const C=['#5f9f4c','#86bd52','#b4d25c','#e2cf57','#f0c04a','#c8cf55','#93c254','#6fae4c'];for(let i=0;i<8;i++){const y=640+i*28;hill([[-20,y-60+i*4],[260,y+8],[620,y+26],[980,y+4],[1300,y-50],[1620,y-90+i*6]],'#4f8a42');hill([[-20,y-53+i*4],[260,y+15],[620,y+33],[980,y+11],[1300,y-43],[1620,y-83+i*6]],C[i])}
  for(const[X,Y,k]of[[1130,665,1],[1400,640,1.2],[250,720,1.1],[495,715,.9]]){rect('#9a6a42',X-40*k,Y-40*k,80*k,44*k);path('#6b4630',`M${X-62*k} ${Y-34*k}L${X-26*k} ${Y-84*k}H${X+26*k}L${X+62*k} ${Y-34*k}Z`);win(X-24*k,Y-28*k,16*k,16*k,'#e8d2a0');win(X+8*k,Y-28*k,16*k,16*k,'#e8d2a0');lamp(X,Y-18*k,46*k)}pine(60,850,260);pine(1540,850,300);tree(420,840,90,130,30,PK)}},
bali:{o:{pose:'khoac',col:{a:'#e8694b',as:'#c9523a',b:'#5fa88f',bs:'#458873'}},skyc:['#5a78c0','#c08fb8','#f8a98a','#ffd99a'],land(){
  poly('#9a86b0',[700,780],[1050,430],[1110,430],[1480,780]);poly('#80709c',[1110,430],[1480,780],[1180,780]);hill([[0,740],[400,690],[800,760],[1200,730],[1600,690]],'#6f9a78');
  // cổng đá xẻ đôi
  for(const s of[-1,1]){x.save();x.translate(1050,0);x.scale(s,1);const A='#c98a66',D='#9f6447';for(let i=0;i<7;i++){const w=150-i*20,y=850-i*62;rect(A,26,y-62,w,63);rect(D,26+w*.72,y-62,w*.28,63);rect('#e3b08a',20,y-64,w+14,11)}path(D,'M26 416V360Q34 380 44 416Z');for(let i=0;i<3;i++)circ(74-i*4,800-i*124,13,'#7d4a34');x.restore()}for(let i=0;i<4;i++)rect('#d9b496',975-i*12,846+i*8,150+i*24,9);
  for(const[X,s]of[[850,1],[1270,-1]]){path('#e8c65a',`M${X} 860Q${X-6*s} 520 ${X+36*s} 440Q${X+80*s} 420 ${X+84*s} 500Q${X+66*s} 452 ${X+42*s} 466Q${X+12*s} 540 ${X+10*s} 860Z`);line('#f7efd0',4,`M${X+84*s} 500V560`);circ(X+84*s,566,9,'#e8694b')}
  const palm=(X,Y,h,l)=>{path('#7d5638',`M${X-12} ${Y}Q${X+l*.2} ${Y-h*.5} ${X+l-6} ${Y-h}h12Q${X+l*.4+14} ${Y-h*.5} ${X+14} ${Y}Z`);for(const[a,b,c]of[[-140,0,'#3f8f55'],[-110,64,'#2f7a48'],[140,0,'#4fa463'],[112,66,'#3f8f55'],[-64,-66,'#5cb06c'],[74,-62,'#4fa463']])path(c,`M${X+l} ${Y-h}Q${X+l+a*.5} ${Y-h-50+b*.3} ${X+l+a} ${Y-h+b}Q${X+l+a*.45} ${Y-h-8+b*.4} ${X+l} ${Y-h+10}Z`)};palm(120,870,400,40);palm(330,870,340,-30);palm(480,870,420,40);palm(1450,870,430,-30);
  for(const X of[210,1360]){rect('#a8755a',X-26,790,52,70);for(let i=0;i<3;i++)path('#4a3a34',`M${X-60+i*14} ${790-i*44}Q${X} ${760-i*44} ${X+60-i*14} ${790-i*44}L${X+30-i*8} ${756-i*44}H${X-30+i*8}Z`);lamp(X,800,40)}petals(28,['#fff8e0','#ffd98a','#f7a9c0'])}},
rome:{o:{pose:'khoac',col:{a:'#4a6a4f',as:'#365039',b:'#f0dcc0',bs:'#cfb692'}},skyc:['#4a90d0','#9ccbe6','#fbe0b8','#ffcf9a'],land(){
  hill([[0,700],[400,660],[900,700],[1600,650]],'#b9bf8a');
  // mái vòm phía xa
  rect('#e6d2b0',455,610,130,130);path('#9fb4b8','M468 612Q470 500 520 484Q570 500 572 612Z');path('#83999f','M520 484Q570 500 572 612H540Q548 520 520 484Z');rect('#e6d2b0',510,456,20,32);line('#c9a24a',5,'M520 456V430');for(let i=0;i<4;i++)win(464+i*31,640,16,44,'#8a7a60');
  let X=-20;while(X<440){const w=r(90,130),h=r(120,210);house(X,840,w,h,pick(['#f0b98a','#f2cf9a','#e59f7a']),'#c98a62',['#c4603f','#a04a30'],2,3);X+=w+8}
  // đấu trường
  const A='#e8c79a',D='#c99e6c';path(A,'M800 850V470Q960 410 1150 440L1210 560L1330 600V850Z');path(D,'M1150 440L1210 560L1330 600V850H1170Z');for(const[y,k]of[[520,1],[630,1],[740,1]]){rect(D,800,y-28,y<560?390:530,9);for(let i=0;i<9;i++){const a=816+i*56;if(y<560&&a>1130)continue;path('#8f6844',`M${a} ${y+62}V${y+18}Q${a+17} ${y-14} ${a+34} ${y+18}V${y+62}Z`);if(i%2)lamp(a+17,y+40,44,'255,170,80')}}
  for(const[a,h]of[[1390,330],[1520,390],[690,200]]){path('#7d5638',`M${a-9} 860L${a-5} ${860-h*.7}h12L${a+11} 860Z`);path('#3f7a4a',`M${a-h*.36} ${860-h*.68}Q${a-h*.3} ${860-h} ${a} ${860-h}T${a+h*.36} ${860-h*.68}Q${a} ${860-h*.58} ${a-h*.36} ${860-h*.68}Z`);path('#5a9a5c',`M${a-h*.26} ${860-h*.8}Q${a-h*.1} ${860-h*.99} ${a+h*.06} ${860-h*.96}Q${a-h*.1} ${860-h*.86} ${a-h*.26} ${860-h*.8}Z`)}pavement(846,'#e3cfa8','#bd9f78')}},
amsterdam:{o:{pose:'xoa',laugh:1,col:{a:'#e58a3a',as:'#c46d24',b:'#4a7ab8',bs:'#365f96'}},skyc:['#4f97d4','#9bcdea','#dcefee','#fdf0d4'],land(){
  // nhà hẹp ven kênh, mái mỗi nhà một kiểu
  const C=[['#a84a3c','#843629'],['#4a6a7c','#365162'],['#d8a24a','#b38132'],['#7a4a3c','#5f372c'],['#e3d2b4','#c2ae8c'],['#5f8068','#48654f']];let X=-30,i=0;while(X<W){const w=[118,104,126,110][i%4],h=[330,370,300,350,385][i%5],[c,d]=C[i%6],t=810-h,m=X+w/2;rect(c,X,t,w,h);rect(d,X+w*.8,t,w*.2,h);
    if(i%3===0)path(c,`M${X} ${t+1}h${w*.1}v-22h${w*.13}v-22h${w*.13}v-22h${w*.28}v22h${w*.13}v22h${w*.13}v22h${w*.1}z`);else if(i%3===1)path(c,`M${X} ${t+1}Q${X+w*.24} ${t-8} ${X+w*.28} ${t-58}Q${m} ${t-86} ${X+w*.72} ${t-58}Q${X+w*.76} ${t-8} ${X+w} ${t+1}Z`);else poly(c,[X,t+1],[m,t-76],[X+w,t+1]);
    circ(m,t-24,9,'#fffdf2');for(let y=0;y<4;y++)for(let j=0;j<3;j++){const a=X+12+j*w*.29,b=t+22+y*72;if(b>770)continue;rect('#fffaf0',a-3,b-3,w*.2+6,48);win(a,b,w*.2,42,'#7fa9bc')}X+=w+2;i++}
  water(806,'#6fa9b8','#4f8a9c');for(const[a,c]of[[310,'#2f6b4a'],[1290,'#a8323a']]){path(c,`M${a-130} 822H${a+130}L${a+104} 858H${a-108}Z`);rect('#f6ead0',a-70,796,130,28);for(let k=0;k<4;k++)win(a-60+k*30,802,18,14,'#7fa9bc')}
  for(const a of[500,1150]){path('#5a4632',`M${a-7} 850L${a-4} 640h9L${a+8} 850Z`);circ(a,610,56,'#6fa942');circ(a-32,640,38,'#7db648');circ(a+34,644,38,'#5d9a3e');circ(a-14,592,24,'#9bc84f')}
  rect('#c9b59a',0,848,W,60);for(let k=0;k<70;k++){const a=k*23.4+r(-5,5),b=r(846,858),c=pick(['#ff6b5e','#ffd23f','#ff8fb3','#c77fe0']);line('#4f9a3c',4,`M${a} ${b+18}V${b}`);path(c,`M${a-9} ${b-16}l5 5 4-8 4 8 5-5v12q-9 11-18 0z`)}petals(18,['#ff8fb3','#ffd23f'])}},
newyork:{o:{pose:'tua',col:{a:'#d8433c',as:'#ad2f2a',b:'#5f6b88',bs:'#48526c'}},skyc:['#4a86cc','#8fbbe4','#f7cdb8','#ffdf9c'],land(){
  let X=-20;while(X<W){const w=r(56,104),h=r(170,360);rect('#a9b6d2',X,815-h,w,h);rect('#90a0c0',X+w*.7,815-h,w*.3,h);for(let y=0;y<h/27-1;y++)for(let j=0;j<3;j++)win(X+7+j*w*.29,825-h+y*27,w*.16,13,'#dbe4f2');X+=w+5}
  // toà tháp bậc thang
  for(const[w,y,h]of[[190,650,170],[146,520,132],[106,420,102],[64,376,46]]){rect('#e6d3b8',1050-w/2,y,w,h);rect('#c4ab88',1050+w*.24,y,w*.26,h);for(let a=0;a<h/28-.6;a++)for(let j=0;j<Math.floor(w/22);j++)win(1050-w/2+7+j*22,y+9+a*28,10,15,'#8a9cb8')}poly('#c4ab88',[1030,378],[1050,320],[1070,378]);line('#8a9cb8',5,'M1050 322V258');lamp(1050,340,80,'255,170,110');
  for(const[a,t,c]of[[790,470,'#8fa9c8'],[1240,440,'#c98f78']]){rect(c,a-44,t,88,360);poly(c,[a-44,t+1],[a,t-54],[a+44,t+1]);for(let y=0;y<11;y++)for(let j=0;j<3;j++)win(a-34+j*25,t+14+y*30,14,16,'#dbe4f2')}
  // cầu treo
  water(800,'#6f93c0','#53779f');for(const a of[170,470]){rect('#b58a68',a-34,470,68,350);rect('#94694a',a+14,470,20,350);for(const b of[-17,9])path('#6f93c0',`M${a+b-8} 660V560Q${a+b+4} 530 ${a+b+16} 560V660Z`);rect('#c9a17e',a-40,462,80,14)}line('#6b4a36',5,'M-20 560Q80 640 170 470Q320 760 470 470Q560 640 700 730');for(let k=0;k<12;k++){const t=k/11,a=170+t*300,y=(1-t)**2*470+2*t*(1-t)*760+t*t*470;line('#8a6a52',2,`M${a} ${y}V716`);if(k%2)lamp(a,y,22)}rect('#94694a',-20,712,740,16);
  pavement(838,'#8a90a0','#6f7686');for(const[a,k]of[[1330,1],[330,.9]]){path('#ffc52e',`M${a-86*k} 866V${834}Q${a-84*k} 822 ${a-62*k} 820L${a-40*k} 792H${a+34*k}L${a+56*k} 820Q${a+86*k} 822 ${a+86*k} 838V866Z`);rect('#fff6dc',a-14*k,780,28*k,13);win(a-34*k,798,30*k,22,'#7f9cb4');win(a+3*k,798,30*k,22,'#7f9cb4');for(const b of[-50,50]){circ(a+b*k,866,17*k,'#2b2d36');circ(a+b*k,866,7*k,'#c4ccd6')}lamp(a+84*k,842,34)}}},
thanhpho:{o:{pose:'khoac',col:{a:'#3f8efc',as:'#2c74dc',b:'#ffd23f',bs:'#e6b220'}},skyc:['#3f8fd4','#7cc2ea','#c9ecf0','#fff1d0'],land(){
  // thành phố muông thú: nhà có tai, tháp hạt dẻ, tháp tổ ong
  let X=-30;while(X<W){const w=r(70,120),h=r(170,330),c=pick(['#a9d3dc','#b9cfe6','#cfe0d6']);rect(c,X,800-h,w,h);path(c,`M${X} ${801-h}l${w*.1} -${w*.34}l${w*.26} ${w*.34}zM${X+w} ${801-h}l-${w*.1} -${w*.34}l-${w*.26} ${w*.34}z`);for(let y=0;y<h/34-1;y++)for(let j=0;j<3;j++)win(X+9+j*w*.3,814-h+y*34,w*.17,15,'#e6f3f3');X+=w+4}
  // đèn của dãy nhà xa bị nhà, cây, thú phía trước che thì tắt
  lights=lights.filter(l=>![[425,320,210,540],[1040,430,185,420],[180,560,205,300],[1290,540,225,320],[700,640,175,220],[0,520,175,350],[1440,570,160,300],[255,740,185,150],[1225,500,85,380]].some(([a,c,w,h])=>l[1]+l[3]>a&&l[1]<a+w&&l[2]+l[4]>c&&l[2]<c+h));
  const rr=(f,X,Y,w,h,q)=>{x.fillStyle=f;x.beginPath();x.roundRect(X,Y,w,h,q);x.fill()};
  rr('#f0c987',455,430,150,420,20);rr('#cf9d5a',560,430,45,420,20);path('#9a5a34','M428 440Q436 330 530 322Q624 330 632 440Q530 470 428 440Z');path('#7a4327','M560 326Q622 340 632 440Q600 452 570 455Q600 390 560 326Z');for(let i=0;i<6;i++)line('#7a4327',3,`M${440+i*14} ${436-i*18}Q530 ${456-i*20} ${620-i*14} ${436-i*18}`);path('#6b3d22','M524 326Q520 290 546 276L556 286Q540 298 540 326Z');for(let i=0;i<7;i++)for(let j=0;j<3;j++){const a=470+j*30,b=490+i*46;circ(a+9,b+9,11,'#5f91a8');lights.push(['g',a+9,b+9,24,'255,205,110'])}
  for(let i=0;i<7;i++){const w=[70,120,156,174,170,150,120][i];rr(i%2?'#f2b13c':'#f7c55a',1130-w/2,430+i*56,w,60,28);rr('#cf8a24',1130+w*.22,430+i*56,w*.28,60,22);if(i)for(let j=-1;j<2;j++)if(Math.abs(j*44)<w/2-14){circ(1122+j*42,460+i*56,11,'#8a5420');lamp(1122+j*42,460+i*56,24)}}
  for(const[X,w,h,c,s,k]of[[180,200,230,'#ef8b6a','#c4603f',1],[1290,220,260,'#6fb8a4','#46907c',0],[700,170,150,'#e58fa4','#ba6279',1]]){if(k){circ(X+26,858-h,36,c);circ(X+w-26,858-h,36,s);circ(X+26,858-h,17,s)}else{poly(c,[X,866-h],[X+12,800-h],[X+76,862-h]);poly(s,[X+w,866-h],[X+w-12,800-h],[X+w-76,862-h])}rr(c,X,850-h,w,h+10,30);rr(s,X+w*.78,850-h,w*.22,h+10,30);for(let i=0;i<2;i++)for(let j=0;j<3;j++){rr('#fff1d8',X+16+j*w*.27,880-h+i*62,w*.2,42,12);win(X+20+j*w*.27,884-h+i*62,w*.2-8,34,'#6fa3bc')}
    let q=X+14;for(const[u,v]of[[18,24],[32,48],[48,84]]){rr('#6b3f2a',q,856-v,u,v,u/2);lamp(q+u/2,850-v,14);q+=u+12}}
  tree(60,870,230,360,150);tree(1540,870,200,300,130);pavement(845,'#e6cfa8','#bd9f78');
  x.save();x.translate(1252,885);path('#f0bf5e','M-34 0V-96Q-30-126 4-128L20-330Q22-352 46-352L74-338Q86-330 76-320L48-312L44-120Q50-108 46-90V0H32V-70H-18V0Z');for(const[a,b]of[[30,-300],[26,-262],[36,-226],[24,-190],[34,-154],[8,-110],[-16,-96],[24,-88]])ell(a,b,8,11,'#b8743a',.3);line('#8a5530',5,'M36-350V-372M50-352V-374');circ(36,-374,5,'#8a5530');circ(50,-376,5,'#8a5530');circ(56,-338,4,'#2b1b14');x.restore();
  x.save();x.translate(330,890);path('#8fa3b8','M-66 0V-84Q-62-140 0-142Q62-140 74-92L84-40Q88-20 100-22L98-10Q72-4 68-36L58-66V0H28V-36H-28V0Z');ell(20,-98,26,34,'#a9bccd',.2);ell(22,-96,17,24,'#d8a9ae',.2);circ(58,-104,4.5,'#22252e');x.restore();
  for(const[X,c]of[[1390,'#c8794a'],[1440,'#d9d2c8'],[250,'#7a5a48']]){ell(X,872,19,28,c);circ(X,836,17,c);circ(X-11,820,7,c);circ(X+11,820,7,c);circ(X-5,834,2.4,'#222');circ(X+6,834,2.4,'#222')}
  for(const[X,Y,q,c]of[[330,250,58,'#ef6a55'],[1330,230,70,'#f4b63f']]){circ(X-q*.6,Y-q*.8,q*.32,c);circ(X+q*.6,Y-q*.8,q*.32,c);circ(X,Y,q,c);ell(X-q*.3,Y-q*.3,q*.3,q*.4,'rgba(255,255,255,.35)',.4);line('#7a4a3a',2,`M${X-q*.4} ${Y+q*.9}L${X-q*.2} ${Y+q*1.4}M${X+q*.4} ${Y+q*.9}L${X+q*.2} ${Y+q*1.4}`);rr('#9a6238',X-q*.25,Y+q*1.4,q*.5,q*.3,5);lamp(X,Y+q,q)}}},
halong:{o:{pose:'tua',col:{a:'#2f5d7c',as:'#21455f',b:'#f6efdd',bs:'#d2c5a8'}},land(){
  const karst=(X,Y,w,h,c)=>{const L=mk(),o=x;x=L.getContext('2d');let d=`M${X-w/2} ${Y}`;const n=9;for(let i=0;i<=n;i++){const t=i/n,k=Math.pow(Math.sin(Math.PI*(t*.86+.07)),.42);d+=`Q${X-w/2+w*(t-.04)} ${Y-h*k*r(.95,1.06)} ${X-w/2+w*t} ${Y-h*k*r(.82,1)}`}path(c[0],d+`L${X+w/2} ${Y}Z`);tex(110,X-w/2,X+w/2,Y-h,Y,[c[1],c[2]],w*.13,h*.03,.55);x.globalCompositeOperation='source-atop';for(let i=0;i<16;i++){x.globalAlpha=.5;const a=X+r(-w/2,w/2);line(c[3],r(2,6),`M${a} ${Y-h*r(.1,.8)}q${r(-8,8)} 30 ${r(-6,6)} ${r(40,90)}`)}x.globalAlpha=.4;poly('#23425a',[X+w*.15,Y-h*1.1],[X+w*.6,Y-h*1.1],[X+w*.6,Y],[X+w*.28,Y]);x.globalAlpha=1;x=o;x.drawImage(L,0,0)};
  const far=['#8fb9c0','#a5cac8','#7faab6','#9fc0c4'],near=['#4c7f56','#79a955','#33623f','#d8cfae'];
  water(735,'#4aa6a8','#2b7f92');karst(130,745,200,200,far);karst(700,742,170,230,far);karst(980,745,240,170,far);karst(1490,745,220,260,far);karst(390,790,270,400,near);karst(1235,800,310,440,near);karst(60,830,260,300,near);karst(1570,820,200,300,near);
  x.save();x.translate(990,800);path('#7a4a2c','M-60 0Q0 26 70-6L60 18Q0 34-48 20Z');rect('#e8d7b0',-26,-14,50,16);for(const[a,b,h]of[[-24,44,100],[22,40,80]]){path('#c8562f',`M${a} ${-h}Q${a+b} ${-h*.7} ${a+b*.9} -16L${a-6} -14Z`);for(let i=1;i<5;i++)line('#8f3a20',2,`M${a-2} ${-h+h*.18*i}L${a+b*(.4+.12*i)} ${-h*.8+h*.16*i}`)}lamp(0,-6,30);x.restore();lights[lights.length-1]=['g',990,794,34,'255,196,92']}},
hoian:{o:{pose:'khoac',col:{a:'#e8694b',as:'#c9523a',b:'#5f9a6a',bs:'#457c50'}},land(){
  const c=[['#eebb4a','#cd9433'],['#f3cb68','#d3a240'],['#e8ab3e','#c5872c']],rf=['#7c4a35','#5b3527'];pavement(820,'#c9ab7e','#a08660');
  let X=-60;for(const w of[210,170,220]){house(X,840,w,r(330,400),...pick(c),rf,2,3);X+=w+6}X=960;for(const w of[190,230,180,200]){house(X,840,w,r(320,430),...pick(c),rf,2,3);X+=w+6}
  for(const X of[40,330,1080,1400]){rect('#6b4028',X,745,50,95);path('#2f7d6d',`M${X-14} 745h78l-10-26h-58z`)}
  tree(620,835,220,290,120);leaf([[70,560,46],[110,600,34],[1500,520,50],[1460,560,34]],190,110,{dark:'#a03367',l:['#ff9cc4','#ffc0d9'],m:['#e85f9b','#d94a8a'],d:['#a03367','#b83a76']});
  const C=[['#d93a2b','#f0705a'],['#e8a52c','#ffd36a'],['#3a7fb0','#74b4dc'],['#c04a8c','#ea86ba'],['#4b9a5a','#86cf8c']];string(-20,330,820,380,7,(a,b,i)=>lantern(a,b+44,27,...C[i%5]));string(780,380,1640,310,7,(a,b,i)=>lantern(a,b+44,27,...C[(i+2)%5]))}},
truongthanh:{name:1,o:{pose:'tua',col:{a:'#8c3f35',as:'#692c26',b:'#dfe6ea',bs:'#b3c0c8'}},land(){
  hill([[0,640],[260,520],[520,630],[800,500],[1080,620],[1360,480],[1600,600]],'#9dbfc0');hill([[0,700],[300,610],[620,720],[900,600],[1200,700],[1600,560]],'#7ba58c');hill([[0,830],[260,720],[560,800],[900,690],[1240,640],[1600,780]],g(640,1000,'#7fae58','#4d8043'));tex(300,0,W,640,1000,['#a9c95e','#d79a45','#3f7340','#c9703a'],50,12,.35);
  const wall=(P,w)=>{for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[c,d]=P[i+1],k=w[i],m=w[i+1];poly('#d9c39a',[a,b-k],[c,d-m],[c,d],[a,b]);poly('#b1966c',[a,b-k*.35],[c,d-m*.35],[c,d],[a,b]);const n=Math.round(Math.hypot(c-a,d-b)/(k*.42));for(let j=0;j<n;j+=2){const t=j/n,u=(j+1)/n;poly('#e6d3ac',[a+(c-a)*t,b-k+(d-m-b+k)*t-k*.22],[a+(c-a)*u,b-k+(d-m-b+k)*u-k*.22],[a+(c-a)*u,b-k+(d-m-b+k)*u+1],[a+(c-a)*t,b-k+(d-m-b+k)*t+1])}}};
  const tower=(X,Y,w)=>{rect('#d6bf94',X-w/2,Y-w*1.15,w,w*1.15);rect('#ab9068',X+w*.2,Y-w*1.15,w*.3,w*1.15);for(let i=0;i<4;i++)rect('#e6d3ac',X-w*.56+i*w*.3,Y-w*1.32,w*.2,w*.18);for(const a of[-.28,.02])win(X+a*w,Y-w*.8,w*.16,w*.26,'#5a4a38');rect('#8a3b2c',X-w*.3,Y-w*1.62,w*.6,w*.32);path('#6d5a48',`M${X-w*.5} ${Y-w*1.58}Q${X-w*.2} ${Y-w*1.7} ${X} ${Y-w*1.95}Q${X+w*.2} ${Y-w*1.7} ${X+w*.5} ${Y-w*1.58}Z`);lamp(X,Y-w*1.4,w*.7)};
  wall([[1600,590],[1400,560],[1290,600],[1160,560],[1060,630],[900,690],[720,700],[560,800],[330,745],[150,790],[-20,960]],[14,18,22,26,32,38,46,56,70,88,120]);tower(1400,562,38);tower(1160,566,56);tower(900,694,76);tower(330,752,150)}},
paris:{o:{pose:'khoac',col:{a:'#26364f',as:'#18243a',b:'#e9dfd0',bs:'#c4b6a0'}},skyc:['#6f9fd0','#a9c4e0','#f3cfc4','#fde8cf'],tone:['#c3b2c8','190,176,204','255,240,230','255,248,240'],land(){
  hill([[0,760],[800,775],[1600,760]],'#86a96f');let X=-20;while(X<W){const w=r(90,150),h=r(90,150);if(X<360||X>880)house(X,800,w,h,'#ead9bd','#cbb592',['#7688a0','#5b6c84'],3,4);X+=w+2}
  const c='#8a6a52',d='#6a4e3c',E=560;path(c,`M${E-150} 820Q${E-52} 640 ${E-24} 420L${E-8} 270L${E+8} 270L${E+24} 420Q${E+52} 640 ${E+150} 820L${E+96} 820Q${E+70} 730 ${E} 726Q${E-70} 730 ${E-96} 820Z`);path(d,`M${E+8} 270L${E+24} 420Q${E+52} 640 ${E+150} 820L${E+124} 820Q${E+34} 640 ${E+12} 420Z`);
  for(let i=0;i<15;i++){const y=300+i*27,w=6+Math.pow(i/15,2.1)*68;line('#c09a78',2,`M${E-w} ${y}L${E+w} ${y+25}M${E+w} ${y}L${E-w} ${y+25}`);if(i>3)lamp(E+r(-w,w),y,9,'255,220,130')}rect(d,E-70,676,140,16);rect('#a8856a',E-70,676,140,5);rect(d,E-38,540,76,12);rect(d,E-17,398,34,9);line(d,4,`M${E} 272V228`);lamp(E,690,60);lamp(E,560,46);lamp(E,420,34);lamp(E,300,26);lamp(E,226,20,'255,255,220');
  for(let i=0;i<13;i++){const X=i*135+r(-20,20);if(Math.abs(X-E)>90)tree(X,860,150,150,60)}grass(850,3600)}},
santorini:{o:{pose:'tua',col:{a:'#ffc94a',as:'#e6a92c',b:'#3f8efc',bs:'#2c74dc'}},land(){
  water(660,'#2f8fc4','#1d6ba6');hill([[0,650],[300,640],[560,668],[1600,668]],'#8fb4c8');
  path('#b98d6b','M1600 430Q1400 470 1300 600Q1150 700 1050 860L980 1100H1600Z');path('#c79c78','M0 540Q180 580 270 700Q360 820 520 1100H0Z');tex(120,980,1600,430,1100,['#8f6a50','#d8b08a'],60,14,.4);
  const box=(X,Y,w,h)=>{rect('#fdfbf4',X,Y-h,w,h);rect('#c9d9e6',X+w*.72,Y-h,w*.28,h);rect('#fff',X-3,Y-h-5,w+6,7);if(w>50){rect('#2c78b5',X+w*.12,Y-h*.6,w*.2,h*.6);win(X+w*.44,Y-h*.7,w*.17,h*.3,'#4a90c4')}};
  const dome=(X,Y,q)=>{rect('#fdfbf4',X-q,Y-q*.5,q*2,q*.9);rect('#c9d9e6',X+q*.45,Y-q*.5,q*.55,q*.9);x.fillStyle='#2b74b8';x.beginPath();x.arc(X,Y-q*.5,q,Math.PI,0);x.fill();x.save();x.clip();ell(X-q*.35,Y-q*1.05,q*.32,q*.42,'#74b3e2',.5);ell(X+q*.85,Y-q*.6,q*.5,q,'#1c568f');x.restore();line('#fff',5,`M${X} ${Y-q*1.5}v${-q*.45}M${X-q*.16} ${Y-q*1.78}h${q*.32}`);lamp(X,Y,q*.9)};
  for(let i=0;i<34;i++){const t=i/34,X=1590-t*560+r(-20,70),Y=500+t*420+r(-20,50);box(X,Y,r(60,115),r(50,90))}dome(1330,600,62);dome(1190,745,54);dome(1500,560,44);for(let i=0;i<22;i++){const t=i/22;box(-40+t*330+r(-70,20),600+t*400,r(70,120),r(60,100))}dome(90,640,64);dome(300,860,58);
  leaf([[1450,700,40],[1410,735,30],[40,820,46],[90,850,34]],190,120,{dark:'#a03367',l:['#ff9cc4','#ffc0d9'],m:['#e85f9b','#d94a8a'],d:['#a03367','#b83a76']})}},
bangkok:{o:{pose:'xoa',laugh:1,col:{a:'#c96a3a',as:'#9d4c25',b:'#f7efd9',bs:'#d2c49f'}},skyc:['#4a86c0','#9cc0dc','#fbd9ae','#ffe9c4'],tone:['#d4b7b4','208,180,184','255,238,214','255,247,232'],land(){
  const pr=(X,Y,h)=>{const w=h*.2;let y=Y;for(const[a,b,c]of[[2.1,.07,'#cbb892'],[1.75,.09,'#dfd0ae'],[1.4,.1,'#cbb892'],[1.1,.1,'#e4d6b6']]){poly(c,[X-w*a,y],[X-w*a*.88,y-h*b],[X+w*a*.88,y-h*b],[X+w*a,y]);poly('rgba(110,86,66,.35)',[X+w*a*.4,y],[X+w*a*.36,y-h*b],[X+w*a*.88,y-h*b],[X+w*a,y]);for(let i=-5;i<6;i++)circ(X+i*w*a*.17,y-h*b*.5,h*.009,pick(['#4f8f83','#c4574a','#e0a93e']));y-=h*b}
    path('#e9dcbd',`M${X-w*.86} ${y}Q${X-w*.6} ${y-h*.2} ${X-w*.42} ${y-h*.36}Q${X-w*.34} ${y-h*.52} ${X} ${y-h*.58}Q${X+w*.34} ${y-h*.52} ${X+w*.42} ${y-h*.36}Q${X+w*.6} ${y-h*.2} ${X+w*.86} ${y}Z`);path('rgba(120,94,72,.4)',`M${X+w*.2} ${y}Q${X+w*.2} ${y-h*.36} ${X} ${y-h*.58}Q${X+w*.34} ${y-h*.52} ${X+w*.42} ${y-h*.36}Q${X+w*.6} ${y-h*.2} ${X+w*.86} ${y}Z`);for(let i=1;i<9;i++)line('#b79a6c',2,`M${X-w*(.82-i*.055)} ${y-h*.05*i}Q${X} ${y-h*.05*i+8} ${X+w*(.82-i*.055)} ${y-h*.05*i}`);line('#d8a63a',h*.016,`M${X} ${y-h*.57}V${Y-h*1.02}`);lamp(X,y-h*.15,h*.24);lamp(X,Y-h*.12,h*.26)};
  let X=0;for(let i=0;i<12;i++)tree(i*145,800,190,150,50);pr(330,800,300);pr(790,800,280);pr(560,810,530);for(const X of[1060,1330]){rect('#f7efe0',X,730,210,80);poly('#c9502e',[X-26,734],[X+105,600],[X+236,734]);poly('#2f7d5a',[X+4,728],[X+105,624],[X+206,728]);line('#e0a93e',7,`M${X-30} 736L${X+105} 598L${X+240} 736`);for(let i=0;i<5;i++)win(X+18+i*38,752,16,40)}
  water(808,'#c79a76','#7d6f86',['#ffe3b4','#f3c690','#6d5e7c']);path('#6b4028','M1180 900Q1290 930 1420 890L1400 922Q1290 944 1200 922Z');path('#d8582f','M1220 890Q1300 850 1380 886L1376 896Q1300 878 1226 902Z');lamp(1300,890,26)}},
singapore:{o:{pose:'khoac',col:{a:'#3f7a68',as:'#2b5a4c',b:'#fbf3e3',bs:'#d3c6aa'}},land(){
  let X=1030;while(X<W){const w=r(56,92),h=r(200,420);rect('#a9c6d6',X,790-h,w,h);rect('#7d9fb5',X+w*.65,790-h,w*.35,h);for(let y=0;y<h/26-1;y++)for(let j=0;j<3;j++)win(X+7+j*w*.3,798-h+y*26,w*.18,12,'#d5e8ee');X+=w+6}
  for(const X of[330,480,630]){path('#d6e4ea',`M${X} 460L${X+76} 460L${X+90} 800L${X-14} 800Z`);path('#96b4c4',`M${X+48} 460L${X+76} 460L${X+90} 800L${X+44} 800Z`);for(let i=0;i<14;i++){win(X+8,474+i*23,28,9,'#8fb3c6');win(X+52,474+i*23,20,9,'#7299b0')}}path('#f0f5f4','M286 460Q300 428 380 430L700 424Q760 424 790 436Q750 462 700 462Z');path('#a9c0c8','M286 460Q500 452 790 436Q750 464 700 464Z');for(let i=0;i<11;i++)circ(340+i*38,424,12,pick(G.m));
  water(790,'#4fa3b8','#2d7793');for(const[X,h]of[[90,420],[215,330],[1010,300],[1480,380]]){path('#8a4f79',`M${X-16} 860Q${X-9} ${860-h*.5} ${X-20} ${860-h*.8}L${X+20} ${860-h*.8}Q${X+9} ${860-h*.5} ${X+16} 860Z`);for(let i=-8;i<9;i++)line(i%2?'#b57aa2':'#7a4169',4,`M${X} ${860-h*.72}Q${X+i*5} ${860-h*.9} ${X+i*h*.036} ${860-h*(1.02-Math.abs(i)*.008)}`);leaf([[X,860-h*.4,20],[X-3,860-h*.55,18],[X+3,860-h*.25,22]],120,60,G);lamp(X,860-h*.88,h*.3,'220,120,255');lamp(X,860-h*.4,h*.16,'120,255,190')}
  hill([[0,850],[400,880],[800,870],[1200,880],[1600,850]],g(850,1000,'#8cbf52','#4c8a3e'));tex(300,0,W,850,1100,['#b5d65c','#3f7d35'],60,10,.3)}},
nhatban:{o:{pose:'tua',col:{a:'#35506e',as:'#233a55',b:'#f3d3d6',bs:'#cfa6ae'}},skyc:['#5fa3d6','#93c4e4','#d6e8ee','#fdeef0'],land(){
  path('#7d9cc4','M250 800Q560 660 690 400Q712 372 740 380Q790 392 850 378Q880 376 900 402Q1030 660 1380 800Z');path('#5f7fab','M880 385Q1030 660 1380 800H980Q900 600 840 384Z');path('#fdfdfb','M690 400Q712 372 740 380Q790 392 850 378Q880 376 900 402Q930 470 975 540L930 510L905 560L870 505L835 580L800 510L760 570L735 505L690 555L670 505L620 535Q660 470 690 400Z');path('#c7d6ea','M880 385L900 402Q930 470 975 540L930 510L905 560L870 505Q880 440 850 379Z');
  hill([[0,740],[300,770],[800,790],[1200,770],[1600,730]],'#7faa86');for(let i=0;i<20;i++)tree(r(0,W),r(800,830),100,100,30,R()<.6?PK:G);
  x.save();x.translate(1290,840);for(let i=0;i<5;i++){const w=150-i*17,y=-i*78;rect('#c9432f',-w*.36,y-62,w*.72,62);rect('#93291d',w*.14,y-62,w*.22,62);rect('#fbf1de',-w*.24,y-50,w*.2,34);path('#3d5160',`M${-w*.86} ${y-54}Q${-w*.45} ${y-70} ${-w*.34} ${y-88}L${w*.34} ${y-88}Q${w*.45} ${y-70} ${w*.86} ${y-54}Q${w*.4} ${y-62} 0 ${y-62}Q${-w*.4} ${y-62} ${-w*.86} ${y-54}Z`);lamp(1290-w*.12,840+y-34,30);}line('#d8a63a',7,'M0-398V-480');x.restore();
  grass(850,4200,['#ffd9e3','#fffdf3','#f7a9c0']);branch(-10,250,1.35,PK);branch(1610,330,-1.2,PK);petals(90,['#ffd9e3','#fff','#f7a9c0'])}},
thuysi:{o:{pose:'xoa',laugh:1,col:{a:'#b8433a',as:'#8b2d27',b:'#e6e9e4',bs:'#b9c1bb'}},land(){
  const mt=(X,Y,w,h,a,b,sn)=>{poly(a,[X-w/2,Y],[X-w*.2,Y-h*.55],[X-w*.1,Y-h*.62],[X,Y-h],[X+w*.12,Y-h*.7],[X+w*.24,Y-h*.6],[X+w/2,Y]);poly(b,[X,Y-h],[X+w*.12,Y-h*.7],[X+w*.24,Y-h*.6],[X+w/2,Y],[X+w*.06,Y],[X-w*.02,Y-h*.5]);if(sn){poly('#fdfefe',[X-w*.17,Y-h*.57],[X-w*.1,Y-h*.62],[X,Y-h],[X+w*.12,Y-h*.7],[X+w*.24,Y-h*.6],[X+w*.17,Y-h*.52],[X+w*.1,Y-h*.6],[X+w*.05,Y-h*.45],[X-w*.02,Y-h*.6],[X-w*.07,Y-h*.42]);poly('#bdd2e6',[X,Y-h],[X+w*.12,Y-h*.7],[X+w*.24,Y-h*.6],[X+w*.17,Y-h*.52],[X+w*.1,Y-h*.6],[X+w*.05,Y-h*.45],[X-w*.02,Y-h*.6])}};
  mt(260,800,760,430,'#8fa9c6','#6f8cb0',1);mt(1340,800,820,460,'#8fa9c6','#6f8cb0',1);mt(620,800,720,500,'#7c97b8','#5a7799',1);mt(1020,800,560,340,'#7c97b8','#5a7799',1);
  water(785,'#5fb8c4','#3b93ae');hill([[0,770],[260,800],[520,850],[800,870],[1200,840],[1600,760]],g(760,960,'#a7d068','#6aa646'));for(let i=0;i<34;i++){const X=pick([r(0,430),r(1150,1600)]);pine(X,r(810,870),r(80,150))}
  for(const[X,Y,k]of[[290,880,1],[1220,870,1.1],[1430,830,.8]]){x.save();x.translate(X,Y);x.scale(k,k);rect('#f7efe0',-60,-44,120,44);rect('#9a6238',-60,-92,120,48);poly('#9a6238',[-60,-92],[0,-138],[60,-92]);line('#5e3a22',13,'M-88-78L0-146L88-78');for(let i=0;i<3;i++){rect('#5b8fa6',-46+i*36,-82,20,24);rect('#d8433c',-48+i*36,-56,24,7)}lamp(X,Y-66*k,46*k);x.restore()}lights=lights.map(l=>l);grass(880,4000)}},
london:{o:{pose:'khoac',col:{a:'#5a5f73',as:'#3f4356',b:'#d9b26a',bs:'#b38a42'}},skyc:['#5b8fc2','#92b9d8','#dfe3de','#f9e6cd'],land(){
  hill([[0,770],[800,785],[1600,775]],'#8dab7a');let X=640;while(X<W+60){rect('#dcc496',X,650,66,190);rect('#b99c68',X+46,650,20,190);poly('#dcc496',[X+22,650],[X+30,590],[X+38,650]);for(let i=0;i<4;i++)win(X+10,664+i*42,13,28,'#6d7f86');win(X+28,680,13,28,'#6d7f86');X+=66}
  const T=470;rect('#dfc899',T-52,430,104,420);rect('#b99a66',T+20,430,32,420);for(let i=0;i<9;i++){line('#a98a58',2,`M${T-52} ${470+i*42}H${T+52}`);for(let j=0;j<4;j++)win(T-42+j*23,480+i*42,9,26,'#7d7258')}rect('#e9d6ab',T-62,330,124,106);rect('#c2a26c',T+34,330,28,106);circ(T-6,384,42,'#c79a3c');circ(T-6,384,36,'#fffdf2');line('#2c3440',5,`M${T-6} 384L${T-6} 356M${T-6} 384L${T+12} 394`);for(let i=0;i<12;i++)circ(T-6+Math.cos(i*.5236)*30,384+Math.sin(i*.5236)*30,2,'#2c3440');lamp(T-6,384,70,'255,238,170');rect('#dfc899',T-46,284,92,48);poly('#4d6470',[T-60,288],[T-30,236],[T+30,236],[T+60,288]);poly('#5d7683',[T-28,236],[T,150],[T+28,236]);line('#d8a63a',5,`M${T} 152V122`);lamp(T,300,40);
  for(let i=0;i<4;i++)tree([60,210,1260,1500][i],850,200,230,90);pavement(840,'#b9b4aa','#8e8a84');x.save();x.translate(1090,850);rect('#c9281f',-140,-190,280,170);rect('#9a1b15',90,-190,50,170);for(const y of[-176,-100])for(let i=0;i<6;i++){rect('#cfe3ea',-128+i*42,y,34,40);lights.push(['w',1090-128+i*42,850+y,34,40])}rect('#f7efe0',-140,-122,280,8);for(const X of[-84,84]){circ(X,-18,25,'#2b2b30');circ(X,-18,11,'#b9bcc2')}x.restore();
  for(const X of[250,1420]){line('#2f3a40',9,`M${X} 900V640`);poly('#2f3a40',[X-22,640],[X-15,592],[X+15,592],[X+22,640]);rect('#fff1c0',X-11,600,22,34);lamp(X,617,90)}}},
tet:{o:{pose:'khoac',col:{a:'#b02a24',as:'#861b18',b:'#f2c14a',bs:'#cb9529'}},skyc:['#5aa7d8','#9bd0e8','#fbe9c6','#ffe1c0'],land(){
  hill([[0,760],[400,720],[800,770],[1200,715],[1600,760]],'#93bd8a');rect('#f4d9a0',930,560,560,290);rect('#d8b474',1390,560,100,290);path('#9e4a32','M870 572Q930 540 960 470L1460 470Q1490 540 1550 572Q1210 548 870 572Z');for(let i=0;i<28;i++)line('#7c3524',2,`M${962+i*18} 474L${900+i*23} 566`);for(let i=0;i<5;i++){rect('#7a4428',965+i*100,640,58,210);rect('#a5653c',971+i*100,648,46,90);lights.push(['w',971+i*100,650,46,86])}
  for(const X of[950,1160,1350])lantern(X,628,27);pavement(845,'#d9b98a','#b08c61');tree(300,880,460,620,330,YL);tree(800,860,220,300,170,PK);for(const X of[90,560]){path('#b0482c',`M${X-36} 850L${X+36} 850L${X+28} 910L${X-28} 910Z`);leaf([[X,806,46],[X-20,826,34],[X+22,824,34]],180,100,G);for(let i=0;i<16;i++)circ(X+r(-46,46),r(774,846),7,'#f08a24')}
  string(-20,270,700,240,6,(a,b)=>{poly('#d8261c',[a-22,b],[a+22,b],[a+22,b+46],[a,b+60],[a-22,b+46]);star(a,b+25,13,'#ffd83a')});string(900,240,1620,290,6,(a,b)=>lantern(a,b+42,25));branch(1610,280,-1.1,PK);petals(100,['#ffe25e','#ffd0dc','#fff6c4']);if(N)for(const[a,b,q]of[[250,170,90],[1080,190,110],[760,330,70]])firework(a,b,q,pick(['255,210,90','255,120,110','160,220,255']))}},
valentine:{o:{pose:'tua',col:{a:'#a8324a',as:'#7d2034',b:'#fdf1ee',bs:'#dcc2c2'}},skyc:['#6f86c8','#c99bcb','#f8b4ba','#ffe0c2'],nsky:['#1c1548','#4a2a70','#9a4a84','#e58a94'],tone:['#d49ab4','206,150,184','255,220,222','255,238,232'],land(){
  water(740,'#f0a0a8','#a8688e',['#ffe9d0','#ffd0c4','#8a5a88']);hill([[0,730],[280,745],[520,760],[1100,760],[1380,735],[1600,715]],'#a77fa6');for(const[X,Y,q,c]of[[300,330,86,'#e0455c'],[1290,290,98,'#f28aa0'],[1010,430,48,'#f6b04a'],[590,450,42,'#c04a8c']]){heartp(X,Y,q,c);line('#7a4a4a',2,`M${X-q*.3} ${Y+q*.6}L${X-q*.12} ${Y+q*1.15}M${X+q*.3} ${Y+q*.6}L${X+q*.12} ${Y+q*1.15}`);rect('#9a6238',X-q*.16,Y+q*1.15,q*.32,q*.24);lamp(X,Y+q*.5,q*.9,'255,150,110')}
  grass(840,3400,['#e0455c','#f28aa0','#fff','#d62f4a']);branch(-10,420,1.1,PK);petals(120,['#f7a9c0','#e0455c','#ffe3ea'])}},
quockhanh:{o:{pose:'xoa',laugh:1,col:{a:'#ffd23f',as:'#e6b220',b:'#d8332b',bs:'#b3261f'}},land(){
  let X=0;while(X<W){const w=r(60,105),h=r(130,330);rect('#a9c2d2',X,810-h,w,h);rect('#86a5ba',X+w*.7,810-h,w*.3,h);for(let y=0;y<h/28-1;y++)for(let j=0;j<3;j++)win(X+8+j*w*.29,820-h+y*28,w*.16,13,'#d5e6ec');X+=w+4}
  const B=1130;path('#8fb6cc',`M${B-70} 810Q${B-84} 480 ${B-14} 260L${B+4} 210Q${B+66} 420 ${B+70} 810Z`);path('#5f8ba8',`M${B+10} 214Q${B+66} 420 ${B+70} 810H${B+16}Z`);path('#dfeaee',`M${B+20} 430Q${B+110} 418 ${B+118} 440Q${B+70} 458 ${B+20} 452Z`);for(let i=0;i<17;i++)win(B-56,470+i*20,64,7,'#c4dce6');lamp(B+90,440,40);
  rect('#f2d38a',250,640,460,190);rect('#d5ae5e',620,640,90,190);poly('#a85a3c',[230,644],[270,590],[690,590],[730,644]);rect('#f2d38a',420,520,120,130);poly('#a85a3c',[410,524],[480,456],[550,524]);circ(480,568,24,'#fffdf2');line('#444',4,'M480 568V552M480 568H492');for(let i=0;i<9;i++){win(270+i*48,680,22,44,'#8a6a48');win(270+i*48,752,22,56,'#8a6a48')}
  pavement(828,'#d6c3a2','#ab987a');for(let i=0;i<8;i++){const X=40+i*215;line('#8a8f94',7,`M${X} 900V560`);flag(X+4,566,118,76);}string(-20,270,1620,270,17,(a,b)=>{poly('#d8261c',[a-26,b],[a+26,b],[a,b+48]);star(a,b+17,10,'#ffd83a')});if(N)for(const[a,b,q]of[[270,400,120],[800,380,100],[1380,390,130]])firework(a,b,q,pick(['255,210,90','255,110,90','255,240,190']))}},
trungthu:{o:{pose:'tua',col:{a:'#4a63b0',as:'#364b8d',b:'#fff0cf',bs:'#e3cfa4'}},skyc:['#3f78b8','#e09a7a','#f7c480','#fde6b4'],tone:['#c79a9c','196,150,160','255,226,190','255,240,214'],mo:[1090,400,150],land(){
  hill([[0,740],[360,690],[760,760],[1180,700],[1600,740]],'#6d8f7a');water(800,'#6d8fa0','#3f6480',['#ffe3b4','#f3c690','#4a6a80']);
  for(const[X,Y]of[[180,820],[1400,815]]){rect('#d9a45e',X-90,Y-110,180,110);path('#8a4030',`M${X-150} ${Y-100}Q${X-90} ${Y-130} ${X-70} ${Y-180}L${X+70} ${Y-180}Q${X+90} ${Y-130} ${X+150} ${Y-100}Q${X} ${Y-120} ${X-150} ${Y-100}Z`);for(let i=0;i<3;i++)win(X-70+i*52,Y-84,34,56,'#7a5030')}
  tree(330,880,330,460,200);const sl=(X,Y,q,c)=>{line('#6b4028',3,`M${X} ${Y-q*2}V${Y-q}`);x.lineWidth=3;circ(X,Y,q*1.02,'rgba(255,240,190,.35)');star(X,Y,q,c);star(X,Y,q*.55,'#ffe08a');line(c,4,`M${X-q*.5} ${Y+q*.8}q-8 20 0 36M${X+q*.5} ${Y+q*.8}q8 20 0 36`);lamp(X,Y,q*1.8,'255,150,80')};
  string(-20,260,760,300,5,(a,b,i)=>i%2?lantern(a,b+44,27,'#e8872c','#ffc46a'):sl(a,b+58,38,'#e0382c'));string(860,250,1620,280,5,(a,b,i)=>i%2?sl(a,b+58,38,'#3f9a62'):lantern(a,b+44,27));for(let i=0;i<16;i++){const X=r(40,1560),Y=r(850,960);path('#f3a9b8',`M${X-26} ${Y}Q${X} ${Y+18} ${X+26} ${Y}L${X+12} ${Y-5}L${X} ${Y-15}L${X-12} ${Y-5}Z`);lamp(X,Y-8,34)}petals(30,['#f3c24a','#fff1c0'])}},
noel:{fg:['#dbe8f4','#8fb0d2'],o:{pose:'khoac',col:{a:'#2f6b4a',as:'#1f4c34',b:'#f3ece0',bs:'#cbbfab'},hat:1,scarf:['#c8302a','#c8302a']},skyc:['#7fa9d0','#a9c6de','#dce8f0','#f8f0ea'],land(){
  hill([[0,740],[400,700],[800,760],[1200,700],[1600,740]],'#cfdfec');rect('#d6a98c',950,540,360,300);rect('#b4836a',1220,540,90,300);poly('#8a4d42',[930,546],[1130,420],[1330,546]);poly('#fdfefe',[925,548],[1130,414],[1335,548],[1310,548],[1130,440],[950,548]);for(const X of[960,1230]){rect('#d6a98c',X,390,80,450);rect('#b4836a',X+54,390,26,450);poly('#5f6f86',[X-8,392],[X+40,240],[X+88,392]);poly('#fdfefe',[X-8,392],[X+40,240],[X+34,320],[X+16,392]);win(X+26,440,26,64,'#f0d28a');line('#d8a63a',5,`M${X+40} 244V204M${X+30} 220H${X+50}`)}circ(1130,560,36,'#f4d58a');lamp(1130,560,70);for(let i=0;i<3;i++)win(1056+i*56,640,30,90,'#f0d28a');path('#6b4028','M1090 840V770Q1130 720 1170 770V840Z');
  let X=-30;for(let i=0;i<3;i++){house(X+i*160,840,150,170,pick(['#e3c39a','#cf8f77','#d9d2c0']),'#a9826a',['#f7fafc','#cddbe8'],2,3)}
  for(let i=0;i<9;i++)pine(r(0,W),r(830,850),r(110,190),1);hill([[0,840],[400,850],[800,835],[1200,850],[1600,830]],g(830,1100,'#fbfdfe','#bcd2e6'));tex(120,0,W,850,1100,['#fff','#a9c4de'],140,10,.3);
  const T=520;pine(T,920,640,1);for(let i=0;i<70;i++){const t=Math.sqrt(R()),y=300+t*540,w=(y-280)*.38;const X=T+r(-w,w);circ(X,y,r(7,12),pick(['#d8302a','#f3c24a','#4f8fd0','#f7f3e8']));if(i%2)lamp(X,y,26,pick(['255,200,90','255,110,90','130,200,255']))}star(T,284,36,'#ffd83a');lamp(T,284,90);
  for(const[X,c,b]of[[380,'#c8302a','#f3c24a'],[450,'#3f7a68','#f7f3e8'],[610,'#4f6fa8','#f3c24a']]){rect(c,X,868,70,58);rect(b,X+29,868,12,58);rect(b,X,888,70,9)}petals(90,['#fff'],1)}},
nammoi:{o:{pose:'khoac',laugh:0,col:{a:'#4a4f70',as:'#363a56',b:'#f7efe0',bs:'#d8ccb6'}},skyc:['#5f7fc0','#c59ac0','#f7b79a','#ffe3b0'],tone:['#c9a0b4','196,150,180','255,226,210','255,240,226'],land(){
  let X=0;while(X<W){const w=r(56,110),h=r(140,430);rect('#7f93b4',X,810-h,w,h);rect('#64789b',X+w*.7,810-h,w*.3,h);for(let y=0;y<h/26-1;y++)for(let j=0;j<3;j++)win(X+8+j*w*.29,820-h+y*26,w*.16,12,'#c9d6e4');X+=w+4}water(808,'#8d93b8','#54618f',['#ffe3b4','#f7b79a','#3f4d7c']);
  for(const[a,b,q]of[[210,300,150],[560,420,95],[1050,390,110],[1400,280,170],[800,280,70]]){if(N)firework(a,b,q,pick(['255,210,90','255,120,140','140,210,255','190,255,170']));else heartp(a,b+40,q*.28,pick(['#e0455c','#f6b04a','#5b8fb9','#f28aa0']))}string(-20,220,1620,220,20,(a,b)=>{circ(a,b,6,'#ffe9a8');lamp(a,b,24)});petals(120,['#ffd83a','#e0455c','#5bb0d8','#fff'])}},
dongco:{o:{pose:'tua',col:{a:'#ff7a6b',as:'#ec5f52',b:'#3f8efc',bs:'#2c74dc'}},land(){
  water(740,'#3f97bd','#2f7fae');hill([[0,725],[230,742],[430,768],[1100,775],[1380,745],[1600,715]],'#79b1a8');hill([[0,800],[400,785],[800,812],[1200,790],[1600,770]],g(780,900,'#a3cc63','#76ae48'));house(1180,830,110,70,'#fbf3dc','#d9d2bd',['#d8573c','#a93d2d'],1,3);for(let i=0;i<14;i++){const X=r(0,W);if(X<560||X>1320)tree(X,r(810,850),r(50,90),r(60,100),24)}tree(300,900,420,560,320);grass(845,6000);petals(40,['#fffdf3','#f8c9cf'])}}
};

/* ---------- máy chiếu: ghép trời, mây, cảnh, hai bạn; mỗi lớp vẽ sẵn một lần, chỉ phần động vẽ lại ---------- */
const NIGHT=['#0b1440','#1b2c6b','#3d4f96','#8a78b0'],DAY=['#2472b9','#3f93cf','#86c6e4','#dcefe6'];
const CLOUD=new Path2D('M0 60q4-34 38-30 14-34 50-22 30-14 44 16 32 0 30 36z'),HEART2=new Path2D('M0 9S-11 2-11-5A6 6 0 0 1 0-8 6 6 0 0 1 11-5C11 2 0 9 0 9Z');
window.Canh=cv=>{
  const cx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');
  let key,night,w=0,h=0,dpr=1,sc,cs,ox,oy,LY=null,q,seen=true,raf=0,lastT=0,stars=[],P=[],FW=[];
  const layer=fn=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;x=c.getContext('2d');x.setTransform(dpr*sc,0,0,dpr*sc,ox*dpr,oy*dpr);fn();return c};
  function build(){
    w=cv.clientWidth;h=cv.clientHeight;if(!w||!h||!key)return;
    dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
    const lift=w<700?84:70,top=w<700?208:80;
    sc=w<700?Math.min(w*.86/620,(h-top-lift)/700):w/W;sc=Math.max(sc,w/W);cs=Math.min(sc,(h-top-lift)/700);
    ox=Math.min(0,Math.max(w-W*sc,w/2-822*sc));oy=h-lift-H*sc;
    s=[...key].reduce((a,c)=>a*31+c.charCodeAt(0),7)%2147483646+1;N=night;lights=[];parts=null;fires=[];q=S[key];
    const y0=-oy/sc,yb=(h-oy)/sc,n=c=>N?mixN(c):c,G=q.fg||['#8fd46a','#74bd52'];
    const sky=layer(()=>{
      rect(g(y0,820,...(N?(q.nsky||NIGHT):(q.skyc||DAY))),0,y0,W,yb-y0);
      const phone=w<700;stars=[];if(N)for(let i=0;i<110;i++){const X=(r(0,w)-ox)/sc,Y=(Math.pow(R(),1.3)*h*.62-oy)/sc,z=r(.7,1.7)/sc;if(i%3)circ(X,Y,z,`rgba(255,255,255,${r(.35,.9)})`);else stars.push([X,Y,z*1.25,r(0,6),r(.8,2.2)])}
      if(q.mo)moon(q.mo[0],q.mo[1]-(N?20:0),q.mo[2]*(N?1:.8));else if(N)moon((w*(phone?.85:.9)-ox)/sc,(h*(phone?.35:.17)-oy)/sc,(phone?21:32)/sc);
    });
    const land=layer(()=>{q.land();if(N){x.globalCompositeOperation='source-atop';rect('rgba(20,30,88,.56)',0,0,W,H);x.globalCompositeOperation='source-over';for(const l of lights)if(l[0]==='w')rect(pick(['#ffd27a','#ffe3a0','#ffbf5e']),l[1],l[2],l[3],l[4])}});
    const glow=N&&lights.some(l=>l[0]==='g')?layer(()=>{x.globalCompositeOperation='lighter';for(const[a,X,Y,z,c]of lights)if(a==='g'){const f=x.createRadialGradient(X,Y,0,X,Y,z);f.addColorStop(0,`rgba(${c},.85)`);f.addColorStop(.3,`rgba(${c},.35)`);f.addColorStop(1,`rgba(${c},0)`);circ(X,Y,z,f)}}):null;
    const front=layer(()=>{hill([[0,930],[420,872],[805,850],[1200,868],[1600,925]],n(G[0]));hill([[0,1010],[500,985],[1100,1000],[1600,965]],n(G[1]));rect(n(G[1]),0,H-2,W,yb-H+4);
      if(!q.fg)for(const[X,Y,c]of[[180,960,'#ff8fa3'],[430,925,'#fff'],[1190,915,'#ffd23f'],[1400,960,'#ff8fa3'],[1010,1030,'#fff'],[560,1040,'#ffd23f'],[80,1040,'#fff']]){line(n('#4f9a3c'),6,`M${X} ${Y+44}V${Y}`);for(let j=0;j<5;j++)circ(X+Math.cos(j*1.257)*11,Y+Math.sin(j*1.257)*11,9,n(c));circ(X,Y,7,n(c==='#ffd23f'?'#fff':'#ffd23f'))}});
    P=parts?Array.from({length:parts.n},()=>({x:R(),y:R(),v:r(14,30),z:parts.snow?r(1.2,3):r(3,5.5),a:r(0,6),c:pick(parts.c)})):[];FW=fires;
    LY={sky,land,glow,front,snow:parts?.snow};
  }
  const blit=c=>{cx.setTransform(1,0,0,1,0,0);cx.drawImage(c,0,0)},scene=()=>cx.setTransform(dpr*sc,0,0,dpr*sc,ox*dpr,oy*dpr),screen=()=>cx.setTransform(dpr,0,0,dpr,0,0);
  function draw(t){
    if(!LY)return;x=cx;cx.globalAlpha=1;blit(LY.sky);scene();
    for(const[X,Y,z,a,v]of stars){cx.globalAlpha=.35+.6*Math.abs(Math.sin(t*v*.5+a));circ(X,Y,z,'#fff')}
    FW.forEach(([X,Y,z,c],i)=>{const p=(t/3.6+i*.37+.12)%1;if(p>.55)return;const e=p/.55,d=z*(1-Math.pow(1-e,3));cx.globalAlpha=1-e*e;cx.strokeStyle=`rgb(${c})`;cx.lineWidth=3.4;cx.lineCap='round';cx.beginPath();for(let k=0;k<26;k++){const a=k/26*6.283,u=d*(k%2?1:.78),yy=e*e*z*.18;cx.moveTo(X+Math.cos(a)*u*.62,Y+Math.sin(a)*u*.62+yy*.6);cx.lineTo(X+Math.cos(a)*u,Y+Math.sin(a)*u+yy)}cx.stroke()});
    screen();cx.fillStyle=N?'#8d9be0':'#fff';
    for(const[a,b,k,v]of[[.1,.29,.62,5],[.62,.36,.5,3.4],[.95,.03,.42,4.2],[.4,.43,.34,2.6]]){const m=w<700?1:1.7,L=w+220*m;cx.globalAlpha=N?.3:.9;cx.save();cx.translate((a*L+t*v)%L-190*m,b*h);cx.scale(k*m,k*m);cx.fill(CLOUD);cx.restore()}
    cx.globalAlpha=1;blit(LY.land);if(LY.glow){cx.globalAlpha=.8+.2*Math.sin(t*1.7);blit(LY.glow);cx.globalAlpha=1}blit(LY.front);
    const fall=()=>{screen();for(const p of P){const Y=(p.y*(h+30)+t*p.v)%(h+30)-15,X=((p.x*w+Math.sin(t*.7+p.a)*16+t*(LY.snow?3:9))%(w+20)+w+20)%(w+20)-10;cx.globalAlpha=N?.7:.9;if(LY.snow)circ(X,Y,p.z,'#fff');else ell(X,Y,p.z,p.z*.55,p.c,p.a+t*.9)}cx.globalAlpha=1};
    if(!LY.snow)fall();
    // hai bạn đứng trên đồi; cảnh rộng quá thì hai bạn thu nhỏ cho vừa khung
    const fx=ox+800*sc,fy=oy+945*sc;cx.setTransform(dpr*cs*2.05,0,0,dpr*cs*2.05,fx*dpr,fy*dpr);couple(cx,q.o,t,N);
    // thỉnh thoảng một trái tim bay lên
    const hp=(t%7)/3.2;if(hp<1&&!still.matches){cx.save();cx.translate(24+Math.sin(hp*7)*6,-196-hp*52);const z=.9*Math.min(1,hp*5);cx.scale(z,z);cx.globalAlpha=1-hp*hp;cx.fillStyle='#ff6b7f';cx.fill(HEART2);cx.restore();cx.globalAlpha=1}
    if(LY.snow)fall();
  }
  const T0=performance.now(),now=()=>still.matches?1.2:(performance.now()-T0)/1000+1.2;
  function loop(ts){raf=0;if(ts-lastT>31){lastT=ts;draw(now())}if(seen&&!document.hidden&&!still.matches)raf=requestAnimationFrame(loop)}
  const go=()=>{raf||=requestAnimationFrame(loop)};
  new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen)go()}).observe(cv);
  new ResizeObserver(()=>{if(cv.clientWidth!==w||cv.clientHeight!==h){build();draw(now());go()}}).observe(cv);
  document.addEventListener('visibilitychange',go);still.addEventListener('change',go);
  return{set(k,n){if(k===key&&n===night)return;key=k;night=n;build();draw(now());go()},top:(k,n)=>n?(S[k].nsky||NIGHT)[0]:(S[k].skyc||DAY)[0],keys:Object.keys(S)};
};
})();
