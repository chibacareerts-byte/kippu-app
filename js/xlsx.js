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
window.buildXlsx=(tpl,{dept,name,rows})=>{
  const get=n=>tpl.find(f=>f.name===n).text;let sh=get('xl/worksheets/sheet1.xml'),ss=get('xl/sharedStrings.xml');
  let n=(ss.match(/<si>/g)||[]).length,added='';
  const put=(ref,v)=>{if(v===''||v==null)return;const str=typeof v==='string';if(str){added+=`<si><t xml:space="preserve">${x(v)}</t></si>`}
    let hit=false;sh=sh.replace(new RegExp(`<c r="${ref}" s="(\\d+)"/>`),(_,s)=>{hit=true;return `<c r="${ref}" s="${s}"${str?' t="s"':''}><v>${str?n++:v}</v></c>`});if(!hit)throw Error('様式のセル '+ref+' が見つかりません')};
  const cache=(ref,v)=>{sh=sh.replace(new RegExp(`(<c r="${ref}"[^>]*>.*?<v>)[^<]*`),(_,a)=>a+v)};
  put('B4',dept);put('B5',name);let total=0;
  rows.forEach((e,i)=>{const r=8+i,sum=e.amount*(e.dir==='往復'?2:1);total+=sum;
    put('A'+r,Date.parse(e.date+'T00:00:00Z')/864e5+25569);put('B'+r,e.kind);put('C'+r,e.receipt);put('D'+r,e.payee);put('E'+r,e.from);put('G'+r,e.to);put('H'+r,e.amount);
    put('I'+r,{片道:'片 道',往復:'往 復'}[e.dir]||'');put('K'+r,e.visit);put('L'+r,e.memo);
    cache('F'+r,{片道:'⇒',往復:'⇔'}[e.dir]||'/');cache('J'+r,sum)});
  cache('K5',total);
  ss=ss.replace('</sst>',()=>added+'</sst>').replace(/ count="\d+"/,'').replace(/ uniqueCount="\d+"/,'');
  const enc=new TextEncoder();
  return zip(tpl.map(f=>[f.name,f.b64?Uint8Array.from(atob(f.b64),c=>c.charCodeAt(0)):enc.encode(f.name==='xl/worksheets/sheet1.xml'?sh:f.name==='xl/sharedStrings.xml'?ss:f.name==='xl/workbook.xml'?f.text.replace('<calcPr ','<calcPr fullCalcOnLoad="1" '):f.text)]));
};
}

// 端末で選んだ .xlsx を展開し、様式として使えるか確かめる
window.readTemplate=async file=>{
  const buf=await file.arrayBuffer(),v=new DataView(buf),u8=new Uint8Array(buf),bad=m=>Object.assign(Error(m),{user:true});
  let e=buf.byteLength-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw bad('Excelファイル（.xlsx）ではないようです');
  let p=v.getUint32(e+16,true);const n=v.getUint16(e+10,true),out=[];
  for(let i=0;i<n;i++){
    if(v.getUint32(p,true)!==0x02014b50)throw bad('ファイルが壊れているようです');
    const how=v.getUint16(p+10,true),size=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),name=new TextDecoder().decode(u8.subarray(p+46,p+46+nl)),at=v.getUint32(p+42,true),st=at+30+v.getUint16(at+26,true)+v.getUint16(at+28,true);
    p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true);if(name.endsWith('/'))continue;
    let d=u8.slice(st,st+size);if(how===8)d=new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());else if(how)throw bad('対応していない圧縮形式です');
    if(/\.(xml|rels)$/.test(name))out.push({name,text:new TextDecoder().decode(d)});else{let t='';for(const c of d)t+=String.fromCharCode(c);out.push({name,b64:btoa(t)})}
  }
  const sh=out.find(f=>f.name==='xl/worksheets/sheet1.xml')?.text,has=q=>new RegExp(`<c r="${q}" s="\\d+"/>`).test(sh);
  if(!sh||!out.some(f=>f.name==='xl/sharedStrings.xml'))throw bad('出張旅費精算書の様式ではないようです');
  if(!/<c r="K5"[^>]*><f>SUM\(J8:J43\)<\/f>/.test(sh))throw bad('出張旅費精算書の様式と、欄の位置が違います');
  if(!['B4','B5',...Array.from({length:36},(_,i)=>i+8).flatMap(k=>'ABCDEGHIKL'.split('').map(c=>c+k))].every(has))throw bad('記入済みのファイルのようです。空の様式を選んでください');
  return out;
};
