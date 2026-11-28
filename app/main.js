// AngkaNusa router: hash routes, no framework.
// Routes: #/  #/penduduk  #/ekonomi  #/provinsi  #/provinsi/<kode>
//         #/bandingkan  #/sumber

import { homeView, populationView, economyView, provincesView, provinceView, compareView, sourcesView } from "./views.js";
import { PROVINCES } from "./data.js";

const app = document.getElementById("app");
const provinceState = { q: "", region: "Semua", sort: "pop" };
const compareState = { a: "32", b: "35" };

function parseRoute() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const [path, query] = hash.split("?");
  const params = new URLSearchParams(query ?? "");
  return { parts: path.split("/").filter(Boolean), params };
}

function render() {
  const { parts, params } = parseRoute();
  let html;
  if (parts.length === 0) {
    html = homeView();
  } else if (parts[0] === "penduduk") {
    html = populationView();
  } else if (parts[0] === "ekonomi") {
    html = economyView();
  } else if (parts[0] === "provinsi" && parts[1]) {
    html = provinceView(parts[1]);
  } else if (parts[0] === "provinsi") {
    html = provincesView(provinceState);
  } else if (parts[0] === "bandingkan") {
    if (params.get("a")) compareState.a = params.get("a");
    if (params.get("b")) compareState.b = params.get("b");
    html = compareView(compareState);
  } else if (parts[0] === "sumber") {
    html = sourcesView();
  } else {
    html = `<section class="page-head"><h1>Halaman tidak ditemukan</h1><p><a href="#/">Kembali ke beranda</a></p></section>`;
  }
  app.innerHTML = html;
  markNav(parts[0] ?? "");
  wireControls(parts[0] ?? "");
  window.scrollTo(0, 0);
}

function markNav(section) {
  document.querySelectorAll("nav a[data-nav]").forEach((a) => {
    const active = a.dataset.nav === section || (section === "" && a.dataset.nav === "beranda");
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function wireControls(section) {
  if (section === "provinsi") {
    const q = document.getElementById("q");
    const region = document.getElementById("region");
    const sort = document.getElementById("sort");
    if (!q || !region || !sort) return; // province detail page has no controls
    const form = document.getElementById("province-controls");
    if (form) form.addEventListener("submit", (e) => e.preventDefault());
    const update = () => {
      provinceState.q = q.value;
      provinceState.region = region.value;
      provinceState.sort = sort.value;
      const cursor = q.selectionStart;
      render();
      const next = document.getElementById("q");
      next.focus();
      next.setSelectionRange(cursor, cursor);
    };
    q.addEventListener("input", update);
    region.addEventListener("change", update);
    sort.addEventListener("change", update);
    const csvBtn = document.getElementById("csv-download");
    if (csvBtn) csvBtn.addEventListener("click", downloadCsv);
  }
  if (section === "bandingkan") {
    const a = document.getElementById("cmp-a");
    const b = document.getElementById("cmp-b");
    const form = document.getElementById("compare-controls");
    if (form) form.addEventListener("submit", (e) => e.preventDefault());
    a.addEventListener("change", () => { compareState.a = a.value; render(); });
    b.addEventListener("change", () => { compareState.b = b.value; render(); });
  }
}

// CSV export of the province table, built from the same data the page
// shows, with the source notes as comment lines at the top.
function downloadCsv() {
  const esc = (v) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const growth = (p) => (p.pop2020 ? (((p.pop - p.pop2020) / p.pop2020) * 100).toFixed(2) : "");
  const lines = [
    "# AngkaNusa - 38 provinsi Indonesia",
    "# Penduduk: BPS, estimasi pertengahan 2025 & 2024 (Proyeksi Penduduk 2020-2050); Sensus Penduduk 2020",
    "# IPM: BPS, Indeks Pembangunan Manusia 2024. Kepadatan = penduduk 2025 / luas, dibulatkan.",
    "# Provinsi wilayah Papua berubah batas pada 2022; kolom penduduk_2020 kosong untuk provinsi tersebut.",
    "kode,provinsi,ibu_kota,pulau,luas_km2,penduduk_2025,penduduk_2024,penduduk_2020,tumbuh_2020_2025_persen,kepadatan_per_km2,ipm_2024,kota,kabupaten",
    ...PROVINCES.map((p) => [p.code, p.name, p.capital, p.region, p.area, p.pop, p.pop2024, p.pop2020 ?? "", growth(p), p.density, p.ipm, p.cities, p.regencies].map(esc).join(",")),
  ];
  const blob = new Blob([lines.join("\n") + "\n"], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "angkanusa-38-provinsi.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Header search: type a province or capital, jump straight to its page.
function wireHeaderSearch() {
  const input = document.getElementById("site-search");
  const box = document.getElementById("search-results");
  if (!input || !box) return;
  const hide = () => { box.hidden = true; box.innerHTML = ""; };
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { hide(); return; }
    const hits = PROVINCES.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)).slice(0, 6);
    if (!hits.length) {
      box.innerHTML = `<p class="search-empty">Tidak ditemukan. Coba nama provinsi atau ibu kota lain.</p>`;
    } else {
      box.innerHTML = hits.map((p) => `<a href="#/provinsi/${p.code}"><strong>${p.name}</strong><span>${p.capital} &middot; ${p.region}</span></a>`).join("");
    }
    box.hidden = false;
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = box.querySelector("a");
      if (first) { location.hash = first.getAttribute("href"); hide(); input.blur(); }
      e.preventDefault();
    }
    if (e.key === "Escape") hide();
  });
  box.addEventListener("click", hide);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".site-search")) hide();
  });
}

window.addEventListener("hashchange", render);
wireHeaderSearch();
render();
