const $=id=>document.getElementById(id);
const fmt=(x,d=3)=>Number(x).toLocaleString("id-ID",{minimumFractionDigits:d,maximumFractionDigits:d});
const defs=[{id:"M1",fit:"M1",label:"M1 · area IID · waktu IID"},{id:"M2",fit:"M2",label:"M2 · area IID · waktu AR(1)"},{id:"M3",fit:"M3",label:"M3 · area SAR · waktu IID"},{id:"M4",fit:"M5",label:"M4 · area SAR · waktu AR(1)"}];
const weights=[["Queen","Queen"],["KNN5","KNN 5"],["110km","Jarak 110 km"]],ns="http://www.w3.org/2000/svg";
function options(el,items,val,label){el.replaceChildren(...items.map(x=>{const o=document.createElement("option");o.value=val(x);o.textContent=label(x);return o;}));}
function node(tag,attrs={},text=""){const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));if(text)n.textContent=text;return n;}
function palette(){const s=getComputedStyle(document.documentElement);return{blue:s.getPropertyValue("--navy-700").trim()||"#1e4d82",blueDark:s.getPropertyValue("--navy-800").trim()||"#163a63",muted:s.getPropertyValue("--muted").trim()||"#61748a",line:s.getPropertyValue("--line").trim()||"#d8e4f0",ink:s.getPropertyValue("--ink").trim()||"#172b45",alert:s.getPropertyValue("--alert").trim()||"#b74848",surface:s.getPropertyValue("--surface").trim()||"#fff"};}
function chartSize(svg,desktopHeight){const fallback=innerWidth<700?Math.max(260,Math.min(360,innerWidth-60)):800,w=Math.max(260,Math.min(800,Math.floor(svg.parentElement?.clientWidth||fallback))),h=w<500?Math.max(280,Math.round(w*.9)):desktopHeight;svg.setAttribute("viewBox","0 0 "+w+" "+h);return{w,h};}
function axes(svg,w,h,xmin,xmax,ymin,ymax,xlabel,ylabel,xticks=null){
 const compact=w<500,c=palette(),p={l:compact?48:66,r:compact?10:18,t:compact?16:22,b:compact?50:60},iw=w-p.l-p.r,ih=h-p.t-p.b,X=v=>p.l+(v-xmin)/(xmax-xmin)*iw,Y=v=>p.t+ih-(v-ymin)/(ymax-ymin)*ih;
 (xticks||Array.from({length:5},(_,i)=>xmin+(xmax-xmin)*i/4)).forEach(v=>svg.append(node("line",{x1:X(v),y1:p.t,x2:X(v),y2:p.t+ih,stroke:c.line}),node("text",{x:X(v),y:p.t+ih+21,"text-anchor":"middle",fill:c.muted,"font-size":12},fmt(v,Number.isInteger(v)?0:1))));
 Array.from({length:5},(_,i)=>ymin+(ymax-ymin)*i/4).forEach(v=>svg.append(node("line",{x1:p.l,y1:Y(v),x2:p.l+iw,y2:Y(v),stroke:c.line}),node("text",{x:p.l-10,y:Y(v)+4,"text-anchor":"end",fill:c.muted,"font-size":12},fmt(v,1))));
 svg.append(node("line",{x1:p.l,y1:Y(0),x2:p.l+iw,y2:Y(0),stroke:c.muted,"stroke-width":1.3}),node("line",{x1:X(0),y1:p.t,x2:X(0),y2:p.t+ih,stroke:c.muted,"stroke-width":1.3}),node("text",{x:p.l+iw/2,y:h-5,"text-anchor":"middle",fill:c.ink,"font-size":13,"font-weight":700},xlabel),node("text",{x:16,y:p.t+ih/2,transform:"rotate(-90 16 "+(p.t+ih/2)+")","text-anchor":"middle",fill:c.ink,"font-size":13,"font-weight":700},ylabel));
 return{X,Y,p,iw,ih};
}
function fitFor(d,w){return d.id==="M1"||d.id==="M2"?d.fit:d.fit+"-"+w;}
let data;
try{
 const res=await fetch("data/diagnostik-galat.json");if(!res.ok)throw Error("Data diagnostik belum tersedia.");data=await res.json();
 const sm=$("resid-model"),sw=$("resid-weight"),pm=$("pacf-model"),pw=$("pacf-weight"),ys=$("a-tahun");
 options(sm,defs,x=>x.id,x=>x.label);options(pm,defs,x=>x.id,x=>x.label);options(sw,weights,x=>x[0],x=>x[1]);options(pw,weights,x=>x[0],x=>x[1]);
 sm.value=pm.value="M4";sw.value=pw.value="KNN5";
 function scatter(){
  const d=defs.find(x=>x.id===sm.value),year=ys?.value||"2025",s=data.scatter?.[fitFor(d,sw.value)]?.[sw.value]?.[year],svg=$("resid-scatter"),meta=$("resid-meta"),detail=$("resid-point-detail");svg.replaceChildren();
  if(!s){meta.textContent="Data galat untuk pilihan ini belum tersedia.";detail.textContent="";return;}
  const {w,h}=chartSize(svg,430),extent=Math.max(2,...s.cells.flatMap(c=>[Math.abs(c[0]),Math.abs(c[1])])),lim=Math.ceil(extent*2)/2,c=palette(),a=axes(svg,w,h,-lim,lim,-lim,lim,"Galat terstandardisasi (e)","Lag spasial (We)");
  s.cells.forEach(([x,y,n])=>{const same=x*y>=0,p=node("circle",{cx:a.X(x),cy:a.Y(y),r:Math.min(13,4+Math.sqrt(n)*2),fill:same?c.blue:c.alert,opacity:.82,stroke:c.surface,"stroke-width":1.2,tabindex:0,role:"img","aria-label":"Kelompok "+n+" wilayah; galat "+fmt(x,2)+" simpangan baku, lag spasial "+fmt(y,2)+" simpangan baku; "+(same?"searah.":"berlawanan arah.")}),msg="Kelompok "+n+" wilayah dalam sel 0,5 SD. Pusat sel: galat "+fmt(x,2)+" SD, lag spasial "+fmt(y,2)+" SD; arah "+(same?"searah.":"berlawanan.");
   p.append(node("title",{},msg));["pointerenter","focus","click"].forEach(evt=>p.addEventListener(evt,()=>detail.textContent=msg));svg.append(p);
  });
  svg.append(node("line",{x1:a.X(-lim),y1:a.Y(-lim*s.I),x2:a.X(lim),y2:a.Y(lim*s.I),stroke:c.alert,"stroke-width":2.2,"stroke-dasharray":"7 6"}));
  meta.replaceChildren();[["Moran I",fmt(s.I,4)],["p permutasi mentah",fmt(s.p,4)],["Wilayah",s.n],["Tahun",year]].forEach(([k,v])=>{const item=document.createElement("span"),b=document.createElement("b");b.textContent=k+" ";item.append(b,document.createTextNode(String(v)));meta.append(item);});
  detail.textContent="Fokuskan atau sentuh titik untuk melihat kelompok wilayahnya.";
  $("resid-note").textContent="Setiap titik merangkum wilayah dalam sel 0,5 SD; ukuran menunjukkan jumlah wilayah. Kedua sumbu memakai rentang yang sama. Garis putus-putus memiliki kemiringan Moran I. p-value adalah p mentah, belum dikoreksi untuk pengujian berganda.";
  svg.setAttribute("aria-label","Scatterplot Moran galat "+d.id+", bobot "+sw.value+", tahun "+year+". Skala kedua sumbu sama.");
 }
 function pacf(){
  const d=defs.find(x=>x.id===pm.value),spatial=d.id==="M3"||d.id==="M4";pw.disabled=!spatial;
  $("pacf-weight-help").textContent=spatial?"Bobot memilih hasil PACF untuk struktur SAR.":"Tidak digunakan pada M1 dan M2 karena efek area IID.";
  const rows=data.pacf?.[fitFor(d,pw.value)],svg=$("pacf-chart"),meta=$("pacf-meta"),counts=$("pacf-counts");svg.replaceChildren();counts.replaceChildren();
  if(!rows){meta.textContent="Ringkasan PACF belum tersedia.";return;}
  const {w,h}=chartSize(svg,365),bound=data.metadata.pacf_bound,c=palette(),a=axes(svg,w,h,.5,4.5,-1,1,"Lag waktu","PACF",[1,2,3,4]);
  [bound,-bound].forEach(v=>svg.append(node("line",{x1:a.p.l,y1:a.Y(v),x2:a.p.l+a.iw,y2:a.Y(v),stroke:c.alert,"stroke-width":1.6,"stroke-dasharray":"6 5"})));
  rows.forEach(r=>{const x=a.X(r.lag),point=node("circle",{cx:x,cy:a.Y(r.median),r:7,fill:c.blueDark,stroke:c.surface,"stroke-width":2,tabindex:0,role:"img","aria-label":"Lag "+r.lag+", median "+fmt(r.median)+", IQR "+fmt(r.q1)+" hingga "+fmt(r.q3)+", "+r.outside+" dari "+r.n+" wilayah di luar batas."});svg.append(node("line",{x1:x,y1:a.Y(r.q3),x2:x,y2:a.Y(r.q1),stroke:c.blue,"stroke-width":14,"stroke-linecap":"round",opacity:.3}));point.append(node("title",{},"Lag "+r.lag+": median "+fmt(r.median)+"; IQR "+fmt(r.q1)+"–"+fmt(r.q3)+"; "+r.outside+" dari "+r.n+" di luar batas"));svg.append(point);});
  meta.replaceChildren();[["Batas acuan","±"+fmt(bound,3)],["Periode","11 tahun"],["Wilayah",rows[0].n]].forEach(([k,v])=>{const item=document.createElement("span"),b=document.createElement("b");b.textContent=k+" ";item.append(b,document.createTextNode(String(v)));meta.append(item);});
  rows.forEach(r=>{const card=document.createElement("div"),head=document.createElement("div"),lag=document.createElement("strong"),number=document.createElement("b"),total=document.createElement("span"),track=document.createElement("span"),fill=document.createElement("i"),caption=document.createElement("small");card.className="pacf-count-item";lag.textContent="Lag "+r.lag;number.textContent=r.outside.toLocaleString("id-ID");total.textContent=" / "+r.n+" wilayah";head.append(lag,number,total);track.className="pacf-count-track";fill.style.width=(100*r.outside/r.n)+"%";track.append(fill);caption.textContent="di luar batas acuan";card.append(head,track,caption);counts.append(card);});
  $("pacf-note").textContent="Garis putus-putus menunjukkan batas acuan ±1,96/√11. Garis tebal menunjukkan rentang kuartil; titik menunjukkan median. Hitungan di luar batas adalah ringkasan deskriptif untuk 154 wilayah dan seri 11 tahun, bukan uji inferensial.";
  svg.setAttribute("aria-label","PACF galat waktu "+d.id+(spatial?", bobot "+pw.value:"")+": median dan IQR lag 1 sampai 4.");
 }
 sm.addEventListener("change",scatter);sw.addEventListener("change",scatter);pm.addEventListener("change",pacf);pw.addEventListener("change",pacf);ys?.addEventListener("change",scatter);
 let resizeTimer;window.addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{scatter();pacf();},120);},{passive:true});
 new MutationObserver(scatter).observe(document.documentElement,{attributes:true,attributeFilter:["data-tema"]});new MutationObserver(pacf).observe(document.documentElement,{attributes:true,attributeFilter:["data-tema"]});scatter();pacf();
}catch(err){["resid-meta","pacf-meta"].forEach(id=>{const el=$(id);if(el)el.textContent=err.message;});}
