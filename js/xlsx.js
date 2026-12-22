// 読み込んだExcel様式へ値だけを書き込み、xlsxとして組み立てる
{
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(const x of b)c=CRC[(c^x)&255]^(c>>>8);return ~c>>>0};
function zip(files){
  const enc=new TextEncoder(),out=[],dir=[];let pos=0;
  for(const [name,data] of files){
    const n=enc.encode(name),head=(sig,extra)=>{const v=new DataView(new ArrayBuffer(extra?46:30));let o=0;const w=(x,s)=>{s===4?v.setUint32(o,x,true):v.setUint16(o,x,true);o+=s};
      w(sig,4);if(extra)w(20,2);w(20,2);w(0,2);w(0,2);w(0,2);w(0x21,2);w(crc(data),4);w(data.length,4);w(data.length,4);w(n.length,2);w(0,2);if(extra){w(0,2);w(0,2);w(0,2);w(0,4);w(pos,4)}return new Uint8Array(v.buffer)};
    dir.push(head(0x02014b50,true),n);const h=head(0x04034b50,false);out.push(h,n,data);pos+=h.length+n.length+data.length;
  }
  const size=dir.reduce((a,b)=>a+b.length,0),e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,size,true);e.setUint32(16,pos,true);
  return new Blob([...out,...dir,new Uint8Array(e.buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
const x=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// 様式のどのような保存のされ方にも合わせて、値だけを書き込む
const firstSheet=tpl=>{const g=n=>tpl.find(f=>f.name===n)?.text||'';const id=(g('xl/workbook.xml').match(/<sheet\b[^>]*\br:id="([^"]+)"/)||[])[1];
  const t=id&&(g('xl/_rels/workbook.xml.rels').match(new RegExp(`<Relationship\\b[^>]*Id="${id}"[^>]*>`))||[''])[0].match(/Target="([^"]+)"/);
  const n=t?(t[1].startsWith('/')?t[1].slice(1):'xl/'+t[1].replace(/^\.\//,'')):'xl/worksheets/sheet1.xml';return tpl.some(f=>f.name===n)?n:'xl/worksheets/sheet1.xml'};
window.firstSheet=firstSheet;
window.buildXlsx=(tpl,{dept,name,rows})=>{
  const SN=firstSheet(tpl);let sh=tpl.find(f=>f.name===SN).text;
  let sty=tpl.find(f=>f.name==='xl/styles.xml')?.text||'';const dcache={};
  const dateFmt=()=>{const m=[...sty.matchAll(/<numFmt\b[^>]*numFmtId="(\d+)"[^>]*formatCode="([^"]*)"/g)].find(x=>/月/.test(x[2])&&/日/.test(x[2])&&/d/.test(x[2]));if(m)return m[1];
    const id=Math.max(199,...[...sty.matchAll(/numFmtId="(\d+)"/g)].map(x=>+x[1]))+1,nf=`<numFmt numFmtId="${id}" formatCode="m&quot;月&quot;d&quot;日&quot;"/>`;
    sty=/<numFmts\b/.test(sty)?sty.replace(/<numFmts\b[^>]*>/,t=>t.replace(/count="\d+"/,c=>`count="${+c.match(/\d+/)[0]+1}"`)+nf):sty.replace(/(<styleSheet\b[^>]*>)/,`$1<numFmts count="1">${nf}</numFmts>`);return String(id)};
  const dateStyle=si=>{if(!sty)return si;if(dcache[si]!=null)return dcache[si];const b=sty.match(/<cellXfs\b[^>]*>([\s\S]*?)<\/cellXfs>/);if(!b)return si;
    const xs=b[1].match(/<xf\b[^>]*?(?:\/>|>[\s\S]*?<\/xf>)/g)||[],base=xs[+si]||'<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>',id=dateFmt();
    const nx=base.replace(/^<xf\b[^>]*>/,t=>t.replace(/\snumFmtId="\d+"/,'').replace(/\sapplyNumberFormat="\d+"/,'').replace(/^<xf/,`<xf numFmtId="${id}" applyNumberFormat="1"`));
    sty=sty.replace(/<cellXfs\b[^>]*>[\s\S]*?<\/cellXfs>/,blk=>blk.replace(/<\/cellXfs>$/,nx+'</cellXfs>').replace(/^<cellXfs\b[^>]*>/,t=>t.replace(/count="\d+"/,`count="${xs.length+1}"`)));return dcache[si]=String(xs.length)};
  const setDateStyle=ref=>{const m=sh.match(cellRe(ref));if(!m)return;const si=(m[0].match(/^<c\b[^>]*\ss="(\d+)"/)||[])[1]||'0',ns=dateStyle(si);sh=sh.replace(m[0],()=>m[0].replace(/^<c\b[^>]*>/,t=>/\ss="\d+"/.test(t)?t.replace(/\ss="\d+"/,` s="${ns}"`):t.replace(/^<c\b/,`<c s="${ns}"`)))};
  const cn=ref=>[...ref.replace(/\d+/g,'')].reduce((a,c)=>a*26+c.charCodeAt(0)-64,0);
  const cellRe=ref=>new RegExp(`<c\\b(?=[^>]*\\br="${ref}")[^>]*?(?:/>|>[\\s\\S]*?</c>)`);
  const rowRe=n=>new RegExp(`<row\\b(?=[^>]*\\br="${n}")[^>]*?(?:/>|>[\\s\\S]*?</row>)`);
  const body=v=>typeof v==='string'?` t="inlineStr"><is><t xml:space="preserve">${x(v)}</t></is></c>`:`><v>${v}</v></c>`;
  const put=(ref,v)=>{
    if(v===''||v==null)return;const m=sh.match(cellRe(ref));
    if(m){const st=(m[0].match(/\bs="\d+"/)||[''])[0];
      if(/<f[\s>]/.test(m[0])){const c=m[0].replace(/<v>[^<]*<\/v>/,'').replace(/^<c\b[^>]*>/,t=>t.replace(/\st="[^"]*"/,'')).replace(/(<\/f>|<f\b[^>]*\/>)/,`$1<v>${x(v)}</v>`);sh=sh.replace(m[0],()=>typeof v==='string'?c.replace(/^<c\b/,'<c t="str"'):c);return}
      sh=sh.replace(m[0],()=>`<c r="${ref}"${st?' '+st:''}`+body(v));return}
    const n=+ref.match(/\d+/)[0],cell=`<c r="${ref}"`+body(v),rm=sh.match(rowRe(n));
    if(rm){if(rm[0].endsWith('/>')){sh=sh.replace(rm[0],()=>rm[0].slice(0,-2)+'>'+cell+'</row>');return}
      const cells=[...rm[0].matchAll(/<c\b[^>]*\br="([A-Z]+)\d+"/g)],after=cells.find(c=>cn(c[1])>cn(ref));
      const nr=after?rm[0].slice(0,after.index)+cell+rm[0].slice(after.index):rm[0].replace(/<\/row>$/,cell+'</row>');sh=sh.replace(rm[0],()=>nr);return}
    const rows_=[...sh.matchAll(/<row\b[^>]*\br="(\d+)"/g)],nx=rows_.find(r=>+r[1]>n),nrow=`<row r="${n}">${cell}</row>`;
    if(nx)sh=sh.slice(0,nx.index)+nrow+sh.slice(nx.index);else sh=sh.includes('<sheetData/>')?sh.replace('<sheetData/>',`<sheetData>${nrow}</sheetData>`):sh.replace('</sheetData>',nrow+'</sheetData>');
  };
  put('B4',dept);put('B5',name);let total=0;
  rows.forEach((e,i)=>{const r=8+i,sum=e.amount*(e.dir==='往復'?2:1);total+=sum;
    if(e.date!==rows[i-1]?.date){put('A'+r,Date.parse(e.date+'T00:00:00Z')/864e5+25569);setDateStyle('A'+r)}put('B'+r,e.kind);put('C'+r,e.receipt);put('D'+r,e.payee);put('E'+r,e.from);put('G'+r,e.to);put('H'+r,e.amount);
    put('I'+r,{片道:'片 道',往復:'往 復'}[e.dir]||'');put('K'+r,e.visit);put('L'+r,e.memo);
    put('F'+r,{片道:'⇒',往復:'⇔'}[e.dir]||'/');put('J'+r,sum)});
  put('K5',total);
  const enc=new TextEncoder();
  return zip(tpl.map(f=>[f.name,f.b64?Uint8Array.from(atob(f.b64),c=>c.charCodeAt(0)):enc.encode(f.name===SN?sh.replace(/ spans="[^"]*"/g,''):f.name==='xl/styles.xml'&&sty?sty:f.name==='xl/workbook.xml'?(/<calcPr\b/.test(f.text)?f.text.replace(/<calcPr\b(?![^>]*fullCalcOnLoad)/,'<calcPr fullCalcOnLoad="1"'):f.text.replace(/(<\/definedNames>|<\/sheets>)/,'$1<calcPr fullCalcOnLoad="1"/>')):f.name==='xl/_rels/workbook.xml.rels'?f.text.replace(/<Relationship\b[^>]*calcChain[^>]*\/>/g,''):f.name==='[Content_Types].xml'?f.text.replace(/<Override\b[^>]*calcChain[^>]*\/>/g,''):f.text)]).filter(([n])=>n!=='xl/calcChain.xml'));
};

}

// 端末で選んだ .xlsx を展開し、様式として使えるか確かめる
window.readTemplate=async file=>{
  const buf=await file.arrayBuffer(),v=new DataView(buf),u8=new Uint8Array(buf),bad=m=>Object.assign(Error(m),{user:true});
  if(buf.byteLength>8&&v.getUint32(0)===0xD0CF11E0)throw bad('古い形式（.xls）のファイルです。Excelで「.xlsx」として保存し直してから選んでください');
  let e=buf.byteLength-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw bad('Excelファイル（.xlsx）ではないようです');
  let p=v.getUint32(e+16,true);const n=v.getUint16(e+10,true),out=[];
  for(let i=0;i<n;i++){
    if(v.getUint32(p,true)!==0x02014b50)throw bad('ファイルが壊れているようです');
    const how=v.getUint16(p+10,true),size=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),name=new TextDecoder().decode(u8.subarray(p+46,p+46+nl)),at=v.getUint32(p+42,true),st=at+30+v.getUint16(at+26,true)+v.getUint16(at+28,true);
    p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true);if(name.endsWith('/'))continue;
    let d=u8.slice(st,st+size);if(how===8)d=new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());else if(how)throw bad('対応していない圧縮形式です');
    if(/\.(xml|rels)$/.test(name))out.push({name,text:new TextDecoder().decode(d)});else{let t='';for(const c of d)t+=String.fromCharCode(c);out.push({name,b64:btoa(t)})}
  }
  const sh=out.find(f=>f.name===firstSheet(out))?.text;
  if(!sh||!/<sheetData/.test(sh))throw bad('シートが見つかりません。Excelの精算書を選んでください');
  const val=ref=>{const k=sh.indexOf(' r="'+ref+'"');if(k<0)return false;const a=sh.lastIndexOf('<c',k),e1=sh.indexOf('>',k);if(sh[e1-1]==='/')return false;const c=sh.slice(a,sh.indexOf('</c>',e1));return c.indexOf('<f')<0&&(c.indexOf('<v>')>=0||c.indexOf('<is>')>=0)};
  if(Array.from({length:36},(_,i)=>i+8).some(k=>['A','E','G','H'].some(c=>val(c+k))))throw bad('明細が書き込まれた様式のようです。空の様式を選んでください');
  return out;
};
