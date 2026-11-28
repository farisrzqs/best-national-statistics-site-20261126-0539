// AngkaNusa views: one function per page, each returns HTML for <main>.
// Every figure carries its source and year under the chart or card.

import { NATIONAL as N, PROVINCES, PROVINCE_TOTAL_2024, REGIONS, SOURCES } from "./data.js";
import { barChart, lineChart, hbarChart, sparkline, shareBar, fmtInt, fmtDec, fmtPct, COLORS } from "./charts.js";

function sourceNote(text) {
  return `<p class="source">Sumber: ${text}</p>`;
}

function kpiCard(label, en, value, unit, trend, note) {
  return `<article class="kpi">
    <p class="kpi-label">${label} <span class="kpi-en">${en}</span></p>
    <p class="kpi-value">${value}<span class="kpi-unit">${unit}</span></p>
    ${trend}
    <p class="kpi-note">${note}</p>
  </article>`;
}

export function homeView() {
  const gdpSpark = sparkline(N.gdpGrowth.map((d) => d.value));
  const infSpark = sparkline(N.inflation.map((d) => d.value), { color: COLORS.clay });
  const tptSpark = sparkline(N.unemployment.map((d) => d.value));
  const povSpark = sparkline(N.poverty.map((d) => d.value));
  const hdiSpark = sparkline(N.hdi.map((d) => d.value));
  const islands = hbarChart(
    N.islands2024.map((d) => ({ label: d.label, value: d.value })),
    { format: (v) => fmtDec(v, 2) + " jt", title: "Penduduk menurut pulau, pertengahan 2024 (juta jiwa)" },
  );
  const generations = hbarChart(
    N.generations2025.map((d) => ({ label: d.label, value: d.pct })),
    { format: (v) => fmtPct(v), title: "Penduduk menurut generasi, SUPAS 2025 (persen)", labelW: 210 },
  );
  return `
  <section class="hero">
    <p class="kicker">Statistik Indonesia &middot; Indonesia in numbers</p>
    <h1>284,67 juta jiwa.<br>Satu negara, dalam angka.</h1>
    <p class="lede">Indonesia adalah negara berpenduduk terbanyak keempat di dunia. Halaman ini merangkum angka resminya &mdash; penduduk, ekonomi, pekerjaan, kemiskinan, dan pembangunan manusia &mdash; dari rilis Badan Pusat Statistik (BPS), lengkap dengan sumber dan tahunnya.</p>
    <p class="hero-meta">Jumlah penduduk hasil SUPAS 2025 (BPS) &middot; laju pertumbuhan ${fmtPct(N.growthRate2025)} per tahun &middot; rasio jenis kelamin ${N.sexRatio2025}</p>
  </section>
  <section class="kpi-grid" aria-label="Indikator utama">
    ${kpiCard("Pertumbuhan ekonomi", "GDP growth", "5,11", "% (2025)", gdpSpark, "BPS. PDB 2025 Rp23.821,1 triliun.")}
    ${kpiCard("Inflasi (Des, yoy)", "Inflation", "1,57", "% (2024)", infSpark, "BPS. Di bawah sasaran 2,5&plusmn;1%.")}
    ${kpiCard("Pengangguran terbuka", "Unemployment", "4,85", "% (Agu 2025)", tptSpark, "BPS Sakernas. Terendah sejak 2019.")}
    ${kpiCard("Kemiskinan", "Poverty", "8,25", "% (Sep 2025)", povSpark, "BPS Susenas. 23,36 juta jiwa.")}
    ${kpiCard("Indeks Pembangunan Manusia", "HDI", "76,59", " (2026)", hdiSpark, "BPS. Harapan hidup 74,68 tahun.")}
    ${kpiCard("PDB per kapita", "GDP per capita", "Rp83,7", " jt (2025)", sparkline([78.6, 83.7]), "BPS. Setara US$5.083,4.")}
  </section>
  <section class="cols">
    <article class="panel">
      <h2>Di mana penduduk tinggal?</h2>
      <p class="panel-sub">Penduduk menurut pulau, pertengahan 2024 (juta jiwa). Lebih dari separuh penduduk tinggal di Jawa.</p>
      ${islands}
      ${sourceNote("BPS, Proyeksi Penduduk 2020-2050 (estimasi pertengahan 2024)")}
      <p><a href="#/penduduk">Selengkapnya tentang penduduk &rarr;</a></p>
    </article>
    <article class="panel">
      <h2>Negara muda: generasi</h2>
      <p class="panel-sub">Komposisi penduduk menurut generasi, 2025 (persen). Gen Z adalah kelompok terbesar.</p>
      ${generations}
      ${sourceNote("BPS, SUPAS 2025")}
      <p><a href="#/provinsi">Lihat 38 provinsi &rarr;</a></p>
    </article>
  </section>
  <section class="strip">
    <div><strong>38</strong><span>provinsi</span></div>
    <div><strong>514</strong><span>kabupaten/kota</span></div>
    <div><strong>45,05</strong><span>rasio ketergantungan (2025)</span></div>
    <div><strong>68,94%</strong><span>usia produktif 15-64 (2025)</span></div>
  </section>`;
}

