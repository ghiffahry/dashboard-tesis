import csv, json, math, os, sys, gc
from collections import defaultdict
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
SRC=Path(r"D:\Kuliah IPB\02 Kuliah\Tesis\Materi Bimbingan\Materi Bimbingan 3")
STMMLIB_TESIS=Path(r"D:\Kuliah IPB\02 Kuliah\Tesis\Script\Python\stmmlib\script\tesis")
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
# Recompute six PACF lags from the saved model fits with the reference Durbin-Levinson method.
# Run this script with stmmlib/.venv/Scripts/python.exe so the saved fit objects can be read.
praw=rows("pacf_per_daerah.csv"); fits=sorted({r["model"] for r in praw}); pacf={}; pacf_by_area={}
references={(r["model"],r["daerah"]):[float(r[f"lag{i}"]) for i in range(1,5)] for r in praw}
sys.path.insert(0,str(STMMLIB_TESIS))
import diag_anik_temporal_spatial as D
D.NLAGS=6
for fit in fits:
    model=D.load(dict(D.FITS)[fit]); names=D.region_names(fit); matrix=D.resid_matrix(fit)
    pacf_by_area[fit]=[]
    for area,series in zip(names,matrix):
        values=[float(v) for v in D.pacf(series,6)[1:]]
        if len(values)!=6 or not all(math.isfinite(v) for v in values): raise ValueError(f"PACF tidak lengkap: {fit}, {area}")
        previous=references[(fit,area)]
        if any(abs(round(values[i],4)-previous[i])>1e-10 for i in range(4)): raise ValueError(f"PACF lag 1-4 berbeda dari CSV acuan: {fit}, {area}")
        pacf_by_area[fit].append({"area":area,"values":[round(v,4) for v in values]})
    del matrix,model; D._CACHE.clear(); gc.collect()
    pacf[fit]=[]
    for lag in range(1,7):
        a=[r["values"][lag-1] for r in pacf_by_area[fit]]; bound=1.96/math.sqrt(11)
        pacf[fit].append({"lag":lag,"median":round(quantile(a,.5),4),"q1":round(quantile(a,.25),4),"q3":round(quantile(a,.75),4),"outside":sum(abs(x)>bound for x in a),"n":len(a)})
data={"metadata":{"source":"Materi Bimbingan 3 + fit STMMLib","years":list(range(2015,2026)),"areas":154,"bin_width_sd":0.5,"pacf_lags":6,"pacf_bound":round(1.96/math.sqrt(11),4),"aggregation":"Moran galat ditampilkan sebagai jumlah per sel 0,5 SD; PACF mencakup ringkasan antarwilayah dan enam nilai lag per wilayah.","models":fits,"weights":["Queen","KNN5","110km"]},"scatter":{},"pacf":pacf,"pacf_by_area":pacf_by_area}
for (fit,w,year),obj in sout.items():
    key=(fit,w); data["scatter"].setdefault(fit,{}).setdefault(w,{})[str(year)]={"I":moran[(fit,w,year)]["I"],"p":moran[(fit,w,year)]["p"],"n":154,"cells":sorted(obj["cells"])}
OUT.write_text(json.dumps(data,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8")
print(f"Wrote diagnostics: {OUT.name} ({OUT.stat().st_size} bytes), {sum(len(v) for v in pacf_by_area.values())} areas with six PACF lags.")
