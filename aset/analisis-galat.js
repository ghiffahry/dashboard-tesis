const $ = (id) => document.getElementById(id);
const fmt = (x,d=3) => Number(x).toLocaleString("id-ID",{minimumFractionDigits:d,maximumFractionDigits:d});
const defs=[{id:"M1",fit:"M1",label:"M1 · area IID · waktu IID"},{id:"M2",fit:"M2",label:"M2 · area IID · waktu AR(1)"},{id:"M3",fit:"M3",label:"M3 · area SAR · waktu IID"},{id:"M4",fit:"M5",label:"M4 · area SAR · waktu AR(1)"}];
const weights=[["Queen","Queen"],["KNN5","KNN 5"],["110km","Jarak 110 km"]];
function options(el,items,val,label){el.replaceChildren(...items.map(x=>{const o=document.createElement("option");o.value=val(x);o.textContent=label(x);return o;}));}
function node(tag,attrs={},text=""){const n=document.createElementNS("http://www.w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));if(text)n.textContent=text;return n;}
function axes(svg,w,h,xmin,xmax,ymin,ymax,xlabel,ylabel){
 const p={l:66,r:18,t:20,b:58},iw=w-p.l-p.r,ih=h-p.t-p.b,X=v=>p.l+(v-xmin)/(xmax-xmin)*iw,Y=v=>p.t+ih-(v-ymin)/(ymax-ymin)*ih;
 for(let i=0;i<5;i++){const xv=xmin+(xmax-xmin)*i/4,yv=ymin+(ymax-ymin)*i/4;
 svg.append(node("line",{x1:X(xv),y1:p.t,x2:X(xv),y2:p.t+ih,stroke:"#d6e3ef"}),node("line",{x1:p.l,y1:Y(yv),x2:p.l+iw,y2:Y(yv),stroke:"#d6e3ef"}),node("text",{x:X(xv),y:p.t+ih+21,"text-anchor":"middle",fill:"#657b92","font-size":12},fmt(xv,1)),node("text",{x:p.l-10,y:Y(yv)+4,"text-anchor":"end",fill:"#657b92","font-size":12},fmt(yv,1)));}
 svg.append(node("line",{x1:p.l,y1:Y(0),x2:p.l+iw,y2:Y(0),stroke:"#8194a8","stroke-width":1.3}),node("line",{x1:X(0),y1:p.t,x2:X(0),y2:p.t+ih,stroke:"#8194a8","stroke-width":1.3}),node("text",{x:p.l+iw/2,y:h-5,"text-anchor":"middle",fill:"#153e75","font-size":13,"font-weight":700},xlabel),node("text",{x:16,y:p.t+ih/2,transform:"rotate(-90 16 "+(p.t+ih/2)+")","text-anchor":"middle",fill:"#153e75","font-size":13,"font-weight":700},ylabel));
 return {X,Y,p,iw,ih};
}
function fitFor(d,w){return d.id==="M1"||d.id==="M2"?d.fit:d.fit+"-"+w;}
let data;
try {
 const response=await fetch("data/diagnostik-galat.json");if(!response.ok)throw Error("Data diagnostik belum tersedia.");data=await response.json();
 const sm=$("resid-model"),sw=$("resid-weight"),pm=$("pacf-model"),yg=$("a-tahun");
 options(sm,defs,x=>x.id,x=>x.label);options(pm,defs,x=>x.id,x=>x.label);options(sw,weights,x=>x[0],x=>x[1]);sm.value="M4";pm.value="M4";sw.value="KNN5";
 function scatter(){
  const d=defs.find(x=>x.id===sm.value),yr=yg?.value||"2025",s=data.scatter?.[fitFor(d,sw.value)]?.[sw.value]?.[yr],svg=$("resid-scatter"),meta=$("resid-meta");svg.replaceChildren();
  if(!s){meta.textContent="Data galat untuk pilihan ini belum tersedia.";return;}
  const limx=Math.max(2,...s.cells.map(c=>Math.abs(c[0]))),limy=Math.max(2,...s.cells.map(c=>Math.abs(c[1]))),a=axes(svg,800,430,-limx,limx,-limy,limy,"Galat spasial baku (e)","Lag spasial (We)"),maxn=Math.max(1,...s.cells.map(c=>c[2]));
  s.cells.forEach(c=>{const circle=node("circle",{cx:a.X(c[0]),cy:a.Y(c[1]),r:Math.min(13,4+Math.sqrt(c[2])*2),fill:c[0]*c[1]>=0?"#1c5e91":"#c0524b",opacity:.76,stroke:"#fff","stroke-width":1});circle.append(node("title",{},"Sel 0,5 SD; galat "+fmt(c[0],2)+" SD, lag "+fmt(c[1],2)+" SD; jumlah wilayah "+c[2]));svg.append(circle);});
  const slope=s.I;svg.append(node("line",{x1:a.X(-limx),y1:a.Y(Math.max(-limy,Math.min(limy,-limx*slope))),x2:a.X(limx),y2:a.Y(Math.max(-limy,Math.min(limy,limx*slope))),stroke:"#bd544b","stroke-width":2,"stroke-dasharray":"7 6"}));
  meta.innerHTML="<span><b>Moran I</b> "+fmt(s.I,4)+"</span><span><b>p permutasi mentah</b> "+fmt(s.p,4)+"</span><span><b>Wilayah</b> "+s.n+"</span><span><b>Tahun</b> "+yr+"</span>";
  $("resid-note").textContent="Titik merangkum sel galat dan lag berukuran 0,5 SD; ukuran titik menunjukkan jumlah wilayah. Garis putus-putus menunjukkan kemiringan Moran I. p-value belum dikoreksi untuk pengujian berganda.";
 }
 function pacf(){
  const d=defs.find(x=>x.id===pm.value),fit=(d.id==="M3"?"M3":d.id==="M4"?"M5":d.fit)+(d.id==="M3"||d.id==="M4"?"-"+sw.value:""),rows=data.pacf?.[fit],svg=$("pacf-chart");svg.replaceChildren();
  if(!rows){$("pacf-meta").textContent="Ringkasan PACF belum tersedia.";return;}
  const b=data.metadata.pacf_bound,a=axes(svg,800,365,.5,4.5,-1,1,"Lag waktu","PACF");
  [b,-b].forEach(v=>svg.append(node("line",{x1:a.p.l,y1:a.Y(v),x2:a.p.l+a.iw,y2:a.Y(v),stroke:"#bd544b","stroke-dasharray":"6 5"})));
  rows.forEach(d=>{const x=a.X(d.lag),lo=a.Y(d.q1),hi=a.Y(d.q3),dot=node("circle",{cx:x,cy:a.Y(d.median),r:7,fill:"#153e75",stroke:"#fff","stroke-width":2});svg.append(node("line",{x1:x,y1:hi,x2:x,y2:lo,stroke:"#1c5e91","stroke-width":12,"stroke-linecap":"round",opacity:.28}),node("text",{x,y:350,"text-anchor":"middle",fill:"#657b92","font-size":12},"Lag "+d.lag));dot.append(node("title",{},"Lag "+d.lag+": median "+fmt(d.median)+"; IQR "+fmt(d.q1)+"–"+fmt(d.q3)+"; "+d.outside+" dari "+d.n+" wilayah di luar batas"));svg.append(dot);});
  $("pacf-meta").innerHTML="<span><b>Batas acuan</b> ±"+fmt(b)+"</span><span><b>Seri</b> 11 tahun</span><span><b>Wilayah</b> 154</span>";
  $("pacf-note").textContent="Titik menunjukkan median PACF antarwilayah, garis tebal menunjukkan rentang kuartil. Jumlah di luar batas acuan ±1,96/√11 adalah ringkasan eksploratif, bukan uji inferensial.";
 }
 sm.addEventListener("change",scatter);sw.addEventListener("change",()=>{scatter();pacf();});pm.addEventListener("change",pacf);yg?.addEventListener("change",scatter);scatter();pacf();
} catch(err){["resid-meta","pacf-meta"].forEach(id=>{const el=$(id);if(el)el.textContent=err.message;});}