export function populationView() {
  const history = barChart(
    N.populationHistory.map((d) => ({ label: d.label, value: d.value })),
    { format: (v) => fmtDec(v, 1), title: "Jumlah penduduk Indonesia 2010-2025 (juta jiwa)" },
  );
  const age = shareBar(
    N.ageGroups2025.map((d, i) => ({ label: d.label, pct: d.pct, color: [COLORS.sand, COLORS.teal, COLORS.slate][i] })),
    { title: "Struktur umur penduduk 2025" },
  );
  const islands = hbarChart(
    N.islands2024.map((d) => ({ label: d.label, value: d.value })),
    { format: (v) => fmtDec(v, 2) + " jt", title: "Penduduk menurut pulau, pertengahan 2024 (juta jiwa)" },
  );
  return `
  <section class="page-head">
    <p class="kicker">Penduduk &middot; Population</p>
    <h1>284,67 juta dan melambat</h1>
    <p class="lede">Jumlah penduduk terus naik, tetapi lajunya melambat: dari 1,43% per tahun pada 2010 menjadi 1,08% dalam lima tahun terakhir. Indonesia masih menikmati bonus demografi &mdash; 68,94% penduduk berada di usia produktif &mdash; namun proporsi lansia sudah menembus 10%, tanda awal populasi menua.</p>
  </section>
  <article class="panel">
    <h2>Jumlah penduduk, 2010-2025 (juta jiwa)</h2>
    ${history}
    ${sourceNote("BPS: Sensus Penduduk 2010 & 2020, SUPAS 2015 & 2025")}
  </article>
  <article class="panel">
    <h2>Struktur umur, 2025</h2>
    ${age}
    <ul class="legend">
      <li><i style="background:${COLORS.sand}"></i>0-14 tahun: 23,44%</li>
      <li><i style="background:${COLORS.teal}"></i>15-64 tahun: 68,94%</li>
      <li><i style="background:${COLORS.slate}"></i>65+ tahun: 7,62%</li>
    </ul>
    <p>Rasio ketergantungan 45,05: setiap 100 penduduk usia produktif menanggung sekitar 45 penduduk nonproduktif. Rasio jenis kelamin 102 (102 laki-laki per 100 perempuan).</p>
    ${sourceNote("BPS, SUPAS 2025")}
  </article>
  <article class="panel">
    <h2>Persebaran antar pulau, pertengahan 2024 (juta jiwa)</h2>
    ${islands}
    ${sourceNote("BPS, Proyeksi Penduduk 2020-2050 (estimasi pertengahan 2024). Total 281,60 juta.")}
  </article>`;
}

