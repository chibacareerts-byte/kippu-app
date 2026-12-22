{
const $=i=>document.getElementById(i),all=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),yen=n=>Number(n||0).toLocaleString('ja-JP');
const KINDS=['電車・バス','新幹線','飛行機','宿泊費','私用車','タクシー','その他'];
// アイコン（24×24、currentColor）
const W='<circle cx="7.2" cy="17" r="2.1"/><circle cx="16.8" cy="17" r="2.1"/>',CAR='<path fill-rule="evenodd" d="M6.8 7.2h10.4l2.2 4.3c1.2.3 1.9 1.1 1.9 2.3V17h-1.7a2.9 2.9 0 0 0-5.7 0h-3.8a2.9 2.9 0 0 0-5.7 0H2.7v-3.2c0-1.2.7-2 1.9-2.3zM8 8.9l-1.3 2.6h4.5V8.9zm4.8 0v2.6h4.5L16 8.9z"/>'+W;
const ICON={
train:'<path fill-rule="evenodd" d="M8 2.5h8A3.5 3.5 0 0 1 19.5 6v9A3.5 3.5 0 0 1 16 18.500H8A3.5 3.5 0 0 1 4.500 15V6A3.500 3.500 0 0 1 8 2.500zM7 7v4.500h10V7zM10 4.200v1.200h4V4.200zM8.300 13.600a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600zm7.400 0a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600z"/><path d="M8.200 18.500h2L8.200 22H6zM13.800 18.500h2L18 22h-2.200z"/>',
bus:'<path fill-rule="evenodd" d="M6.500 3h11A2.500 2.500 0 0 1 20 5.500V18h-1v2.200a.8.8 0 0 1-.8.8h-1.400a.8.8 0 0 1-.8-.8V18H8v2.200a.8.8 0 0 1-.8.8H5.800a.8.8 0 0 1-.8-.8V18H4V5.500A2.500 2.500 0 0 1 6.500 3zM6 7v5.500h5.200V7zm6.800 0v5.500H18V7zM8 4.300v1.200h8V4.300zM7.200 14.200a1.200 1.200 0 1 0 0 2.400 1.200 1.200 0 0 0 0-2.400zm9.600 0a1.200 1.200 0 1 0 0 2.400 1.200 1.200 0 0 0 0-2.400z"/>',
shin:'<path fill-rule="evenodd" d="M2 6h8.500c5.500 0 9.500 4.200 11.300 7.700.8 1.600-.2 3.300-2 3.300H2zM12.300 8.200v3h4.900c-1.300-1.400-3-2.500-4.900-3zM3.500 8.200v2.500H6V8.200zm4 0v2.500H10V8.200z"/><path d="M2 18.600h19V20H2z"/>',
air:'<path d="M12 2c1 0 1.700 1.200 1.700 2.800v4.400l7.800 4.700v2.200l-7.800-2.400v4.200l2.300 1.800V21.500L12 20.300l-4 1.200v-1.800l2.300-1.800v-4.200l-7.800 2.400v-2.200l7.800-4.700V4.800C10.300 3.200 11 2 12 2z"/>',
bed:'<path d="M2 5h2v8h8V8h6.500A3.500 3.500 0 0 1 22 11.500V19h-2v-3H4v3H2z"/><circle cx="8" cy="9.600" r="2.200"/>',
car:CAR,taxi:'<path d="M9.500 3.500h5l.7 2.700H8.800z"/>'+CAR,
etc:'<path fill-rule="evenodd" d="M5 2.500l2.300 1.500 2.400-1.500L12 4l2.300-1.500L16.700 4 19 2.500v19L16.700 20l-2.400 1.500L12 20l-2.300 1.500L7.300 20 5 21.500zM8 8v1.700h8V8zm0 4v1.700h8V12z"/>',
doc:'<path fill-rule="evenodd" d="M6 2h8.500L20 7.500V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1.500 8v1.800h9V10zm0 4v1.800h6V14z"/>',
clock:'<path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16z"/><path d="M11 6.500h2V11.600l3 2.600-1.300 1.500L11 12.500z"/>',
list:'<path d="M8 5h13v2.200H8zM8 11h13v2.200H8zM8 17h13v2.200H8z"/><circle cx="4" cy="6.100" r="1.500"/><circle cx="4" cy="12.100" r="1.500"/><circle cx="4" cy="18.100" r="1.500"/>',
plus:'<path d="M10.500 4h3v6.500H20v3h-6.500V20h-3v-6.500H4v-3h6.500z"/>',
book:'<path fill-rule="evenodd" d="M2 4.500h6.500c1.500 0 2.800.6 3.500 1.600.7-1 2-1.600 3.500-1.600H22v14h-7c-1.200 0-2.300.5-3 1.500-.7-1-1.800-1.500-3-1.500H2zm2 2v10h5c.7 0 1.400.1 2 .4V8.500c0-1.200-1-2-2.500-2zm16 0h-4.500c-1.500 0-2.500.8-2.500 2v8.400c.6-.3 1.300-.4 2-.4h5z"/>',
send:'<path fill-rule="evenodd" d="M22 2l-6.500 20-4.700-8.800L2 8.500zm-5 4.800L7.300 9l4.600 2.400zm1.300 1.200l-5 4.800 2.400 4.600z"/>',
bag:'<path fill-rule="evenodd" d="M9 3h6a2 2 0 0 1 2 2v2h3a2 2 0 0 1 2 2v3.200l-7.500 1.600v-1h-5v1L2 12.200V9a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2zm0 2v2h6V5z"/><path d="M2 14l7.500 1.600v1h5v-1L22 14v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/>',
pen:'<path d="M15.500 3.500l5 5L8.500 20.500l-6 1 1-6z"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const KI={'電車・バス':'train',新幹線:'shin',飛行機:'air',宿泊費:'bed',私用車:'car',タクシー:'taxi',その他:'etc'};
// 「電車・バス」は、支払先や区間に「バス」とあればバスの絵にする
const icon=e=>ic(e.kind==='電車・バス'&&/バス/.test([e.payee,e.from,e.to,e.memo].join())?'bus':KI[e.kind]||'etc');
all('[data-i]').forEach(x=>x.innerHTML=ic(x.dataset.i));
const TRANSIT=['電車・バス','新幹線','飛行機'],NEED=['新幹線','飛行機','宿泊費'],MAX=36;
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
const shift=(ym,n)=>{const [y,m]=ym.split('-').map(Number);return iso(new Date(y,m-1+n,1)).slice(0,7)};
const mName=ym=>`${+ym.slice(0,4)}年${+ym.slice(5)}月`;
const dName=d=>{const [y,m,n]=d.split('-').map(Number);return `${m}月${n}日（${'日月火水木金土'[new Date(y,m-1,n).getDay()]}）`};
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h};
const sum=e=>e.amount*(e.dir==='往復'?2:1),arrow=d=>d==='往復'?'⇔':'⇒';
const rkey=e=>[e.kind,e.from,e.to,e.dir,e.payee].join('|');

let db=null,base='me',tpl=null,tplName='',ready=false,entries=[],routes=[],months={},profile={},ym=day().slice(0,7),view='list',editing=null,back=false,saved=new Set(),draftOn=false,busy=false;

