const fits=[
 {model:"M1",structure:"Area IID · waktu IID",weight:"Tidak digunakan",seconds:612.6,range:"385,4–825,3 detik",iterations:null,converged:true},
 {model:"M2",structure:"Area IID · waktu AR(1)",weight:"Tidak digunakan",seconds:1134.9,range:"779,5–1.440,6 detik",iterations:null,converged:true},
 {model:"M3",structure:"Area SAR · waktu IID",weight:"KNN 5",seconds:450.2,range:null,iterations:null,converged:true},
 {model:"M3",structure:"Area SAR · waktu IID",weight:"Jarak 110 km",seconds:826.8,range:null,iterations:null,converged:true},
 {model:"M3",structure:"Area SAR · waktu IID",weight:"Queen",seconds:705.5,range:null,iterations:null,converged:true},
 {model:"M4",structure:"Area SAR · waktu AR(1)",weight:"KNN 5",seconds:6054.4,range:null,iterations:null,converged:true},
 {model:"M4",structure:"Area SAR · waktu AR(1)",weight:"Jarak 110 km",seconds:7794.6,range:null,iterations:null,converged:true},
 {model:"M4",structure:"Area SAR · waktu AR(1)",weight:"Queen",seconds:7690.3,range:null,iterations:null,converged:true},
];
const $=id=>document.getElementById(id),filter=$("compute-filter");
const fmt=n=>new Intl.NumberFormat("id-ID",{minimumFractionDigits:1,maximumFractionDigits:1}).format(n);
function render(){
 const selected=filter?.value||"semua",rows=selected==="semua"?fits:fits.filter(x=>x.model===selected);
 const totalSeconds=rows.reduce((a,x)=>a+x.seconds,0),ok=rows.filter(x=>x.converged).length;
 const cards=[["Fit model",rows.length,"dari delapan kecocokan"],["Total waktu",`${fmt(totalSeconds/60)} menit`,"akumulasi waktu pada grafik"],["Konvergen",`${ok}/${rows.length}`,"sesuai catatan hasil tesis"],["Iterasi", "Tidak dilaporkan", "angka iterasi tidak tersedia"]];
 $("compute-kpis").replaceChildren(...cards.map(([label,value,note])=>{const e=document.createElement("article");e.className="compute-kpi";const l=document.createElement("span"),v=document.createElement("strong"),n=document.createElement("small");l.textContent=label;v.textContent=value;n.textContent=note;e.append(l,v,n);return e;}));
 const max=Math.max(...rows.map(x=>x.seconds));
 const chart=$("compute-chart");chart.replaceChildren(...rows.map((item,index)=>{const row=document.createElement("div");row.className="compute-row";row.setAttribute("role","listitem");const name=document.createElement("div");name.className="compute-row-name";const model=document.createElement("strong");model.textContent=item.model;const detail=document.createElement("span");detail.textContent=`${item.weight} · ${item.structure}`;name.append(model,detail);const track=document.createElement("div");track.className="compute-track";track.setAttribute("role","img");track.setAttribute("aria-label",`${fmt(item.seconds)} detik`);const bar=document.createElement("i");bar.style.width=`${item.seconds/max*100}%`;bar.style.setProperty("--compute-order",index);track.append(bar);const value=document.createElement("b");value.textContent=`${fmt(item.seconds)} dtk`;const status=document.createElement("span");status.className="compute-status is-ok";status.textContent="Konvergen";row.append(name,track,value,status);return row;}));
 const body=$("compute-table-body");body.replaceChildren(...rows.map(item=>{const tr=document.createElement("tr");[item.model,item.structure,item.weight,fmt(item.seconds),item.range||"Satu pengukuran", "Tidak dilaporkan",item.converged?"Konvergen":"Tidak konvergen"].forEach(v=>{const td=document.createElement("td");td.textContent=v;tr.append(td);});return tr;}));
 chart.setAttribute("aria-label",`Waktu komputasi untuk ${rows.length} fit model.`);
}
filter?.addEventListener("change",render);render();
