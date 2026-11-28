// AngkaNusa views: one function per page, each returns HTML for <main>.
// Every figure carries its source and year under the chart or card.

import { NATIONAL as N, PROVINCES, PROVINCE_TOTAL_2025, REGIONS, SOURCES } from "./data.js";
import { barChart, lineChart, hbarChart, sparkline, shareBar, tileMap, fmtInt, fmtDec, fmtPct, COLORS } from "./charts.js";

function sourceNote(text) {
  return `<p class="source">Sumber: ${text}</p>`;
}

// Tile-grid positions: one square per province, roughly where it sits on
// the map (Sumatera top-left, Papua far right). [column, row]
const TILE_POS = {
  "11": [0, 0], "12": [1, 1], "13": [0, 2], "14": [2, 1], "15": [1, 2],
  "16": [1, 3], "17": [0, 3], "18": [1, 4], "19": [3, 2], "21": [3, 1],
  "31": [3, 5], "32": [3, 6], "33": [4, 5], "34": [4, 6], "35": [5, 5], "36": [2, 5],
  "51": [6, 6], "52": [7, 6], "53": [8, 6],
  "61": [4, 2], "62": [5, 3], "63": [5, 4], "64": [6, 3], "65": [6, 2],
  "71": [9, 2], "72": [8, 2], "73": [7, 4], "74": [8, 4], "75": [8, 3], "76": [7, 3],
  "81": [9, 4], "82": [9, 3],
  "91": [11, 3], "92": [10, 4], "93": [12, 5], "94": [11, 4], "95": [12, 4], "96": [10, 3],
};

function ipmTileMap() {
  return tileMap(
    PROVINCES.map((p) => ({
      code: p.code, label: p.name, value: p.ipm,
      x: TILE_POS[p.code][0], y: TILE_POS[p.code][1],
      href: `#/provinsi/${p.code}`,
    })),
    {
      title: "Peta petak Indeks Pembangunan Manusia 2024 per provinsi",
      format: (v) => "IPM " + fmtDec(v),
      short: (v) => fmtDec(v, 0),
      lowLabel: "IPM rendah (54,43)",
      highLabel: "IPM tinggi (84,15)",
    },
  );
}