/* ---------- 表示部品 ---------- */
const ticket=(e,cls='',tag='div',attr='')=>{
  const leg=e.from||e.to?`${esc(e.from||'　　')} ${arrow(e.dir)} ${esc(e.to||'　　')}`:esc(e.payee||e.kind);
  return `<${tag} class="t ${cls}" ${attr}><span class="a"><span>${esc(e.kind)}${e.dir?'・'+esc(e.dir):''}</span><span>${e.date?+e.date.slice(5,7)+'.'+(+e.date.slice(8)):''}</span></span><span class="b">${leg}</span><span class="c"><span>${esc([e.from||e.to?e.payee:'',e.visit,e.memo].filter(Boolean).join(' / '))}${e.receipt==='あり'?' 領収書あり':NEED.includes(e.kind)?' <i>領収書なし</i>':''}</span><b>${yen(sum(e))}円</b></span></${tag}>`;
};
// 行き先が1行に収まるまで文字を小さくする（12pxまで。それでも長ければ…で省略）
const fit=()=>{for(const b of document.querySelectorAll('#rows .m b')){let z=17;b.style.fontSize='';const w=()=>[...b.children].reduce((t,x)=>t+x.scrollWidth,0)+parseFloat(getComputedStyle(b).columnGap||0)*(b.children.length-1);while(w()>b.clientWidth+1&&z>12)b.style.fontSize=--z+'px'}};
addEventListener('resize',()=>{clearTimeout(fit.t);fit.t=setTimeout(fit,150)});
const row=e=>{
  const n=[e.visit,e.memo].filter(Boolean).join('　'),ng=NEED.includes(e.kind)&&e.receipt!=='あり',a=e.dir==='往復'?'⇔':'→';
  return `<button class="r card" data-id="${esc(e.id)}"><span class="o">${icon(e)}</span><span class="m"><b>${e.from||e.to?`<span>${esc(e.from)}</span><span class="ar">${a}</span><span>${esc(e.to)}</span>`:esc(e.payee||e.kind)}</b><small>${esc(e.kind)}${e.dir?`<i>|</i>${esc(e.dir)}`:''}</small><span class="tag ${n?'':'no'}">${ic(n?'bag':'pen')}<span>${esc(n||'メモなし')}</span></span>${ng?'<span class="tag ng">領収書なし</span>':''}</span><span class="y">¥${yen(sum(e))}</span><span class="go2" aria-hidden="true">›</span></button>`;
};
/* ---------- スタンプ：絵柄40 × 枠12 × 色8 ---------- */
const petals=(n,R,q)=>{let d='';for(let i=0;i<=120;i++){const a=i*Math.PI/60,v=R*(1-q+q*Math.abs(Math.cos(n*a/2)));d+=(i?'L':'M')+(20+v*Math.sin(a)).toFixed(1)+' '+(18-v*Math.cos(a)).toFixed(1)}return d+'z'};
const dot=(x,y,k)=>`M${x-k} ${y}a${k} ${k} 0 1 0 ${2*k} 0a${k} ${k} 0 1 0 ${-2*k} 0`;
const MOT={船:'M4 22h32l-5 9H9zM20 22V4l11 14H20M2 35q4-4 9 0t9 0 9 0 9 0',川:'M8 3q8 8 0 16t0 14M20 3q8 8 0 16t0 14M32 3q8 8 0 16t0 14',波:'M2 14q5-10 12 0t12 0 12 0M2 24q5-10 12 0t12 0 12 0M2 34q5-10 12 0t12 0 12 0',灯台:'M15 34l2-22h6l2 22zM14 12h12M17 12V6h6v6M20 2v4M29 8l8-3M29 12l8 2M11 8L3 5M11 12l-8 2M16 23h8',魚:'M3 18q12-14 25 0q-13 14-25 0zM28 18l9-8v16zM11 16v.1M17 12q4 6 0 12',橋:'M2 25h36M8 7v26M32 7v26M8 7q12 24 24 0M8 7L1 18M32 7l7 11',
山:'M2 32L15 8l7 11 5-6 11 19zM10 17l5 4 5-4',富士山:'M2 32q11-5 14-24h8q3 19 14 24zM14 16l3 3 3-3 3 3 3-3',朝日:'M8 26a12 12 0 0 1 24 0M2 26h36M20 4v6M5 11l5 4M35 11l-5 4M8 32h24',雲:'M11 29a7 7 0 0 1 0-14 9 9 0 0 1 17-3 8.500 8.500 0 0 1 2 17z',月:'M26 4a14.500 14.500 0 1 0 9 20A12 12 0 0 1 26 4zM8 5v.1M4 11v.1',星:'M20 2l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z',雪:'M20 2v32M6 10l28 16M34 10L6 26M16 5l4 4 4-4M16 31l4-4 4 4M6 15l5-2-1-5M34 15l-5-2 1-5',
桜:petals(5,17,.42)+dot(20,18,2.5),梅:[0,1,2,3,4].map(i=>dot(+(20+10*Math.sin(i*1.2566)).toFixed(1),+(18-10*Math.cos(i*1.2566)).toFixed(1),6)).join('')+dot(20,18,2),花:petals(8,16,.3)+dot(20,18,5),松:'M20 3l10 12h-6l8 10H8l8-10h-6zM20 25v9',竹:'M10 3h7v31h-7zM10 13h7M10 23h7M24 9h6v25h-6zM24 18h6M24 27h6M17 9q7-5 11-3',稲穂:'M19 34Q19 16 28 4M24 12q7 0 9-6M22 19q8 1 11-5M20 26q8 1 11-5M24 13q-7-1-8-7M21 20q-7-1-9-7M20 27q-7-1-9-7',木の葉:'M7 27Q5 7 33 4q2 28-20 24M5 34q6-14 19-21M13 23l1-8M18 18l8 1',
鳥:'M3 30q11-1 15-10L9 5q13 2 17 13l11-8-6 12q-6 9-17 8z',亀:'M8 25a12 12 0 0 1 24 0zM32 23q7-6 7 0t-7 2M12 25v6M28 25v6M8 25l-5 3M15 25l2-7h6l2 7M17 18l-4-3M23 18l4-3',馬:'M10 34q1-10 6-15l-8 3-4-5L16 8l2-6 4 5q12 7 9 27M17 13v.1M23 8q3 4 3 9',鹿:'M13 18l7 15 7-15q-7-5-14 0zM14 17L8 11V3M8 11L2 8M26 17l6-6V3M32 11l6-3M17 21v.1M23 21v.1',猫:'M8 28V5l7 6h10l7-6v23q-12 9-24 0zM15 19v.1M25 19v.1M18 24l2 1.500 2-1.500M3 21h4M33 21h4',犬:'M10 8q10-6 20 0v14q-2 11-10 11T10 22zM10 8q-8 3-6 15l6-3M30 8q8 3 6 15l-6-3M16 17v.1M24 17v.1M18 24h4l-2 2z',うさぎ:dot(20,24,10)+'M15 15Q11 1 16 2t3 12M25 15Q29 1 24 2t-3 12M16 23v.1M24 23v.1M19 27l1 1 1-1',ちょう:'M20 9v22M20 14Q10 0 4 8t16 12M20 14Q30 0 36 8T20 20M20 20Q8 20 9 28t11-2M20 20q12 0 11 8t-11-2M20 9l-4-5M20 9l4-5',
城:'M6 34h28l-3-9H9zM11 25v-6h18v6M7 19h26l-5-6H12zM15 13V8h10v5M12 8h16l-8-6z',鳥居:'M4 7q16 5 32 0M8 16h24M12 10v24M28 10v24M20 10v6',塔:'M20 1v5M9 12l11-6 11 6zM6 21l14-7 14 7zM4 30l16-7 16 7zM13 12v2M27 12v2M12 21v2M28 21v2M12 30v5M28 30v5',ビル:'M6 34V12h11v22M17 34V4h12v30M29 34V18h6v16M9 17h5M9 23h5M20 10h6M20 16h6M20 22h6M2 34h36',時計台:'M12 35V13h16v22zM9 13L20 2l11 11zM20 18v4h3M17 35v-5h6v5'+dot(20,22,5),工場:'M4 34V18l9 6v-6l9 6v-6l6 4V6h6v28zM10 29h4M19 29h4M31 2v.1',電車:'M9 4h22v23H9zM9 17h22M20 4v13M14 22v.1M26 22v.1M13 27l-5 8M27 27l5 8M10 32h20',飛行機:'M20 2q3 0 3 8l14 9v4l-14-4v8l4 4v3l-7-2-7 2v-3l4-4v-8L3 23v-4l14-9q0-8 3-8z',
宿:'M6 16L20 4l14 12v18H6zM16 34V23h8v11M2 19l4-3M38 19l-4-3',お茶:'M8 14h22v8a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9zM30 16h3a4 4 0 0 1 0 8h-4M14 10q-3-3 0-7M22 10q-3-3 0-7',徳利:'M10 34q-5-12 3-18V6h-2V3h10v3h-2v10q8 6 3 18zM27 25h10l-2 9h-6z',湯けむり:'M5 23q0 11 15 11t15-11M12 22q-5-5 0-10t0-10M20 22q-5-5 0-10t0-10M28 22q-5-5 0-10t0-10'};
const MK=Object.keys(MOT);
// 地名の文字 → 絵柄（上から順に最初に合ったもの）
const RULE=[[/空港|新千歳|羽田|伊丹|成田/,'飛行機'],[/富士/,'富士山'],[/橋/,'橋'],[/[鶴鷺鳥雀鴨鷹]/,'鳥'],[/亀/,'亀'],[/[馬駒]/,'馬'],[/鹿/,'鹿'],[/猫/,'猫'],[/[犬狛]/,'犬'],[/[兎卯]/,'うさぎ'],[/蝶/,'ちょう'],[/城/,'城'],[/[宮神]/,'鳥居'],[/[寺院仏塔]/,'塔'],[/桜/,'桜'],[/梅/,'梅'],[/[松杉林森]/,'松'],[/[竹笹]/,'竹'],[/[葉楓紅]/,'木の葉'],[/[花菊蘭藤]/,'花'],[/[雪冬]/,'雪'],[/星/,'星'],[/月/,'月'],[/雲/,'雲'],[/[霞朝日陽]/,'朝日'],[/茶/,'お茶'],[/酒/,'徳利'],[/[湯泉]|熱海|別府/,'湯けむり'],[/[島崎岬]/,'灯台'],[/[魚鮫鯖]/,'魚'],[/[浜港津船舟]/,'船'],[/[海浦波潮]/,'波'],[/[川河江沢瀬]/,'川'],[/[山岳峰丘坂谷岡]/,'山'],[/[田稲米野原]/,'稲穂'],[/宿/,'宿'],[/札幌/,'時計台'],[/[工鉄]/,'工場'],[/[町新大都京]/,'ビル']];
const pol=(f,n=180)=>{let d='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n,v=f(a);d+=(i?'L':'M')+(60+v*Math.sin(a)).toFixed(1)+' '+(60-v*Math.cos(a)).toFixed(1)}return d+'z'};
const gon=(n,R)=>a=>{const q=2*Math.PI/n,t=((a+q/2)%q)-q/2;return R*Math.cos(q/2)/Math.cos(t)};
const FR=[pol(()=>56),pol(a=>54+2.5*Math.cos(20*a)),pol(gon(8,58)),'M6 18h108v29a9 9 0 0 0 0 18v43H6V65a9 9 0 0 0 0-18z','M20 14h80q10 0 10 10v74q0 10-10 10H20q-10 0-10-10V24q0-10 10-10z',pol(a=>49+9*Math.abs(Math.cos(2.5*a))),'M60 4l52 24v82H8V28z',pol(a=>Math.cos(18*a)>0?57:53,360),'M10 12h100v52q0 32-50 50Q10 96 10 64z',pol(a=>57-4*Math.abs(Math.sin(12*a)),240),'M34 7h52l27 27v52l-27 27H34L7 86V34z',pol(a=>52+5*Math.abs(Math.cos(4*a)))];
const INK=['#2c6a4d','#2f5f86','#8a6100','#7a4168','#3f5560','#8a4a32','#4f6a22','#5a4b8c'],GOLD='light-dark(#b07a10,#f0c35a)',LV=[3,5,10,25,50];
const inkOf=(k,n)=>n===1?'light-dark(#c2531f,#ff9f73)':`light-dark(${INK[k]},color-mix(in srgb,${INK[k]} 45%,#fff))`;
function stamp(p,n=p.n,date=p.last){
  const lv=LV.filter(x=>n>=x).length,f=FR[p.frame],fill=lv===5,ink=fill?'var(--field)':'currentColor',nm=p.name.length>9?p.name.slice(0,8)+'…':p.name;
  const sc=(k,w,c,x='')=>`<path d="${f}" transform="translate(60 60) scale(${k}) translate(-60 -60)" stroke="${c}" stroke-width="${w}" ${x}/>`,dash='stroke-dasharray=".1 5.500" stroke-linecap="round"';
  let o=`<path d="${f}" stroke-width="3" ${fill?'fill="currentColor"':''}/>`;
  if(lv===1)o+=sc(.92,1.5,ink);if(lv===2)o+=sc(.93,1.5,ink)+sc(.87,2.6,ink,dash);if(lv>=3)o+=sc(.92,2.8,fill?'#f0c35a':GOLD)+sc(.86,2.4,fill?'#f0c35a':GOLD,dash);if(lv>=4)o+=sc(1.07,3.4,GOLD,dash);
  return `<svg class="stamp" style="--c:${inkOf(p.ink,n)}" viewBox="-3 -3 126 126" role="img" aria-label="${esc(p.name)}のスタンプ" fill="none" stroke="currentColor"><g transform="rotate(${p.rot} 60 60)">${o}<g stroke="${ink}"><path d="${MOT[p.mot]}" transform="translate(41 23) scale(.95)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g><g fill="${ink}" stroke="none" text-anchor="middle"><text x="60" y="80" font-size="${Math.min(17,74/nm.length)}">${esc(nm)}</text><text x="60" y="95" font-size="12">${date.slice(2).replaceAll('-','.')}</text></g></g></svg>`;
}
// 都道府県：よく使われる駅・地名だけ候補を持ち、ほかは詳細画面で選ぶ
const PREFS='北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県'.split(' ');
const KNOWN={北海道:'札幌 新札幌 新千歳 千歳 函館 新函館北斗 旭川 小樽 帯広 釧路',宮城県:'仙台',岩手県:'盛岡',福島県:'郡山 会津若松',茨城県:'水戸 つくば 土浦 取手',栃木県:'宇都宮 小山 那須塩原',群馬県:'高崎 前橋',埼玉県:'大宮 浦和 南浦和 武蔵浦和 北浦和 さいたま新都心 川口 西川口 蕨 川越 所沢 朝霞 北朝霞 朝霞台 志木 和光市 新座 熊谷 春日部 越谷 南越谷 新越谷 草加 戸田 戸田公園 上尾 桶川 新所沢 入間市 狭山市 飯能 東松山 坂戸 ふじみ野 与野',千葉県:'千葉 船橋 西船橋 津田沼 柏 松戸 市川 本八幡 舞浜 新浦安 浦安 海浜幕張 幕張 成田 成田空港 木更津 流山おおたかの森 蘇我 稲毛 我孫子 新松戸 南船橋',
東京都:'東京 新宿 渋谷 池袋 品川 上野 秋葉原 新橋 浜松町 有楽町 銀座 日本橋 神田 御茶ノ水 飯田橋 四ツ谷 市ケ谷 六本木 赤坂 恵比寿 目黒 五反田 大崎 田町 高輪ゲートウェイ 蒲田 大森 大井町 羽田 羽田空港 立川 立川北 立川南 八王子 京王八王子 高尾 高尾山口 町田 吉祥寺 三鷹 武蔵境 武蔵小金井 東小金井 国分寺 西国分寺 国立 日野 豊田 府中本町 分倍河原 調布 多摩センター 京王多摩センター 聖蹟桜ヶ丘 中野 高円寺 阿佐ケ谷 荻窪 西荻窪 三軒茶屋 二子玉川 自由が丘 中目黒 下北沢 明大前 北千住 錦糸町 亀戸 両国 押上 浅草 豊洲 赤羽 王子 田端 日暮里 練馬 光が丘 大泉学園 青梅 拝島 昭島 福生 玉川上水 東村山 田無 高田馬場 代々木 原宿 表参道 新木場 葛西 金町 小岩 北府中 新小平 新秋津 秋津 小平 花小金井 上北台 高幡不動 南大沢',神奈川県:'横浜 新横浜 川崎 武蔵小杉 溝の口 武蔵溝ノ口 登戸 鶴見 桜木町 関内 みなとみらい 戸塚 大船 藤沢 茅ケ崎 平塚 小田原 箱根湯本 鎌倉 逗子 横須賀 横須賀中央 海老名 本厚木 厚木 相模大野 相模原 橋本 大和 新百合ヶ丘 センター北 センター南 日吉 菊名 あざみ野 たまプラーザ 上大岡 東神奈川 新川崎 青葉台',新潟県:'新潟 長岡 越後湯沢',富山県:'富山 新高岡',石川県:'金沢',福井県:'福井 敦賀',山梨県:'甲府 大月',長野県:'長野 松本 軽井沢 上田',岐阜県:'岐阜 岐阜羽島 大垣',静岡県:'静岡 浜松 熱海 三島 沼津 新富士 掛川',愛知県:'名古屋 金山 豊橋 岡崎 刈谷 三河安城 豊田市 中部国際空港',三重県:'津 四日市 桑名',滋賀県:'大津 草津 米原 彦根',京都府:'京都 宇治 四条烏丸',大阪府:'大阪 新大阪 梅田 難波 なんば 天王寺 心斎橋 本町 淀屋橋 京橋 堺東 関西空港 天満橋 弁天町 茨木 高槻',兵庫県:'神戸 三ノ宮 三宮 新神戸 姫路 西宮 尼崎 明石 伊丹 芦屋 宝塚',奈良県:'奈良 近鉄奈良',和歌山県:'和歌山',岡山県:'岡山 倉敷',広島県:'広島 福山 三原 尾道',山口県:'下関 新山口 徳山',香川県:'高松',愛媛県:'松山',徳島県:'徳島',高知県:'高知',福岡県:'博多 福岡 福岡空港 天神 小倉 久留米 門司',佐賀県:'佐賀 鳥栖',長崎県:'長崎 佐世保',熊本県:'熊本',大分県:'大分 別府',宮崎県:'宮崎',鹿児島県:'鹿児島 鹿児島中央',沖縄県:'那覇 那覇空港'};
const PM=new Map(Object.entries(KNOWN).flatMap(([p,l])=>l.split(' ').map(n=>[n,p])).concat(PREFS.map(p=>[p,p]))),PL=[...PM.keys()].filter(k=>k.length>1).sort((a,b)=>b.length-a.length);
const guess=(name,stay)=>PM.get(name)||PM.get(PL.find(k=>stay?name.includes(k):name.startsWith(k)))||'';
const pid=n=>'p'+hash(n).toString(36),spot=e=>e.back?'':e.kind==='宿泊費'?(e.payee||''):(e.to||'').replace(/(.)駅$/,'$1');
// 並びは記録した順。同じ絵柄どうしで枠が重ならないように割り当てる
const places=(list=entries)=>{
  const m=new Map(),used=new Set();
  for(const e of [...list].sort((a,b)=>(a.at||0)-(b.at||0))){const k=spot(e);if(!k)continue;if(!m.has(k))m.set(k,{name:k,stay:e.kind==='宿泊費',list:[]});m.get(k).list.push(e)}
  for(const p of m.values()){
    const h=hash(p.name),o=places_[pid(p.name)]||{},hit=RULE.find(([x])=>x.test(p.name));p.auto=p.stay?'宿':hit?hit[1]:MK[(h>>>7)%MK.length];p.mot=MOT[o.mot]?o.mot:p.auto;
    p.frame=h%12;for(let i=0;i<12;i++){const f=(h+i)%12;if(!used.has(p.auto+f)){p.frame=f;break}}used.add(p.auto+p.frame);
    p.ink=(h>>>5)%8;p.rot=(h>>>9)%13-6;p.list.sort(cmp);p.n=p.list.length;p.first=p.list[0].date;p.last=p.list[p.n-1].date;p.pref=o.pref??guess(p.name,p.stay);p.guessed=o.pref==null&&!!p.pref;
  }
  return m;
};
let places_={},grp='pref',sel='';
// 特別スタンプ（金額は条件にしない）
const maxRun=()=>{let b=0,c=0,q='';for(const k of Object.keys(months).sort()){c=q&&shift(q,1)===k?c+1:1;q=k;b=Math.max(b,c)}return b};
const SP=[['はじめの一歩','明細を1件入力','朝日',1,l=>l.length],['新幹線デビュー','新幹線に1回乗る','電車',1,l=>l.filter(e=>e.kind==='新幹線').length],['空の旅','飛行機に1回乗る','飛行機',1,l=>l.filter(e=>e.kind==='飛行機').length],['旅の宿','宿泊を1回記録','宿',1,l=>l.filter(e=>e.kind==='宿泊費').length],['3か所めぐり','1日に3か所へ行く','ちょう',3,l=>{const d={};for(const e of l)if(spot(e)&&e.kind!=='宿泊費')(d[e.date]??=new Set()).add(spot(e));return Math.max(0,...Object.values(d).map(x=>x.size))}],['その日のうちに','当日入力を10日','時計台',10,l=>{const d={};for(const e of l)d[e.date]=(d[e.date]??true)&&e.on===e.date;return Object.values(d).filter(Boolean).length}],['十の町','10か所を訪れる','ビル',10,l=>places(l).size],['五つの県','5つの都道府県へ行く','富士山',5,l=>new Set([...places(l).values()].map(p=>p.pref).filter(Boolean)).size],['百の道','移動を100回記録','橋',100,l=>l.filter(e=>e.from||e.to).reduce((a,e)=>a+(e.dir==='往復'?2:1),0)],['乗りもの博士','5種類の移動手段を使う','馬',5,l=>new Set(l.filter(e=>!['宿泊費','その他'].includes(e.kind)).map(e=>e.kind)).size],['おかえりなさい','「帰りを追加」を10回','鳥',10,l=>l.filter(e=>e.back).length],['三月つづき','3か月続けてExcelを出力','桜',3,()=>maxRun()]];
const spSvg=(t,m,on)=>{const f=pol(a=>54+5*Math.abs(Math.cos(8*a)),240);return `<svg class="stamp" style="--c:${on?'light-dark(#b0451a,#ffa67d)':'var(--sub)'}" viewBox="-3 -3 126 126" fill="none" stroke="currentColor" role="img" aria-label="${esc(t)}"><path d="${f}" stroke-width="3" ${on?'fill="currentColor"':'stroke-dasharray="4 5"'}/>${on?`<circle cx="60" cy="60" r="48" stroke="#f3cf73" stroke-width="2.500"/>`:''}<path d="${MOT[m]}" transform="translate(39 19) scale(1.05)" stroke="${on?'var(--field)':'currentColor'}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>${on?'<path d="M4 67h112l-7 11 7 11H4l7-11z" fill="var(--field)" stroke-width="2.500"/>':''}<text x="60" y="83" text-anchor="middle" stroke="none" fill="currentColor" font-size="${Math.min(14,88/t.length)}">${esc(t)}</text></svg>`};
const honor=(p,k)=>`<svg class="stamp" style="--c:${GOLD}" viewBox="0 0 120 120" fill="none" stroke="currentColor" role="img" aria-label="${esc(p)}の記念印"><path d="${FR[1]}" stroke-width="4"/><circle cx="60" cy="60" r="46" stroke-width="2"/><g fill="currentColor" stroke="none" text-anchor="middle"><text x="60" y="58" font-size="${Math.min(24,78/p.length)}">${esc(p)}</text><text x="60" y="82" font-size="17">記念 ${k*6}</text></g></svg>`;
function renderStamps(){
  const m=places(),all_=[...m.values()];$('sc').innerHTML=`${all_.length}<small>か所</small>`;$('fxOn').checked=profile.fx!==false;
  if(sel&&!m.has(sel))sel='';$('stBook').hidden=!!sel;$('stDetail').hidden=!sel;
  if(sel){if(document.activeElement?.id!=='dPref')renderDetail(m.get(sel));return}
  all('#stSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===grp));$('noSt').hidden=!!all_.length;
  const next=n=>{const x=LV.find(k=>k>n);return x?`${n}回・あと${x-n}`:`${n}回`},btn=(p,n)=>`<button data-p="${esc(p.name)}">${stamp(p)}${n==null?(p.n===1?'はじめて':next(p.n)):n+'回'}</button>`,G=new Map();
  if(grp==='pref')for(const p of all_){const k=p.pref||'未設定';G.has(k)||G.set(k,[]);G.get(k).push([p])}
  else for(const k of KINDS)for(const p of all_){const n=p.list.filter(e=>e.kind===k).length;if(n){G.has(k)||G.set(k,[]);G.get(k).push([p,n])}}
  const tot=l=>l.reduce((a,[p,n])=>a+(n??p.n),0),list=[...G].sort((a,b)=>(a[0]==='未設定')-(b[0]==='未設定')||tot(b[1])-tot(a[1]));
  $('stGrid').innerHTML=list.map(([k,l])=>{l.sort((a,b)=>(b[1]??b[0].n)-(a[1]??a[0].n)||b[0].last.localeCompare(a[0].last));const w=Math.floor(l.length/6);
    return `<section class="card sc"><div class="hd"><h2>${grp==='kind'?`<span style="color:var(--deep);display:inline-block;vertical-align:-3px;margin-right:8px">${ic(KI[k])}</span>`:''}${esc(k)}</h2><span class="sub">${k==='未設定'?'スタンプを押して県を選べます':grp==='kind'?`${l.length}か所・${tot(l)}回`:`あと${6-l.length%6}か所で記念印`}</span>${grp==='pref'&&w&&k!=='未設定'?honor(k,w):''}</div><div class="st">${l.map(x=>btn(...x)).join('')}</div></section>`}).join('');
  $('spGrid').innerHTML=SP.map(([t,c,mo,g,f])=>{const v=Math.min(g,f(entries)),on=v>=g;return `<div class="${on?'':'no'}">${spSvg(t,mo,on)}${on?'':`<b>${v} / ${g}</b>`}${esc(c)}</div>`}).join('');
}
function renderDetail(p){
  const k=Object.entries(p.list.reduce((a,e)=>(a[e.kind]=(a[e.kind]||0)+1,a),{})).map(([x,n])=>`${x} ${n}回`).join('、'),v=[...new Set(p.list.map(e=>e.visit).filter(Boolean))].slice(-5).join('、'),nx=LV.find(x=>x>p.n);
  $('stDetail').innerHTML=`<button class="btn" id="dBack" style="margin-top:16px">‹ スタンプ帳に戻る</button><div class="card sc dt" style="padding:16px">${stamp(p)}<h2>${esc(p.name)}</h2><p class="sub" style="text-align:center">${p.n}回${nx?`・あと${nx-p.n}回で模様が豪華になります`:'・最高の模様です'}</p>
<dl><dt><label for="dPref">都道府県</label></dt><dd><select id="dPref"><option value="">未設定</option>${PREFS.map(x=>`<option ${x===p.pref?'selected':''}>${x}</option>`).join('')}</select>${p.guessed?'<span class="sub">自動の候補です。違うときは選び直せます</span>':''}</dd><dt>初めての日</dt><dd>${+p.first.slice(0,4)}年${dName(p.first)}</dd><dt>行き方</dt><dd>${esc(k)}</dd>${v?`<dt>訪問先</dt><dd>${esc(v)}</dd>`:''}</dl>
<button class="btn go" id="dGo" style="margin-top:8px">${p.stay?'この宿泊をもう一度入力':'この経路で入力'}</button></div>
<div class="card sc" style="padding:14px 16px"><h2>最近の記録</h2>${p.list.slice(-5).reverse().map(e=>`<button class="mv" data-id="${esc(e.id)}"><span>${+e.date.slice(5,7)}/${+e.date.slice(8)}　${e.from||e.to?`${esc(e.from)} ${e.dir==='往復'?'⇔':'→'} ${esc(e.to)}`:esc(e.payee)}</span><b>¥${yen(sum(e))}</b></button>`).join('')}</div>
<div class="card sc" style="padding:14px 16px"><h2>絵柄を変える</h2><div class="ps"><button data-mot="" aria-pressed="${p.mot===p.auto}"><svg viewBox="-3 -3 46 42" fill="none" stroke="currentColor" stroke-width="2.4"><path d="${MOT[p.auto]}" stroke-linecap="round" stroke-linejoin="round"/></svg>おまかせ</button>${MK.filter(x=>x!==p.auto).map(x=>`<button data-mot="${x}" aria-pressed="${x===p.mot}"><svg viewBox="-3 -3 46 42" fill="none" stroke="currentColor" stroke-width="2.4"><path d="${MOT[x]}" stroke-linecap="round" stroke-linejoin="round"/></svg>${x}</button>`).join('')}</div></div>`;
}
const savePlace=async o=>{if(!ready){toast('読み込みが終わってからお試しください');return}const id=pid(sel),old=places_[id]||{},{id:_,...b}=old;write(`lists/places/${id}`,{...b,name:sel,...o});toast('変更しました');render()};
$('stDetail').onchange=e=>{if(e.target.id==='dPref'){const v=e.target.value;e.target.blur();savePlace({pref:v})}};
$('stDetail').onclick=e=>{
  if(e.target.closest('#dBack')){sel='';render();scrollTo(0,0);return}
  const p=places().get(sel);if(!p)return;if(e.target.closest('#dGo')){openForm(again(p.list[p.n-1]));return}
  const m=e.target.closest('[data-mot]'),x=e.target.closest('[data-id]');if(m)savePlace({mot:m.dataset.mot});else if(x){const y=entries.find(q=>q.id===x.dataset.id);if(y)openForm(y,y.id)}
};
$('stGrid').onclick=e=>{const b=e.target.closest('[data-p]');if(b){sel=b.dataset.p;render();scrollTo(0,0)}};
$('stSeg').onclick=e=>{const b=e.target.closest('[data-g]');if(b){grp=b.dataset.g;render()}};
const cmp=(a,b)=>a.date.localeCompare(b.date)||(a.at||0)-(b.at||0);
const month=(m=ym)=>entries.filter(e=>e.date.startsWith(m)).sort(cmp);
const sig=l=>String(hash(JSON.stringify(l.map(e=>[e.date,e.kind,e.receipt,e.payee,e.from,e.to,e.amount,e.dir,e.visit,e.memo])))+'-'+l.length);
const promptDays=()=>{const m={};for(const e of entries)if(e.date<=day())m[e.date]=(m[e.date]??true)&&e.on===e.date;return m};
const streak=()=>{const m=promptDays();let n=0;for(const d of Object.keys(m).sort().reverse()){if(!m[d])break;n++}return n};

/* ---------- 画面 ---------- */
function show(v){
  view=v;for(const [k,i] of Object.entries({list:'vList',new:'vNew',stamps:'vStamps',submit:'vSubmit'}))$(i).hidden=k!==v;
  $('nav').hidden=v==='new';all('#nav [data-v]').forEach(b=>b.dataset.v===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  if(location.hash.slice(1)!==v)location.hash=v;scrollTo(0,0);render();
}
function render(){
  all('.mname').forEach(e=>e.textContent=mName(ym)+(view==='list'?'':'分'));const l=month(),tot=l.reduce((a,e)=>a+sum(e),0);
  $('total').textContent='¥'+yen(tot);$('total').classList.toggle('long',tot>=100000);$('sumT').textContent=(ym===day().slice(0,7)?'今月':+ym.slice(5)+'月')+'の精算額';$('total2').innerHTML=`${yen(tot)}<small>円</small>`;
  if(view==='list'){
    const s=streak();$('cnt').textContent=`${l.length}件の記録`;$('stk').hidden=s<2;$('stk').textContent=`当日入力が${s}日続いています`;
    const p=shift(day().slice(0,7),-1),pl=month(p);$('prev').hidden=!(pl.length&&!months[p]&&ym!==p);$('prevT').textContent=`${mName(p)}分（${pl.length}件）がまだ出力されていません`;
    let d='';const pd=promptDays(),h=($('sort').value==='old'?l:[...l].reverse()).map(e=>{const f=e.date!==d;d=e.date;return (f?`<p class="day">${dName(d)}${pd[d]?'<span>当日入力</span>':''}</p>`:'')+row(e)}).join('');
    $('rows').innerHTML=h?h:ready?`<h2>${mName(ym)}の明細はまだありません</h2><p class="sub" style="margin-bottom:12px">下の「＋ 入力」から始めてください。</p>`:'';fit();
  }
  if(view==='stamps')renderStamps();
  if(view==='submit')renderSubmit(l,tot);
}
let quick=[];
function renderQuick(){
    const fk=new Set(routes.map(rkey)),seen=new Set(),rec=[...entries].sort((a,b)=>(b.at||0)-(a.at||0)).filter(e=>(e.from||e.to)&&!fk.has(rkey(e))&&!seen.has(rkey(e))&&seen.add(rkey(e))).slice(0,6);
    quick=[...routes,...rec];const last=[...entries].sort((a,b)=>(b.at||0)-(a.at||0))[0];
    $('quick').innerHTML=(last?`<button class="btn" data-q="last">前回と同じ<small>${esc(last.to||last.payee||last.kind)}</small></button>`:'')+quick.map((r,i)=>`<button class="btn" data-q="${i}">${esc(r.from)} ${arrow(r.dir)} ${esc(r.to)}<small>${esc(r.kind)} ${yen(r.amount)}円</small></button>`).join('');
    $('qk').hidden=!!editing||!last;
}
function renderSubmit(l,tot){
  for(const k of ['dept','name'])if(document.activeElement!==$(k))$(k).value=profile[k]||'';
  const done=months[ym],same=done&&done.sig===sig(l);
  $('subState').textContent=`${l.length}件　`+(!done?'未出力':same?'出力済み':'出力後に変更があります。もう一度出力してください');
  const c=[];if(!profile.dept||!profile.name)c.push(['所属と氏名を入力してください','']);
  for(const e of l){const t=`${+e.date.slice(5,7)}/${+e.date.slice(8)} ${e.to||e.payee||e.kind}`;if(NEED.includes(e.kind)&&e.receipt!=='あり')c.push([`${t}：領収書が「なし」です（${e.kind}は必須）`,e.id]);if(!e.visit)c.push([`${t}：訪問先が空欄です`,e.id])}
  if(ym===day().slice(0,7)&&day(1).slice(0,7)===ym)c.push([`${mName(ym)}はまだ終わっていません`,'']);
  $('checks').innerHTML=c.length?c.map(([t,id])=>`<li>${id?`<button data-id="${esc(id)}"><span>${esc(t)}</span><b>直す</b></button>`:`<p style="padding:10px 0">${esc(t)}</p>`}</li>`).join(''):`<li><p style="padding:10px 0">${l.length?'入力漏れはありません。':'この月の明細はまだありません。'}</p></li>`;
  const n=Math.ceil(l.length/MAX);
  $('fileNote').textContent=!l.length?'明細を入力すると出力できます。':n>1?`様式は1枚${MAX}件までのため、${n}つのファイルに分けます。`:'読み込んだ様式にそのまま転記します。';if(!tpl)$('fileNote').textContent='先に上の「様式を読み込む」で、空の精算書（.xlsx）を選んでください。';
  $('tplNote').textContent=tpl?`読み込み済み：${tplName}`:'会社の精算書の空の様式を、最初に1回だけ選んでください。この端末の中に保存され、外には送られません。';$('tplBtn').textContent=tpl?'別の様式に変える':'様式を読み込む';
  const bd=profile.backupAt?.slice(0,10);$('bkNote').textContent=`データはこの端末の中だけにあります。故障や閲覧データの削除に備えて、ときどき控えを書き出してください。最後の控え：${bd?bd.replaceAll('-','/'):'まだありません'}`;
  $('files').innerHTML=Array.from({length:n},(_,i)=>`<button class="btn go" style="margin-top:10px" data-file="${i}" ${tpl?'':'disabled'}>${n>1?`${i+1}枚目を保存`:'Excelを保存'}</button>`).join('')+(n&&canShare()?Array.from({length:n},(_,i)=>`<button class="btn" style="margin-top:10px" data-share="${i}" ${tpl?'':'disabled'}>${n>1?`${i+1}枚目を`:''}共有する</button>`).join(' '):'');
  const T=mName(ym);$('mSub').textContent=`【出張旅費精算】${T}分${profile.name?'　'+profile.name:''}`;
  $('mBody').textContent=`お疲れ様です。${profile.name?profile.name+'です。':''}\n\n${T}分の出張旅費精算書をお送りします。\n合計：${yen(tot)}円（${l.length}件）\n\n添付のとおりですので、ご確認をお願いいたします。`;$('mailto').href=`mailto:?subject=${encodeURIComponent($('mSub').textContent)}&body=${encodeURIComponent($('mBody').textContent)}`;
  $('trip').innerHTML=done&&l.length?trip(l):'';
}
function trip(l){
  const mv=l.filter(e=>e.from||e.to),p=[...places(l).values()].filter(x=>!x.stay).map(x=>x.name),r={};for(const e of mv)if(e.from&&e.to){const k=[e.from,e.to].sort().join(' ― ');r[k]=(r[k]||0)+(e.dir==='往復'?2:1)}
  const top=Object.entries(r).sort((a,b)=>b[1]-a[1])[0],pd=promptDays(),ds=[...new Set(l.map(e=>e.date))];
  return `<div class="trip"><h2>${+ym.slice(5)}月の旅</h2><div class="nums"><div><b>${p.length}</b><span>訪れた場所</span></div><div><b>${mv.reduce((a,e)=>a+(e.dir==='往復'?2:1),0)}</b><span>移動した回数</span></div><div><b>${ds.filter(d=>pd[d]).length}</b><span>当日入力の日</span></div></div><div class="rail">${p.slice(0,14).map(x=>`<span>${esc(x)}</span>`).join('')}</div>${top?`<p>いちばん通った区間は <b>${esc(top[0])}</b>（${top[1]}回）</p>`:''}</div>`;
}

/* ---------- 入力フォーム ---------- */
const radios=(name,vals)=>vals.map((v,i)=>`<label><input type="radio" name="${name}" id="${name}${i}" value="${v}"><span>${v||(name==='dir'?'指定なし':'なし')}</span></label>`).join('');
$('kinds').innerHTML=radios('kind',KINDS);all('#kinds label').forEach((x,i)=>x.lastElementChild.insertAdjacentHTML('afterbegin',ic(KI[KINDS[i]])));$('dirs').innerHTML=radios('dir',['片道','往復','']);$('recs').innerHTML=radios('receipt',['あり','なし']);
const pick=n=>document.querySelector(`input[name=${n}]:checked`)?.value??'',setPick=(n,v)=>all(`input[name=${n}]`).forEach(r=>r.checked=r.value===v);
const num=s=>+String(s).replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/[,，円¥￥\s]/g,'');
const TXT=['from','to','payee','visit','memo'];
const read=()=>{const e={date:$('date').value,kind:pick('kind'),receipt:pick('receipt'),dir:pick('dir'),amount:num($('amount').value)||0};for(const k of TXT)e[k]=$(k).value.trim();if(e.kind==='宿泊費')e.from=e.to=e.dir='';return e};
function openForm(e={},id=null){
  $('toast').hidden=true;  editing=id;back=!!e.back;const kind=e.kind||'電車・バス';
  $('date').value=e.date||day();setPick('kind',kind);setPick('dir',e.dir??(kind==='その他'||kind==='宿泊費'?'':'片道'));setPick('receipt',e.receipt||(NEED.includes(kind)?'あり':'なし'));
  for(const k of TXT)$(k).value=e[k]||'';$('amount').value=e.amount?String(e.amount):'';$('fav').checked=e.fav??routes.some(r=>rkey(r)===rkey({...e,kind}));
  for(const k of ['eDate','eLeg','eAmount'])$(k).textContent='';
  $('ftitle').textContent=id?'明細を修正':back?'帰りを入力':'1件入力';$('edit').hidden=!id;$('ret').hidden=!(id&&e.from&&e.to&&e.dir==='片道');show('new');renderQuick();sync();
}
function sync(){
  const e=read();$('leg').hidden=e.kind==='宿泊費';$('dir2').parentNode.hidden=TRANSIT.includes(e.kind);if(TRANSIT.includes(e.kind)&&!e.dir){setPick('dir','片道');e.dir='片道'}
  $('lAmount').textContent=e.dir==='往復'?'片道の金額':'金額';$('calc').textContent=e.dir==='往復'&&e.amount?`往復で ${yen(sum(e))}円`:'';
  const P={'電車・バス':['鉄道・バス会社','例：JR'],新幹線:['路線名','例：東海道新幹線'],飛行機:['航空会社','例：ANA'],宿泊費:['ホテル名','例：○○ホテル'],タクシー:['タクシー会社','例：○○タクシー']}[e.kind]||['支払先',''];$('lPayee').textContent=P[0]+'（支払先）';$('payee').placeholder=P[1];
  const need=TRANSIT.includes(e.kind);$('lFrom').textContent=need?'出発':'出発（任意）';$('lTo').textContent=need?'到着':'到着（任意）';all('#days button').forEach(b=>b.setAttribute('aria-pressed',day(+b.dataset.d)===e.date));
  if(e.date)$('eDate').textContent='';if(e.from&&e.to||!need)$('eLeg').textContent='';if(e.amount>0)$('eAmount').textContent='';
  const both=e.from&&e.to;$('fare').hidden=!need;$('fare').href='https://transit.yahoo.co.jp/'+(both?'search/result?'+new URLSearchParams({from:e.from,to:e.to}):'');$('fareT').textContent=both?`${e.from} → ${e.to} の料金を調べる`:'料金を調べる';
  const miss=[!e.date&&'日付',need&&!e.from&&'出発',need&&!e.to&&'到着',!(e.amount>0)&&'金額'].filter(Boolean);$('favL').hidden=!(e.from&&e.to);
  $('eRec').textContent=NEED.includes(e.kind)&&e.receipt!=='あり'?`${e.kind}は領収書が必須です。このままでも保存はできます。`:'';
  $('live').innerHTML=miss.length?`<span style="white-space:normal">あと ${miss.join('・')} を入力</span>`:`<span>${e.from||e.to?`${esc(e.from||'出発')} ${arrow(e.dir)} ${esc(e.to||'到着')}`:esc(e.payee||e.kind)}</span><b>${yen(sum(e))}円</b>${e.dir==='往復'?' 往復':''}`;
  const f=document.activeElement?.id,sug=(id,vals)=>{const v=$(id).value.trim();return [...new Set(vals)].filter(x=>x&&x!==v&&x.includes(v)).slice(0,5)};
  const nw=[...entries].sort((a,b)=>(b.at||0)-(a.at||0)),put=(box,id,vals)=>$(box).innerHTML=vals.map(v=>`<button type="button" data-for="${id}" data-val="${esc(v)}">${esc(v)}</button>`).join('');
  put('sPlace',f,f==='from'||f==='to'?sug(f,nw.flatMap(x=>[x.from,x.to])):[]);
  put('sPayee','payee',f==='payee'?sug('payee',[...nw.filter(x=>x.kind===e.kind),...nw].map(x=>x.payee)):[]);
  put('sVisit','visit',f==='visit'?sug('visit',nw.map(x=>x.visit)):[]);put('sMemo','memo',f==='memo'?sug('memo',nw.map(x=>x.memo)):[]);
  const old=e.from&&e.to?nw.find(x=>x.kind===e.kind&&x.amount!==e.amount&&(x.from===e.from&&x.to===e.to||x.from===e.to&&x.to===e.from)):null;
  $('sAmount').innerHTML=old?`<button type="button" data-for="amount" data-val="${old.amount}">前回は${yen(old.amount)}円</button>`:'';
  keep();
}
const state=()=>view==='new'&&draftOn?{...read(),amount:num($('amount').value)||0,fav:$('fav').checked,back,id:editing}:null;
function keep(){const s=state();try{s?localStorage.setItem('kippu-draft',JSON.stringify(s)):localStorage.removeItem('kippu-draft')}catch{}}
const clearDraft=()=>{draftOn=false;try{localStorage.removeItem('kippu-draft')}catch{}};

$('form').addEventListener('input',e=>{draftOn=true;if(e.target.name==='kind'){const k=e.target.value;setPick('receipt',NEED.includes(k)?'あり':'なし');setPick('dir',k==='その他'||k==='宿泊費'?'':pick('dir')||'片道')}sync()});
$('form').addEventListener('focusin',sync);
for(const ev of ['pointerdown','mousedown'])$('form').addEventListener(ev,e=>{if(e.target.closest('[data-for]'))e.preventDefault()});
$('form').addEventListener('click',e=>{const b=e.target.closest('[data-for],[data-d]');if(!b)return;draftOn=true;if(b.dataset.d)$('date').value=day(+b.dataset.d);else $(b.dataset.for).value=b.dataset.val;sync()});
try{$('sort').value=localStorage.getItem('kippu-sort')||'new'}catch{}
$('sort').onchange=()=>{try{localStorage.setItem('kippu-sort',$('sort').value)}catch{}render()};
$('fare').addEventListener('click',()=>{draftOn=true;keep()});
$('swap').onclick=()=>{const a=$('from').value;$('from').value=$('to').value;$('to').value=a;draftOn=true;sync()};
$('back').onclick=()=>{clearDraft();show('list')};
const again=e=>{const {id,at,on,date,...r}=e;return r},ret=e=>({...again(e),date:e.date,from:e.to,to:e.from,back:!e.back});
$('dup').onclick=()=>openForm(again(entries.find(e=>e.id===editing)||read()));
$('ret').onclick=()=>openForm(ret(entries.find(e=>e.id===editing)||read()));

// 送信待ちの変更。画面には先に反映し、届くまで自動で送り直す
let pend={},tries=0,flushing=false,rawE=[],rawR=[],rawS=[],rawM=[],rawP={};try{pend=JSON.parse(localStorage.getItem('kippu-pend'))||{}}catch{}
const keepPend=()=>{try{localStorage.setItem('kippu-pend',JSON.stringify(pend))}catch{}};
const ov=(list,c)=>{const m=new Map(list.map(x=>[x.id,x]));for(const [p,x] of Object.entries(pend)){const q=p.split('/');if(q[0]==='lists'&&q[1]===c)x.v?m.set(q[2],{...x.v,id:q[2]}):m.delete(q[2])}return [...m.values()]};
function derive(){entries=ov(rawE,'entries');routes=ov(rawR,'routes');places_=Object.fromEntries(ov(rawS,'places').map(x=>[x.id,x]));months=Object.fromEntries(ov(rawM,'months').map(x=>[x.id,x]));profile={...rawP,...(pend.profile?.v||{})}}
const pendNote=()=>{const n=Object.keys(pend).length;if(n&&tries)status(`未送信の変更が${n}件あります。通信が戻ると自動で送ります。`);else if(ready)status('')};
async function flush(){
  if(flushing||!db)return;flushing=true;
  for(const [p,x] of Object.entries(pend)){
    try{const ref=db.doc(`${base}/${p}`);await slow(x.v?ref.set(x.v):ref.delete());if(pend[p]===x){delete pend[p];keepPend()}tries=0}
    catch(e){flushing=false;tries++;pendNote();if(e?.code==='quota_exceeded')toast('保存容量がいっぱいです');setTimeout(flush,Math.min(60000,3000*2**tries));return}
  }
  flushing=false;pendNote();
}
const write=(p,v)=>{pend[p]={v:v&&JSON.parse(JSON.stringify(v))};keepPend();derive();flush()};
addEventListener('online',()=>{tries=0;flush()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)flush()});

const slow=p=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r({code:'timeout'}),20000))]);
const fail=e=>toast(e?.code==='timeout'?'送信に時間がかかっています。この端末には保存済みです':e?.code==='quota_exceeded'?'保存容量がいっぱいです':'保存できませんでした。もう一度お試しください');
$('del').onclick=async()=>{const e=entries.find(x=>x.id===editing);if(!e||busy)return;write(`lists/entries/${e.id}`,null);clearDraft();show('list');const {id,...body}=e;toast('削除しました','元に戻す',()=>{write(`lists/entries/${id}`,body);render()})};
$('form').onsubmit=async ev=>{
  ev.preventDefault();if(busy)return;const e=read(),raw=num($('amount').value);
  $('eDate').textContent=e.date?'':'日付を選んでください';$('eAmount').textContent=Number.isInteger(raw)&&raw>0?'':'金額を1円以上の数字で入力してください';$('eLeg').textContent=TRANSIT.includes(e.kind)&&!(e.from&&e.to)?'出発と到着を入力してください':'';
  const bad=[['eDate','date'],['eLeg',e.from?'to':'from'],['eAmount','amount']].find(([k])=>$(k).textContent);if(bad){$(bad[1]).focus();$(bad[1]).scrollIntoView({block:'center'});return}
  if(!db){toast('読み込み中です。少し待ってからもう一度押してください');return}
  const old=editing&&entries.find(x=>x.id===editing),id=editing||Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const got0=new Set(SP.filter(x=>x[4](entries)>=x[3]).map(x=>x[0]));
  Object.assign(e,{back,at:old?.at||Date.now(),on:old?.on||day()});
  const fav=$('fav').checked&&e.from&&e.to,rid='r'+hash(rkey(e)).toString(36),hadFav=routes.some(r=>r.id===rid);
  {
    write(`lists/entries/${id}`,e);
    if(fav||hadFav){const {date,at,on,...r}=e;write(`lists/routes/${rid}`,fav?r:null)}
    const was=editing;clearDraft();ym=e.date.slice(0,7);
    const now=entries,pl=!was&&places(now).get(spot(e)),up=pl&&(pl.n===1||LV.includes(pl.n))?pl:null,sp=SP.find(x=>!got0.has(x[0])&&x[4](now)>=x[3]);
    show('list');if(!was)celebrate(e,up);
    toast(sp?`特別スタンプ「${sp[0]}」を獲得しました`:was?'修正しました':up?(up.n===1?`${up.name}のスタンプを押しました`:`${up.name}のスタンプが豪華になりました`):'保存しました',!was&&!back&&e.from&&e.to&&e.dir==='片道'?'帰りを追加':'',()=>openForm(ret(e)));
  }
};
function celebrate(e,up){
  if(profile.fx===false||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const f=$('fx');f.innerHTML=`<div>${ticket(e,'big')}<svg class="p" viewBox="0 0 70 90" fill="#f5eedd" stroke="#33291f" stroke-width="2.5" stroke-linejoin="round"><path d="M20 4h12v40H20zM40 4h12v40H40z"/><path d="M12 40h48v18H12z" fill="#a9c7b2"/><path d="M28 58h16v24H28z"/></svg>${up?`<div class="s">${stamp(up,up.n,e.date).replace(/style="--c:[^"]*"/,"")}</div>`:''}</div>`;
  f.hidden=false;new Promise(r=>{const c=setTimeout(()=>f.querySelector('.t').classList.add('cut'),290),end=()=>{clearTimeout(c);clearTimeout(t);f.hidden=true;f.innerHTML='';f.onclick=null;r()},t=setTimeout(end,up?800:450);f.onclick=end});
}
let tt;function toast(m,act,fn){const t=$('toast');clearTimeout(tt);t.innerHTML=`<span>${esc(m)}</span>${act?`<button>${esc(act)}</button>`:''}`;t.hidden=false;if(act)t.querySelector('button').onclick=()=>{t.hidden=true;fn()};tt=setTimeout(()=>t.hidden=true,act?7000:3500)}

/* ---------- 操作 ---------- */
all('[data-m]').forEach(b=>b.onclick=()=>{ym=shift(ym,+b.dataset.m);saved.clear();render()});
all('#nav [data-v]').forEach(b=>b.onclick=()=>{sel='';show(b.dataset.v)});$('nNew').onclick=()=>openForm();
$('prevB').onclick=()=>{ym=shift(day().slice(0,7),-1);show('submit')};
$('quick').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const q=b.dataset.q;openForm(again(q==='last'?[...entries].sort((a,b)=>(b.at||0)-(a.at||0))[0]:quick[+q]))};
for(const i of ['rows','checks'])$(i).onclick=e=>{const b=e.target.closest('[data-id]'),x=b&&entries.find(y=>y.id===b.dataset.id);if(x)openForm(x,x.id)};
const saveProfile=o=>{Object.assign(profile,o);if(db)write('profile',{...profile})};
for(const k of ['dept','name'])$(k).onchange=()=>{if(!ready){toast('読み込みが終わってから入力してください');return}saveProfile({[k]:$(k).value.trim()});render()};
$('fxOn').onchange=()=>{if(ready)saveProfile({fx:$('fxOn').checked})};
const XM='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const canShare=()=>{try{return !!navigator.canShare?.({files:[new File(['x'],'a.xlsx',{type:XM})]})}catch{return false}};
const saveFile=(name,data)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:data.type||'application/json'}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)};
$('files').onclick=async e=>{
  const b=e.target.closest('[data-file],[data-share]');if(!b||busy||!tpl)return;const share=b.dataset.share!=null,i=+(share?b.dataset.share:b.dataset.file),l=month(),n=Math.ceil(l.length/MAX),m=ym,s=sig(l);busy=true;
  try{
    const data=buildXlsx(tpl,{dept:$('dept').value.trim(),name:$('name').value.trim(),rows:l.slice(i*MAX,(i+1)*MAX)});
    const who=$('name').value.replace(/[\s\\/:*?"<>|]/g,''),name=`出張旅費精算書_${who?who+'_':''}${mName(m)}${n>1?'_'+(i+1):''}.xlsx`;
    if(share)await navigator.share({files:[new File([data],name,{type:XM})],title:$('mSub').textContent,text:$('mBody').textContent});else saveFile(name,data);
    saved.add(s+i);const old=!profile.backupAt||profile.backupAt.slice(0,7)<day().slice(0,7);toast(share?'共有しました':'Excelを保存しました',old?'控えも書き出す':'',()=>$('bkOut').click());
    if(l.every((_,k)=>saved.has(s+Math.floor(k/MAX))))write(`lists/months/${m}`,{sig:s,at:Date.now()});
  }catch(x){toast(x?.name==='AbortError'?'共有を中止しました':`Excelを保存できませんでした（${x?.name||''} ${x?.message||''}）`)}
  busy=false;
};
$('tplIn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||!db)return;try{const t=await readTemplate(f);await Store.setFile('template',{name:f.name,files:t});tpl=t;tplName=f.name;toast('様式を読み込みました')}catch(x){toast(x?.user?x.message:'様式を読み込めませんでした')}render()};
const backup=()=>JSON.stringify({app:'kippu',version:1,at:new Date().toISOString(),profile,entries,routes,months:Object.values(months),places:Object.values(places_)});
$('bkOut').onclick=()=>{if(!ready)return;saveFile(`きっぷ帳の控え_${day()}.json`,backup());saveProfile({backupAt:day()});render();toast(`控えを書き出しました（明細${entries.length}件）`)};
// 控えの読み込み：中身を確かめ、件数を見せてから取り込む
const okId=x=>typeof x==='string'&&/^[\w-]{1,80}$/.test(x),str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const okEntry=e=>e&&okId(e.id)&&/^\d{4}-\d\d-\d\d$/.test(e.date)&&KINDS.includes(e.kind)&&Number.isInteger(e.amount)&&e.amount>0;
const cleanE=e=>({date:e.date,kind:e.kind,receipt:e.receipt==='あり'?'あり':'なし',dir:['片道','往復'].includes(e.dir)?e.dir:'',amount:e.amount,from:str(e.from,30),to:str(e.to,30),payee:str(e.payee,40),visit:str(e.visit,40),memo:str(e.memo,60),back:!!e.back,at:+e.at||0,on:str(e.on,10)});
$('bkIn').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f||!ready)return;$('bkAsk').innerHTML='';let d;try{d=JSON.parse(await f.text());if(d.app!=='kippu'||!Array.isArray(d.entries))throw 0}catch{toast('きっぷ帳の控えではないようです');return}
  const es=d.entries.filter(okEntry),skip=d.entries.length-es.length,L=(k,g)=>(Array.isArray(d[k])?d[k]:[]).filter(x=>x&&okId(x.id)).map(x=>[`${base}/lists/${k}/${x.id}`,g(x)]),dup=es.filter(x=>entries.some(y=>y.id===x.id)).length;
  const put=[...es.map(x=>[`${base}/lists/entries/${x.id}`,cleanE(x)]),...L('routes',x=>{const {at,on,date,...q}=cleanE(x);return q}).filter(x=>KINDS.includes(x[1].kind)),...L('months',x=>({sig:str(x.sig,60),at:+x.at||0})),...L('places',x=>({name:str(x.name,40),...(typeof x.pref==='string'?{pref:str(x.pref,5)}:{}),...(typeof x.mot==='string'?{mot:str(x.mot,8)}:{})}))];
  const q=d.profile||{},np={...profile};for(const k of ['dept','name'])if(!np[k]&&q[k])np[k]=str(q[k],40);if(np.fx==null&&typeof q.fx==='boolean')np.fx=q.fx;
  $('bkAsk').innerHTML=`<div class="card" style="padding:16px;margin-top:12px"><p><b>明細${es.length}件</b>の控えです。${dup?`このうち${dup}件は同じ明細があるので、控えの内容で上書きします。`:'今の明細に追加します。'}${skip?`読めない${skip}件は除きます。`:''}</p><div class="row" style="margin-top:12px"><button class="btn" id="bkGo">読み込む</button><button class="btn" id="bkNo">やめる</button></div></div>`;
  $('bkAsk').scrollIntoView({block:'center'});$('bkNo').onclick=()=>$('bkAsk').innerHTML='';$('bkGo').onclick=async()=>{try{await Store.putAll([...put,[`${base}/profile`,np]]);$('bkAsk').innerHTML='';toast(`明細${es.length}件を読み込みました`)}catch(x){fail(x)}};
};
all('[data-copy]').forEach(b=>b.onclick=()=>navigator.clipboard.writeText($(b.dataset.copy).textContent).then(()=>toast('コピーしました'),()=>toast('コピーできませんでした。文字を長押しして選んでください')));
addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(v===view||busy)return;if(v==='new')openForm();else if(['list','stamps','submit'].includes(v))show(v)});