export function economyView() {
  const growth = barChart(
    N.gdpGrowth.map((d) => ({ label: String(d.year), value: d.value })),
    { format: (v) => fmtPct(v), title: "Pertumbuhan ekonomi Indonesia 2019-2025 (persen)" },
  );
  const inflation = lineChart(
    N.inflation.map((d) => ({ label: String(d.year), value: d.value })),
    { format: (v) => fmtPct(v), title: "Inflasi Desember year-on-year 2020-2024 (persen)" },
  );
  const tpt = lineChart(
    N.unemployment.map((d) => ({ label: String(d.year), value: d.value })),
    { format: (v) => fmtPct(v), title: "Tingkat Pengangguran Terbuka Agustus 2019-2025 (persen)" },
  );
  const poverty = lineChart(
    N.poverty.map((d) => ({ label: d.period, value: d.value })),
    { format: (v) => fmtPct(v), title: "Persentase penduduk miskin 2023-2025 (persen)" },
  );
  const hdi = lineChart(
    N.hdi.map((d) => ({ label: String(d.year), value: d.value })),
    { format: (v) => fmtDec(v), title: "Indeks Pembangunan Manusia 2023-2026" },
  );
  return `
  <section class="page-head">
    <p class="kicker">Ekonomi & kesejahteraan &middot; Economy & welfare</p>
    <h1>Tumbuh 5 persen, miskin di titik terendah</h1>
    <p class="lede">Ekonomi Indonesia tumbuh 5,11% pada 2025 dengan PDB Rp23.821,1 triliun (per kapita Rp83,7 juta). Pengangguran turun ke 4,85% dan kemiskinan ke 8,25% &mdash; terendah sejak BPS pertama mengumumkannya pada 1960.</p>
  </section>
  <article class="panel">
    <h2>Pertumbuhan ekonomi, 2019-2025 (% yoy)</h2>
    ${growth}
    <p>Kontraksi -2,07% pada 2020 adalah tahun pandemi; sejak 2022 pertumbuhan stabil di kisaran 5%.</p>
    ${sourceNote("BPS, Berita Resmi Statistik Pertumbuhan Ekonomi")}
  </article>
  <section class="cols">
    <article class="panel">
      <h2>Inflasi Desember (yoy, %)</h2>
      ${inflation}
      <p>Inflasi 2024 sebesar 1,57% berada di bawah kisaran sasaran Bank Indonesia 2,5&plusmn;1%.</p>
      ${sourceNote("BPS, Perkembangan Indeks Harga Konsumen")}
    </article>
    <article class="panel">
      <h2>Pengangguran terbuka, Agustus (%)</h2>
      ${tpt}
      <p>Agustus 2024: 7,47 juta penganggur dari 152,11 juta angkatan kerja.</p>
      ${sourceNote("BPS, Sakernas")}
    </article>
  </section>
  <section class="cols">
    <article class="panel">
      <h2>Penduduk miskin (%)</h2>
      ${poverty}
      <p>Garis kemiskinan September 2024: Rp595.242 per kapita per bulan. Gini ratio turun dari 0,381 (Sep 2024) ke 0,363 (Sep 2025).</p>
      ${sourceNote("BPS, Susenas")}
    </article>
    <article class="panel">
      <h2>Indeks Pembangunan Manusia</h2>
      ${hdi}
      <p>IPM 2026 sebesar 76,59 ditopang umur harapan hidup 74,68 tahun dan harapan lama sekolah 13,34 tahun.</p>
      ${sourceNote("BPS, Berita Resmi Statistik IPM")}
    </article>
  </section>`;
}

function provinceRow(p, rank) {
  const share = (p.pop / PROVINCE_TOTAL_2024) * 100;
  return `<tr>
    <td class="num">${rank}</td>
    <td><a href="#/provinsi/${p.code}">${p.name}</a></td>
    <td>${p.capital}</td>
    <td>${p.region}</td>
    <td class="num">${fmtInt(p.pop)}</td>
    <td class="num">${fmtPct(share, 1)}</td>
    <td class="num">${fmtInt(p.density)}</td>
  </tr>`;
}