function growthPct(p) {
  return p.pop2020 ? ((p.pop - p.pop2020) / p.pop2020) * 100 : null;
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
    N.islands2025.map((d) => ({ label: d.label, value: d.value })),
    { format: (v) => fmtDec(v, 2) + " jt", title: "Penduduk menurut pulau, pertengahan 2025 (juta jiwa)" },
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
      <p class="panel-sub">Penduduk menurut pulau, pertengahan 2025 (juta jiwa). Lebih dari separuh penduduk tinggal di Jawa.</p>
      ${islands}
      ${sourceNote("BPS, Statistik Indonesia 2025 (estimasi pertengahan 2025). Total 284,44 juta.")}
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
  <article class="panel">
    <h2>Pembangunan manusia per provinsi, 2024</h2>
    <p class="panel-sub">Peta petak: satu kotak untuk satu provinsi, disusun mengikuti letaknya di peta. Warna menunjukkan Indeks Pembangunan Manusia (IPM) 2024 &mdash; semakin gelap, semakin tinggi. Klik kotak untuk membuka halaman provinsi.</p>
    ${ipmTileMap()}
    <p>IPM tertinggi di DKI Jakarta (84,15) dan DI Yogyakarta (81,62); terendah di Papua Pegunungan (54,43) dan Papua Tengah (60,25). Rata-rata nasional 75,02.</p>
    ${sourceNote("BPS, Indeks Pembangunan Manusia 2024")}
    <p><a href="#/provinsi">Semua provinsi dalam tabel &rarr;</a></p>
  </article>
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
    N.islands2025.map((d) => ({ label: d.label, value: d.value })),
    { format: (v) => fmtDec(v, 2) + " jt", title: "Penduduk menurut pulau, pertengahan 2025 (juta jiwa)" },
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
    <h2>Persebaran antar pulau, pertengahan 2025 (juta jiwa)</h2>
    ${islands}
    ${sourceNote("BPS, Statistik Indonesia 2025 (estimasi pertengahan 2025). Total 284,44 juta.")}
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
  const share = (p.pop / PROVINCE_TOTAL_2025) * 100;
  const growth = growthPct(p);
  return `<tr>
    <td class="num">${rank}</td>
    <td><a href="#/provinsi/${p.code}">${p.name}</a></td>
    <td>${p.capital}</td>
    <td>${p.region}</td>
    <td class="num">${fmtInt(p.pop)}</td>
    <td class="num">${fmtPct(share, 1)}</td>
    <td class="num">${fmtInt(p.density)}</td>
    <td class="num">${fmtDec(p.ipm)}</td>
    <td class="num">${growth === null ? "&mdash;" : "+" + fmtPct(growth, 1)}</td>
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
    ipm: (a, b) => b.ipm - a.ipm,
    growth: (a, b) => (growthPct(b) ?? -Infinity) - (growthPct(a) ?? -Infinity),
    name: (a, b) => a.name.localeCompare(b.name, "id"),
  };
  list = [...list].sort(sorters[sort] ?? sorters.pop);
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const chart = hbarChart(
    top10.map((p) => ({ label: p.name, value: p.pop / 1e6 })),
    { format: (v) => fmtDec(v, 1) + " jt", title: "Sepuluh provinsi berpenduduk terbanyak, pertengahan 2025 (juta jiwa)", labelW: 150 },
  );
  const regionOptions = REGIONS.map((r) => `<option value="${r}"${r === region ? " selected" : ""}>${r}</option>`).join("");
  const sortOptions = [
    ["pop", "Penduduk terbanyak"], ["density", "Terpadat"], ["area", "Terluas"],
    ["ipm", "IPM tertinggi"], ["growth", "Tumbuh tercepat 2020-2025"], ["name", "Nama A-Z"],
  ].map(([v, t]) => `<option value="${v}"${v === sort ? " selected" : ""}>${t}</option>`).join("");
  return `
  <section class="page-head">
    <p class="kicker">Provinsi &middot; Provinces</p>
    <h1>38 provinsi, satu tabel</h1>
    <p class="lede">Cari provinsi atau ibu kota, saring menurut pulau, urutkan menurut penduduk, kepadatan, luas, IPM, atau pertumbuhan sejak Sensus 2020. Klik nama provinsi untuk halamannya. Angka penduduk: estimasi BPS pertengahan 2025.</p>
  </section>
  <article class="panel">
    <h2>Peta petak: IPM 2024 per provinsi</h2>
    <p class="panel-sub">Satu kotak untuk satu provinsi, disusun mengikuti letaknya di peta. Semakin gelap, semakin tinggi IPM-nya. Klik kotak untuk membuka halaman provinsi.</p>
    ${ipmTileMap()}
    ${sourceNote("BPS, Indeks Pembangunan Manusia 2024")}
  </article>
  <article class="panel">
    <h2>Sepuluh provinsi berpenduduk terbanyak (juta jiwa)</h2>
    ${chart}
    ${sourceNote("BPS, Statistik Indonesia 2025 (estimasi pertengahan 2025)")}
  </article>
  <form class="controls" id="province-controls">
    <label>Cari <input type="search" id="q" value="${state.q ?? ""}" placeholder="mis. Bandung, Papua, Bali" autocomplete="off"></label>
    <label>Pulau <select id="region">${regionOptions}</select></label>
    <label>Urutkan <select id="sort">${sortOptions}</select></label>
    <button type="button" class="btn" id="csv-download">Unduh CSV</button>
    <span class="count">${list.length} dari 38 provinsi</span>
  </form>
  <div class="table-wrap">
  <table class="data">
    <thead><tr><th>#</th><th>Provinsi</th><th>Ibu kota</th><th>Pulau</th><th class="num">Penduduk 2025</th><th class="num">Pangsa</th><th class="num">Kepadatan/km&sup2;</th><th class="num">IPM 2024</th><th class="num">Tumbuh 2020&ndash;2025</th></tr></thead>
    <tbody>${list.map((p, i) => provinceRow(p, i + 1)).join("") || `<tr><td colspan="9" class="empty">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>`}</tbody>
  </table>
  </div>
  ${sourceNote("Penduduk: BPS, estimasi pertengahan 2025 (total 38 provinsi: " + fmtInt(PROVINCE_TOTAL_2025) + " jiwa). IPM: BPS 2024. Pertumbuhan dihitung dari Sensus Penduduk 2020 ke estimasi 2025; provinsi di wilayah Papua berubah batas pada 2022 sehingga tidak dibandingkan (tanda &mdash;).")}`;
}

export function provinceView(code) {
  const p = PROVINCES.find((x) => x.code === code);
  if (!p) return `<section class="page-head"><h1>Provinsi tidak ditemukan</h1><p><a href="#/provinsi">Kembali ke daftar provinsi</a></p></section>`;
  const byPop = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  const byDensity = [...PROVINCES].sort((a, b) => b.density - a.density);
  const byArea = [...PROVINCES].sort((a, b) => b.area - a.area);
  const byIpm = [...PROVINCES].sort((a, b) => b.ipm - a.ipm);
  const share = (p.pop / PROVINCE_TOTAL_2025) * 100;
  const growth = growthPct(p);
  const biggest = byPop[0];
  const thirdBar = p.code === biggest.code
    ? { label: `Provinsi terkecil (${byPop[byPop.length - 1].name})`, value: byPop[byPop.length - 1].pop / 1e6 }
    : { label: `Provinsi terbesar (${biggest.name})`, value: biggest.pop / 1e6 };
  const compare = hbarChart(
    [
      { label: p.name, value: p.pop / 1e6 },
      { label: "Rata-rata provinsi", value: PROVINCE_TOTAL_2025 / 38 / 1e6 },
      thirdBar,
    ],
    { format: (v) => fmtDec(v, 1) + " jt", title: `Penduduk ${p.name} dibandingkan rata-rata provinsi dan ${p.code === biggest.code ? "provinsi terkecil" : "provinsi terbesar"} (juta jiwa)`, labelW: 210 },
  );
  const popSeries = p.pop2020
    ? [{ label: "2020", value: p.pop2020 / 1e6 }, { label: "2024", value: p.pop2024 / 1e6 }, { label: "2025", value: p.pop / 1e6 }]
    : [{ label: "2024", value: p.pop2024 / 1e6 }, { label: "2025", value: p.pop / 1e6 }];
  const popChart = barChart(popSeries, {
    format: (v) => fmtDec(v, 2) + " jt",
    title: "Penduduk " + p.name + " (juta jiwa)",
  });
  const ipmSpark = sparkline(p.ipmSeries.map((d) => d[1]), { color: COLORS.teal });
  const seriesNote = p.pop2020
    ? "Batang 2020 adalah hasil Sensus Penduduk 2020 (" + fmtInt(p.pop2020) + " jiwa); 2024 dan 2025 adalah estimasi BPS. Dari 2020 ke 2025 penduduk " + p.name + " bertambah " + fmtInt(p.pop - p.pop2020) + " jiwa (" + (growth >= 0 ? "+" : "") + fmtPct(growth, 1) + ")."
    : "Provinsi ini terbentuk dari pemekaran wilayah Papua pada 2022, jadi tidak ada angka Sensus 2020 dengan batas yang sama. Batang 2024 dan 2025 adalah estimasi BPS.";
  return `
  <section class="page-head">
    <p class="kicker"><a href="#/provinsi">&larr; Semua provinsi</a> &middot; ${p.region}</p>
    <h1>${p.name}</h1>
    <p class="lede">Ibu kota ${p.capital}. ${p.cities} kota dan ${p.regencies} kabupaten.</p>
  </section>
  <section class="kpi-grid four">
    ${kpiCard("Penduduk (2025)", "Population", fmtInt(p.pop), " jiwa", "", `Peringkat ${byPop.indexOf(p) + 1} dari 38 provinsi.`)}
    ${kpiCard("Pangsa nasional", "Share", fmtPct(share, 1), "", "", "Dari total 284,44 juta jiwa.")}
    ${kpiCard("IPM 2024", "HDI", fmtDec(p.ipm), "", ipmSpark, `Peringkat ${byIpm.indexOf(p) + 1} dari 38. Nasional 75,02.`)}
    ${kpiCard("Kepadatan", "Density", fmtInt(p.density), " jiwa/km&sup2;", "", `Peringkat ${byDensity.indexOf(p) + 1} dari 38. Luas ${fmtInt(p.area)} km&sup2; (peringkat ${byArea.indexOf(p) + 1}).`)}
  </section>
  <section class="cols">
    <article class="panel">
      <h2>Penduduk dari waktu ke waktu (juta jiwa)</h2>
      ${popChart}
      <p>${seriesNote}</p>
      ${sourceNote(p.pop2020 ? "BPS, Hasil Sensus Penduduk 2020; Statistik Indonesia 2025 (estimasi pertengahan 2024 & 2025)" : "BPS, Statistik Indonesia 2025 (estimasi pertengahan 2024 & 2025)")}
    </article>
    <article class="panel">
      <h2>Indeks Pembangunan Manusia ${p.ipmSeries[0][0]}-${p.ipmSeries[p.ipmSeries.length - 1][0]}</h2>
      ${lineChart(p.ipmSeries.map(([y, v]) => ({ label: String(y), value: v })), { format: (v) => fmtDec(v), title: "IPM " + p.name })}
      <p>IPM ${p.name} naik dari ${fmtDec(p.ipmSeries[0][1])} (${p.ipmSeries[0][0]}) menjadi ${fmtDec(p.ipm)} (2024). IPM menggabungkan umur harapan hidup, lama sekolah, dan pengeluaran per kapita.</p>
      ${sourceNote("BPS, Indeks Pembangunan Manusia 2024")}
    </article>
  </section>
  <article class="panel">
    <h2>Seberapa besar ${p.name}? (juta jiwa, 2025)</h2>
    ${compare}
    ${sourceNote("BPS, estimasi pertengahan 2025")}
  </article>
  <p class="next-links"><a href="#/bandingkan?a=${p.code}">Bandingkan ${p.name} dengan provinsi lain &rarr;</a></p>`;
}

export function compareView(state) {
  const a = PROVINCES.find((p) => p.code === state.a) ?? PROVINCES.find((p) => p.code === "32");
  const b = PROVINCES.find((p) => p.code === state.b) ?? PROVINCES.find((p) => p.code === "35");
  const options = (sel) => PROVINCES.map((p) => `<option value="${p.code}"${p.code === sel ? " selected" : ""}>${p.name}</option>`).join("");
  const ga = growthPct(a);
  const gb = growthPct(b);
  const rows = [
    ["Penduduk 2025 (jiwa)", fmtInt(a.pop), fmtInt(b.pop)],
    ["Pangsa nasional", fmtPct((a.pop / PROVINCE_TOTAL_2025) * 100, 1), fmtPct((b.pop / PROVINCE_TOTAL_2025) * 100, 1)],
    ["Tumbuh 2020-2025", ga === null ? "&mdash;" : "+" + fmtPct(ga, 1), gb === null ? "&mdash;" : "+" + fmtPct(gb, 1)],
    ["IPM 2024", fmtDec(a.ipm), fmtDec(b.ipm)],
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
    { format: (v) => fmtDec(v, 1) + " jt", title: "Perbandingan jumlah penduduk 2025 (juta jiwa)", labelW: 150 },
  );
  const ipmChart = hbarChart(
    [
      { label: a.name, value: a.ipm },
      { label: b.name, value: b.ipm },
      { label: "Indonesia", value: 75.02, color: COLORS.slate },
    ],
    { format: (v) => fmtDec(v), title: "Perbandingan IPM 2024", labelW: 150 },
  );
  const bigger = a.pop >= b.pop ? a : b;
  const smaller = a.pop >= b.pop ? b : a;
  const ratio = smaller.pop ? bigger.pop / smaller.pop : 0;
  const verdict = a.code === b.code
    ? "Kedua pilihan adalah provinsi yang sama. Pilih provinsi lain untuk membandingkan."
    : `Penduduk ${bigger.name} setara <strong>${fmtDec(ratio, 1)}&times;</strong> penduduk ${smaller.name}. IPM ${a.ipm >= b.ipm ? a.name : b.name} lebih tinggi (${fmtDec(Math.max(a.ipm, b.ipm))} berbanding ${fmtDec(Math.min(a.ipm, b.ipm))}).`;
  return `
  <section class="page-head">
    <p class="kicker">Bandingkan &middot; Compare</p>
    <h1>Dua provinsi, berdampingan</h1>
    <p class="lede">Pilih dua provinsi untuk membandingkan penduduk, pertumbuhan, IPM, luas, dan kepadatannya.</p>
  </section>
  <form class="controls" id="compare-controls">
    <label>Provinsi A <select id="cmp-a">${options(a.code)}</select></label>
    <label>Provinsi B <select id="cmp-b">${options(b.code)}</select></label>
  </form>
  <article class="panel">
    <h2>${a.name} vs ${b.name}</h2>
    <p class="verdict">${verdict}</p>
    ${chart}
    ${ipmChart}
    <div class="table-wrap">
    <table class="data">
      <thead><tr><th>Indikator</th><th>${a.name}</th><th>${b.name}</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join("")}</tbody>
    </table>
    </div>
    ${sourceNote("BPS: estimasi pertengahan 2025; Sensus Penduduk 2020; Indeks Pembangunan Manusia 2024")}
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
      <li>Angka penduduk provinsi yang ditampilkan adalah <strong>estimasi pertengahan 2025</strong> dari Proyeksi Penduduk Indonesia 2020-2050 (hasil Sensus Penduduk 2020), bukan hasil sensus baru. Jumlahnya 284,44 juta jiwa. Halaman tiap provinsi juga menunjukkan estimasi pertengahan 2024 dan hasil Sensus Penduduk 2020 agar pertumbuhannya terlihat.</li>
      <li>Enam provinsi di wilayah Papua (Papua, Papua Barat, Papua Selatan, Papua Tengah, Papua Pegunungan, Papua Barat Daya) berubah batas pada 2022 karena pemekaran, sehingga tidak ada angka Sensus 2020 dengan batas yang sama; pertumbuhan 2020-2025 untuk provinsi-provinsi itu tidak ditampilkan.</li>
      <li>IPM per provinsi memakai publikasi BPS <strong>Indeks Pembangunan Manusia 2024</strong> (Mei 2025), deret 2020-2024 (2022-2024 untuk enam provinsi Papua).</li>
      <li>Angka nasional terbaru memakai <strong>SUPAS 2025</strong> (284,67 juta jiwa) untuk penduduk, dan rilis BPS 2025-2026 untuk ekonomi dan IPM. Tahun setiap angka tertulis di kartunya.</li>
      <li>Kepadatan penduduk dihitung dari estimasi pertengahan 2025 dibagi luas wilayah, dibulatkan. Pangsa dan peringkat diturunkan langsung dari tabel provinsi. Tombol "Unduh CSV" menghasilkan tabel provinsi yang sama persis dengan yang tampil, lengkap dengan catatan sumber.</li>
      <li>Format angka mengikuti kebiasaan Indonesia: titik untuk ribuan, koma untuk desimal (mis. 5,11%).</li>
      <li>Situs ini bukan situs resmi pemerintah dan tidak berafiliasi dengan BPS. Untuk data resmi terbaru, kunjungi bps.go.id.</li>
    </ul>
  </article>`;
}