/* ---------- 起動 ---------- */
const status=t=>{$('status').hidden=!t;$('stxt').textContent=t||''};
async function connect(){
  try{await Store.open();db=Store;const t=await Store.getFile('template');if(t){tpl=t.files;tplName=t.name}}catch{status('この端末に保存できません。プライベートブラウズを終了して開き直してください。');return}
  const got=new Set(),rows=s=>s.docs.map(x=>({...x.data(),id:x.id}));
  let rq=0;const on=(k,ref,fn)=>ref.onSnapshot(s=>{fn(s);got.add(k);if(got.size<5)return;if(!ready){ready=true;db=Store;status('');flush()}if(rq)return;rq=requestAnimationFrame(()=>{rq=0;derive();if(view==='new'){renderQuick();if(!document.activeElement?.matches('input'))sync()}else render()})});
  const L=k=>Store.collection(`${base}/lists/${k}`);
  on('e',L('entries'),s=>rawE=rows(s));on('r',L('routes'),s=>rawR=rows(s));on('s',L('places'),s=>rawS=rows(s));on('m',L('months'),s=>rawM=rows(s));on('p',Store.doc(`${base}/profile`),s=>rawP={...s.data()});
}
let d;try{d=JSON.parse(localStorage.getItem('kippu-draft'))}catch{}
const v0=location.hash.slice(1);
if(d){openForm(d,d.id||null);draftOn=true;toast('入力の続きです')}else show(['stamps','submit'].includes(v0)?v0:'list');
connect();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
