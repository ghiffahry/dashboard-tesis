(() => {
  const KEY = "dashboard-tesis-state-v1";
  const mappings = { "pilih-tahun": "tahun", "a-tahun": "tahun", "scatter-tahun": "tahun", "eksplorasi-peubah": "peubah", "a-peubah": "peubah" };
  const readSaved = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };
  const save = (state) => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* penyimpanan lokal opsional */ } };
  const params = new URLSearchParams(location.search), saved = readSaved();
  for (const key of ["tahun", "peubah", "provinsi", "lisa"]) {
    if (!params.has(key) && saved[key]) params.set(key, saved[key]);
    else if (params.has(key)) saved[key] = params.get(key);
  }
  save(saved);
  if ([...params].length && location.search !== `?${params}`) history.replaceState(history.state, "", `${location.pathname}?${params}${location.hash}`);
  const persistUrl = () => {
    const p = new URLSearchParams(location.search), current = readSaved();
    for (const key of ["tahun", "peubah", "provinsi", "lisa"]) if (p.has(key)) current[key] = p.get(key);
    save(current);
  };
  for (const method of ["replaceState", "pushState"]) {
    const original = history[method].bind(history);
    history[method] = (...args) => { const result = original(...args); persistUrl(); return result; };
  }
  addEventListener("popstate", persistUrl);
  document.addEventListener("change", (event) => {
    const key = mappings[event.target?.id];
    if (!key || !event.target.value) return;
    const current = readSaved(); current[key] = event.target.value; save(current);
    const p = new URLSearchParams(location.search); p.set(key, event.target.value);
    history.replaceState(history.state, "", `${location.pathname}?${p}${location.hash}`);
  }, true);

  const text = (el) => (el?.textContent || "").replace(/\s+/g, " ").trim();
  const slug = (value) => (value || "visualisasi").toLocaleLowerCase("id").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "visualisasi";
  const download = (blob, name) => { const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = name; a.hidden = true; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500); };
  const csvCell = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  function exportTable(table, filename) {
    const lines = [...table.rows].map(row => [...row.cells].map(cell => csvCell(text(cell))).join(","));
    download(new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" }), `${filename}.csv`);
  }
  function cloneWithStyles(svg) {
    const clone = svg.cloneNode(true); clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const props = ["fill", "stroke", "stroke-width", "stroke-dasharray", "font-family", "font-size", "font-weight", "opacity", "color", "text-anchor"];
    const walk = (source, target) => {
      const style = getComputedStyle(source); props.forEach(prop => { const value = style.getPropertyValue(prop); if (value && value !== "none") target.style.setProperty(prop, value); });
      [...source.children].forEach((child, i) => walk(child, target.children[i]));
    };
    walk(svg, clone);
    if (!clone.getAttribute("width")) clone.setAttribute("width", svg.viewBox.baseVal.width || svg.clientWidth || 900);
    if (!clone.getAttribute("height")) clone.setAttribute("height", svg.viewBox.baseVal.height || svg.clientHeight || 500);
    return clone;
  }
  function exportSvg(svg, filename) {
    const markup = new XMLSerializer().serializeToString(cloneWithStyles(svg));
    download(new Blob([markup], { type: "image/svg+xml;charset=utf-8" }), `${filename}.svg`);
  }
  function exportPng(svg, filename, background) {
    const clone = cloneWithStyles(svg), markup = new XMLSerializer().serializeToString(clone), blob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" }), url = URL.createObjectURL(blob), image = new Image();
    image.onload = () => { const canvas = document.createElement("canvas"), width = Number(clone.getAttribute("width")), height = Number(clone.getAttribute("height")); canvas.width = Math.min(3200, Math.max(1, width * 2)); canvas.height = Math.min(3200, Math.max(1, height * 2)); const context = canvas.getContext("2d"); context.fillStyle = background; context.fillRect(0, 0, canvas.width, canvas.height); context.drawImage(image, 0, 0, canvas.width, canvas.height); canvas.toBlob(result => { if (result) download(result, `${filename}.png`); URL.revokeObjectURL(url); }, "image/png"); };
    image.onerror = () => URL.revokeObjectURL(url); image.src = url;
  }
  function addTools(card) {
    if (card.dataset.uxReady) return;
    const charts = [...card.querySelectorAll("svg")].filter(node => node.closest(".insight-card") === card), tables = [...card.querySelectorAll("table")].filter(node => node.closest(".insight-card") === card);
    if (!charts.length && !tables.length) return;
    card.dataset.uxReady = "true";
    const title = text(card.querySelector("h2,h3,h4")) || "visualisasi";
    const guide = document.createElement("details"); guide.className = "ux-guide";
    const guideSummary = document.createElement("summary"); guideSummary.textContent = "Cara membaca";
    const guideBody = document.createElement("div"); guideBody.className = "ux-guide-body";
    const caption = text(card.querySelector(".catatan-kartu,figcaption,caption"));
    const p = document.createElement("p"); p.textContent = caption || (charts.length ? "Perhatikan judul, satuan, dan label sumbu sebelum membandingkan nilai." : "Baca nama kolom terlebih dahulu, lalu bandingkan nilai pada setiap baris."); guideBody.append(p);
    if (charts.some(chart => chart.querySelector("[tabindex],title"))) { const tip = document.createElement("p"); tip.textContent = "Pada grafik interaktif, arahkan kursor atau pilih titik dan batang untuk melihat rincian. Di ponsel, sentuh elemen tersebut."; guideBody.append(tip); }
    guide.append(guideSummary, guideBody);
    const details = document.createElement("details"); details.className = "ux-export";
    const summary = document.createElement("summary"); summary.textContent = "Unduh"; details.append(summary);
    const options = document.createElement("div"); options.className = "ux-export-options";
    charts.forEach((chart, i) => {
      const label = charts.length > 1 ? `Grafik ${i + 1}` : "Grafik";
      [["SVG", () => exportSvg(chart, slug(title + "-" + (i + 1)))], ["PNG", () => exportPng(chart, slug(title + "-" + (i + 1)), getComputedStyle(card).backgroundColor || "#ffffff")]].forEach(([name, action]) => { const button = document.createElement("button"); button.type = "button"; button.textContent = `${label} · ${name}`; button.addEventListener("click", () => { action(); details.open = false; }); options.append(button); });
    });
    tables.forEach((table, i) => { const button = document.createElement("button"); button.type = "button"; button.textContent = `${tables.length > 1 ? `Tabel ${i + 1}` : "Tabel"} · CSV`; button.addEventListener("click", () => { exportTable(table, slug(title + "-" + (i + 1))); details.open = false; }); options.append(button); });
    details.append(options);
    const tools = document.createElement("div"); tools.className = "ux-card-tools"; tools.append(guide, details);
    const heading = card.querySelector(":scope > .card-heading, .card-heading");
    if (heading) heading.append(tools); else {
      let firstVisual = charts[0] || tables[0];
      while (firstVisual && firstVisual.parentElement !== card) firstVisual = firstVisual.parentElement;
      if (firstVisual) card.insertBefore(tools, firstVisual); else card.append(tools);
    }
  }
  function addSelectedArea() {
    if (document.body.classList.contains("body-peta")) return;
    const name = new URLSearchParams(location.search).get("provinsi");
    const anchor = document.querySelector("main .workspace-hero, main .dash-baris");
    let banner = document.querySelector(".ux-current-area");
    if (!name || !anchor) { banner?.remove(); return; }
    if (!banner) {
      banner = document.createElement("aside"); banner.className = "ux-current-area"; banner.setAttribute("aria-label", "Wilayah pilihan aktif");
      const label = document.createElement("span"); label.className = "ux-current-area-label"; label.textContent = "Wilayah dipilih";
      const value = document.createElement("strong"); value.className = "ux-current-area-name";
      const link = document.createElement("a"); link.className = "pil"; link.href = "peta.html"; link.textContent = "Buka di peta";
      const clear = document.createElement("button"); clear.type = "button"; clear.textContent = "Hapus pilihan";
      clear.addEventListener("click", () => { const p = new URLSearchParams(location.search); p.delete("provinsi"); p.delete("lisa"); const state = readSaved(); delete state.provinsi; delete state.lisa; save(state); history.replaceState(history.state, "", `${location.pathname}?${p}${location.hash}`); addSelectedArea(); });
      banner.append(label, value, link, clear); anchor.insertAdjacentElement("afterend", banner);
    }
    const regionLabel = banner.querySelector(".ux-current-area-name");
    if (regionLabel.textContent !== name) regionLabel.textContent = name;
    banner.querySelector("a").href = `peta.html?${new URLSearchParams({ ...(Object.fromEntries(["tahun","peubah"].map(k=>[k,new URLSearchParams(location.search).get(k)]).filter(([,v])=>v))), provinsi:name })}`;
  }
  function enhance() { document.querySelectorAll(".insight-card").forEach(addTools); addSelectedArea(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhance, { once: true }); else enhance();
  new MutationObserver(enhance).observe(document.documentElement, { childList: true, subtree: true });
})();
