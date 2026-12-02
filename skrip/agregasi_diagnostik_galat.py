import csv, json, math, os
from collections import defaultdict
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
SRC=Path(r"D:\Kuliah IPB\02 Kuliah\Tesis\Materi Bimbingan\Materi Bimbingan 3")
OUT=ROOT/"data"/"diagnostik-galat.json"
def rows(name):
    with (SRC/name).open(encoding="utf-8-sig",newline="") as f: return list(csv.DictReader(f))
def quantile(vals,p):
    a=sorted(vals); pos=(len(a)-1)*p; lo=int(pos); hi=min(lo+1,len(a)-1); return a[lo]+(a[hi]-a[lo])*(pos-lo)
scatter=defaultdict(list); moran={}
for r in rows("galat_sebar.csv"):
    fit,w,year=r["fit"],r["W_referensi"],int(r["year"]); x,y=float(r["galat"]),float(r["lag"])
    # Cell counts preserve the overall cloud shape but suppress individual district records.
    bx=math.floor(x/0.5); by=math.floor(y/0.5)
    scatter[(fit,w,year,bx,by)].append((x,y))
for r in rows("moran_per_tahun.csv"):
    moran[(r["fit"],r["W_referensi"],int(r["year"]))]={"I":float(r["moran_I"]),"p":float(r["p_perm"])}
sout=defaultdict(lambda:{"cells":[]})
for (fit,w,year,bx,by),pts in scatter.items():
    sout[(fit,w,year)]["cells"].append([round((bx+.5)*.5,3),round((by+.5)*.5,3),len(pts)])
# Keep the aggregate cards and add region-level PACF values for the interactive area filter.
praw=rows("pacf_per_daerah.csv"); fits=sorted({r["model"] for r in praw}); pacf={}; pacf_by_area={}
for fit in fits:
    vals=[r for r in praw if r["model"]==fit]; pacf[fit]=[]
    pacf_by_area[fit]=sorted([{"area":r["daerah"],"values":[round(float(r[f"lag{i}"]),4) for i in range(1,5)]} for r in vals],key=lambda x:x["area"].casefold())
    for lag in range(1,5):
        a=[float(r[f"lag{lag}"]) for r in vals]; bound=1.96/math.sqrt(11)
        pacf[fit].append({"lag":lag,"median":round(quantile(a,.5),4),"q1":round(quantile(a,.25),4),"q3":round(quantile(a,.75),4),"outside":sum(abs(x)>bound for x in a),"n":len(a)})
data={"metadata":{"source":"Materi Bimbingan 3","years":list(range(2015,2026)),"areas":154,"bin_width_sd":0.5,"pacf_bound":round(1.96/math.sqrt(11),4),"aggregation":"Galat Moran ditampilkan sebagai jumlah per sel 0,5 SD; PACF mencakup ringkasan antarwilayah dan nilai lag 1–4 per wilayah.","models":fits,"weights":["Queen","KNN5","110km"]},"scatter":{},"pacf":pacf,"pacf_by_area":pacf_by_area}
for (fit,w,year),obj in sout.items():
    key=(fit,w); data["scatter"].setdefault(fit,{}).setdefault(w,{})[str(year)]={"I":moran[(fit,w,year)]["I"],"p":moran[(fit,w,year)]["p"],"n":154,"cells":sorted(obj["cells"])}
OUT.write_text(json.dumps(data,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8")
print(f"Wrote aggregate only: {OUT.name} ({OUT.stat().st_size} bytes), {len(praw)} source PACF rows reduced to {sum(len(v) for v in pacf.values())} summaries.")