export function provincesView(state) {
  const q = (state.q ?? "").toLowerCase();
  const region = state.region ?? "Semua";
  const sort = state.sort ?? "pop";
  let list = PROVINCES.filter((p) =>
    (region === "Semua" || p.region === region) &&
    (p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
  const sorters = {
    pop: (a, b) => b.pop - a.pop,
    density: (a, b) => b.density - a.density,
    area: (a, b) => b.area - a.area,
    name: (a, b) => a.name.localeCompare(b.name, "id"),
  };
  list = [...list].sort(sorters[sort] ?? sorters.pop);
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const chart = hbarChart(
    top10.map((p) => ({ label: p.name, value: p.pop / 1e6 })),
    { format: (v) => fmtDec(v, 1) + " jt", title: "Sepuluh provinsi berpenduduk terbanyak, pertengahan 2024 (juta jiwa)", labelW: 150 },
  );
  const regionOptions = REGIONS.map((r) => `<option value="${r}"${r === region ? " selected" : ""}>${r}</option>`).join("");
  const sortOptions = [
    ["pop", "Penduduk terbanyak"], ["density", "Terpadat"], ["area", "Terluas"], ["name", "Nama A-Z"],
  ].map(([v, t]) => `<option value="${v}"${v === sort ? " selected" : ""}>${t}</option>`).join("");
  return `
  <section class="page-head">
    <p class="kicker">Provinsi &middot; Provinces</p>
    <h1>38 provinsi, satu tabel</h1>
    <p class="lede">Cari provinsi atau ibu kota, saring menurut pulau, urutkan menurut penduduk, kepadatan, atau luas. Klik nama provinsi untuk halamannya. Angka penduduk: estimasi BPS pertengahan 2024.</p>
  </section>
  <article class="panel">
    <h2>Sepuluh provinsi berpenduduk terbanyak (juta jiwa)</h2>
    ${chart}
    ${sourceNote("BPS, Proyeksi Penduduk 2020-2050 (estimasi pertengahan 2024)")}
  </article>
  <form class="controls" id="province-controls">
    <label>Cari <input type="search" id="q" value="${state.q ?? ""}" placeholder="mis. Bandung, Papua, Bali" autocomplete="off"></label>
    <label>Pulau <select id="region">${regionOptions}</select></label>
    <label>Urutkan <select id="sort">${sortOptions}</select></label>
    <span class="count">${list.length} dari 38 provinsi</span>
  </form>
  <div class="table-wrap">
  <table class="data">
    <thead><tr><th>#</th><th>Provinsi</th><th>Ibu kota</th><th>Pulau</th><th class="num">Penduduk</th><th class="num">Pangsa</th><th class="num">Kepadatan/km&sup2;</th></tr></thead>
    <tbody>${list.map((p, i) => provinceRow(p, i + 1)).join("") || `<tr><td colspan="7" class="empty">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>`}</tbody>
  </table>
  </div>
  ${sourceNote("BPS, estimasi pertengahan 2024. Total 38 provinsi: " + fmtInt(PROVINCE_TOTAL_2024) + " jiwa.")}`;
}

export function provinceView(code) {
  const p = PROVINCES.find((x) => x.code === code);
  if (!p) return `<section class="page-head"><h1>Provinsi tidak ditemukan</h1><p><a href="#/provinsi">Kembali ke daftar provinsi</a></p></section>`;
  const byPop = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  const byDensity = [...PROVINCES].sort((a, b) => b.density - a.density);
  const byArea = [...PROVINCES].sort((a, b) => b.area - a.area);
  const share = (p.pop / PROVINCE_TOTAL_2024) * 100;
  const biggest = byPop[0];
  const thirdBar = p.code === biggest.code
    ? { label: `Provinsi terkecil (${byPop[byPop.length - 1].name})`, value: byPop[byPop.length - 1].pop / 1e6 }
    : { label: `Provinsi terbesar (${biggest.name})`, value: biggest.pop / 1e6 };
  const compare = hbarChart(
    [
      { label: p.name, value: p.pop / 1e6 },
      { label: "Rata-rata provinsi", value: PROVINCE_TOTAL_2024 / 38 / 1e6 },
      thirdBar,
    ],
    { format: (v) => fmtDec(v, 1) + " jt", title: `Penduduk ${p.name} dibandingkan rata-rata provinsi dan ${p.code === biggest.code ? "provinsi terkecil" : "provinsi terbesar"} (juta jiwa)`, labelW: 210 },
  );
  return `
  <section class="page-head">
    <p class="kicker"><a href="#/provinsi">&larr; Semua provinsi</a> &middot; ${p.region}</p>
    <h1>${p.name}</h1>
    <p class="lede">Ibu kota ${p.capital}. ${p.cities} kota dan ${p.regencies} kabupaten.</p>
  </section>
  <section class="kpi-grid four">
    ${kpiCard("Penduduk (2024)", "Population", fmtInt(p.pop), " jiwa", "", `Peringkat ${byPop.indexOf(p) + 1} dari 38 provinsi.`)}
    ${kpiCard("Pangsa nasional", "Share", fmtPct(share, 1), "", "", "Dari total 281,60 juta jiwa.")}
    ${kpiCard("Luas wilayah", "Area", fmtInt(p.area), " km&sup2;", "", `Peringkat ${byArea.indexOf(p) + 1} dari 38.`)}
    ${kpiCard("Kepadatan", "Density", fmtInt(p.density), " jiwa/km&sup2;", "", `Peringkat ${byDensity.indexOf(p) + 1} dari 38.`)}
  </section>
  <article class="panel">
    <h2>Seberapa besar ${p.name}? (juta jiwa)</h2>
    ${compare}
    ${sourceNote("BPS, estimasi pertengahan 2024")}
  </article>
  <p class="next-links"><a href="#/bandingkan?a=${p.code}">Bandingkan ${p.name} dengan provinsi lain &rarr;</a></p>`;
}

export function compareView(state) {
  const a = PROVINCES.find((p) => p.code === state.a) ?? PROVINCES.find((p) => p.code === "32");
  const b = PROVINCES.find((p) => p.code === state.b) ?? PROVINCES.find((p) => p.code === "35");
  const options = (sel) => PROVINCES.map((p) => `<option value="${p.code}"${p.code === sel ? " selected" : ""}>${p.name}</option>`).join("");
  const rows = [
    ["Penduduk (jiwa)", fmtInt(a.pop), fmtInt(b.pop)],
    ["Pangsa nasional", fmtPct((a.pop / PROVINCE_TOTAL_2024) * 100, 1), fmtPct((b.pop / PROVINCE_TOTAL_2024) * 100, 1)],
    ["Luas (km&sup2;)", fmtInt(a.area), fmtInt(b.area)],
    ["Kepadatan (jiwa/km&sup2;)", fmtInt(a.density), fmtInt(b.density)],
    ["Ibu kota", a.capital, b.capital],
    ["Pulau", a.region, b.region],
    ["Kota / kabupaten", `${a.cities} / ${a.regencies}`, `${b.cities} / ${b.regencies}`],
  ];
  const chart = hbarChart(
    [
      { label: a.name, value: a.pop / 1e6 },
      { label: b.name, value: b.pop / 1e6 },
    ],
    { format: (v) => fmtDec(v, 1) + " jt", title: "Perbandingan jumlah penduduk (juta jiwa)", labelW: 150 },
  );
  return `
  <section class="page-head">
    <p class="kicker">Bandingkan &middot; Compare</p>
    <h1>Dua provinsi, berdampingan</h1>
    <p class="lede">Pilih dua provinsi untuk membandingkan penduduk, luas, dan kepadatannya.</p>
  </section>
  <form class="controls" id="compare-controls">
    <label>Provinsi A <select id="cmp-a">${options(a.code)}</select></label>
    <label>Provinsi B <select id="cmp-b">${options(b.code)}</select></label>
  </form>
  <article class="panel">
    <h2>${a.name} vs ${b.name}</h2>
    ${chart}
    <div class="table-wrap">
    <table class="data">
      <thead><tr><th>Indikator</th><th>${a.name}</th><th>${b.name}</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join("")}</tbody>
    </table>
    </div>
    ${sourceNote("BPS, estimasi pertengahan 2024")}
  </article>`;
}

export function sourcesView() {
  const rows = SOURCES.map((s) => `<tr><td>${s.figure}</td><td>${s.source}</td><td class="num">${s.year}</td></tr>`).join("");
  return `
  <section class="page-head">
    <p class="kicker">Sumber & metode &middot; Sources & method</p>
    <h1>Setiap angka ada sumbernya</h1>
    <p class="lede">AngkaNusa adalah situs baca-saja: semua angka disalin dari rilis resmi Badan Pusat Statistik (BPS) dan ditampilkan apa adanya, dengan tahun rilisnya. Tidak ada angka yang dihitung sendiri di luar pangsa dan peringkat yang diturunkan langsung dari tabel provinsi.</p>
  </section>
  <div class="table-wrap">
  <table class="data">
    <thead><tr><th>Angka di situs ini</th><th>Sumber</th><th class="num">Tahun</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  </div>
  <article class="panel">
    <h2>Catatan metode</h2>
    <ul class="notes">
      <li>Angka penduduk provinsi adalah <strong>estimasi pertengahan 2024</strong> dari Proyeksi Penduduk Indonesia 2020-2050 (hasil Sensus Penduduk 2020), bukan hasil sensus baru. Jumlahnya 281,60 juta jiwa.</li>
      <li>Angka nasional terbaru memakai <strong>SUPAS 2025</strong> (284,67 juta jiwa) untuk penduduk, dan rilis BPS 2025-2026 untuk ekonomi dan IPM. Tahun setiap angka tertulis di kartunya.</li>
      <li>Format angka mengikuti kebiasaan Indonesia: titik untuk ribuan, koma untuk desimal (mis. 5,11%).</li>
      <li>Situs ini bukan situs resmi pemerintah dan tidak berafiliasi dengan BPS. Untuk data resmi terbaru, kunjungi bps.go.id.</li>
    </ul>
  </article>`;
}
