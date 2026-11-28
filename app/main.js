// AngkaNusa router: hash routes, no framework.
// Routes: #/  #/penduduk  #/ekonomi  #/provinsi  #/provinsi/<kode>
//         #/bandingkan  #/sumber

import { homeView, populationView, economyView, provincesView, provinceView, compareView, sourcesView } from "./views.js";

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

window.addEventListener("hashchange", render);
render();
