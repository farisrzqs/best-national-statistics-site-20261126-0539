// AngkaNusa data: every figure on the site lives here, with its source.
// National indicators: BPS (Badan Pusat Statistik) releases.
// Provincial populations: SP2020 census counts (BPS, 30 Sep 2020) plus
// BPS mid-2024 and mid-2025 estimates (Proyeksi Penduduk Indonesia
// 2020-2050, hasil SP2020; Statistik Indonesia 2025, tabel 3.1.1).
// Provincial HDI (IPM): BPS, Indeks Pembangunan Manusia 2024
// (publikasi Mei 2025), series 2020-2024.

export const NATIONAL = {
  // SUPAS 2025 (Survei Penduduk Antar Sensus), BPS, released 5 May 2026.
  population2025: 284_670_000,
  population2025Label: "284,67 juta",
  growthRate2025: 1.08, // % per year, last five years (SUPAS 2025)
  sexRatio2025: 102, // men per 100 women (SUPAS 2025)
  dependencyRatio2025: 45.05, // non-productive per 100 productive (SUPAS 2025)
  // Census and survey counts, in millions (BPS).
  populationHistory: [
    { year: 2010, label: "SP2010", value: 237.64 },
    { year: 2015, label: "SUPAS 2015", value: 255.18 },
    { year: 2020, label: "SP2020", value: 270.20 },
    { year: 2025, label: "SUPAS 2025", value: 284.67 },
  ],
  // Age structure, SUPAS 2025 (BPS).
  ageGroups2025: [
    { label: "0-14 tahun", en: "ages 0-14", pct: 23.44 },
    { label: "15-64 tahun (produktif)", en: "ages 15-64", pct: 68.94 },
    { label: "65 tahun ke atas", en: "ages 65+", pct: 7.62 },
  ],
  // Generations, SUPAS 2025 (BPS).
  generations2025: [
    { label: "Post Gen Z (lahir 2013+)", pct: 19.65 },
    { label: "Gen Z (1997-2012)", pct: 24.93 },
    { label: "Milenial (1981-1996)", pct: 24.34 },
    { label: "Gen X (1965-1980)", pct: 19.70 },
    { label: "Baby Boomer (1945-1964)", pct: 10.31 },
    { label: "Pre-Boomer (sebelum 1945)", pct: 1.07 },
  ],
  // Population by island group, mid-2025 estimates (BPS). Total 284,44 juta.
  islands2025: [
    { label: "Jawa", value: 158.08 },
    { label: "Sumatera", value: 62.26 },
    { label: "Sulawesi", value: 21.04 },
    { label: "Kalimantan", value: 17.95 },
    { label: "Bali & Nusa Tenggara", value: 15.94 },
    { label: "Papua", value: 5.82 },
    { label: "Maluku", value: 3.34 },
  ],
  // Real GDP growth, % year on year (BPS).
  gdpGrowth: [
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.70 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
    { year: 2025, value: 5.11 },
  ],
  // GDP at current prices (BPS).
  gdpNominal: [
    { year: 2024, trillionRp: 22139.0, perCapitaRp: 78.6, perCapitaUsd: 4960.3 },
    { year: 2025, trillionRp: 23821.1, perCapitaRp: 83.7, perCapitaUsd: 5083.4 },
  ],
  // CPI inflation, December year on year, % (BPS).
  inflation: [
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],
  // Open unemployment rate (TPT), August, % (BPS Sakernas).
  unemployment: [
    { year: 2019, value: 5.23 },
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
    { year: 2025, value: 4.85 },
  ],
  labour2024: { unemployedMillions: 7.47, labourForceMillions: 152.11 },
  // Poverty headcount, % of population (BPS Susenas).
  poverty: [
    { period: "Mar 2023", value: 9.36 },
    { period: "Mar 2024", value: 9.03 },
    { period: "Sep 2024", value: 8.57 },
    { period: "Mar 2025", value: 8.47 },
    { period: "Sep 2025", value: 8.25 },
  ],
  povertyLineSep2024: 595242, // Rp per capita per month (BPS)
  // Gini ratio of expenditure (BPS Susenas).
  gini: [
    { period: "Sep 2024", value: 0.381 },
    { period: "Mar 2025", value: 0.375 },
    { period: "Sep 2025", value: 0.363 },
  ],
  // Human Development Index (IPM, BPS).
  hdi: [
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
    { year: 2025, value: 75.90 },
    { year: 2026, value: 76.59 },
  ],
  lifeExpectancy2026: 74.68, // years at birth (BPS IPM 2026)
  expectedSchooling2026: 13.34, // years (BPS IPM 2026)
};

// 38 provinces.
// pop: BPS mid-2025 estimate (headline figure). pop2024: mid-2024 estimate.
// pop2020: SP2020 census count (30 Sep 2020); null for the six Papua-region
// provinces, whose boundaries changed in 2022, so no like-for-like census
// count exists. density: mid-2025 population per km2 (pop / area, rounded).
// ipm: Human Development Index 2024 (BPS). ipmSeries: [year, value] pairs,
// 2020-2024 (2022-2024 for the six Papua-region provinces).
// Area: km2. Cities/regencies: second-level divisions.
export const PROVINCES = [
  { code: "11", name: "Aceh", capital: "Banda Aceh", region: "Sumatera", area: 56835, pop: 5626000, pop2024: 5554800, pop2020: 5274871, density: 99, cities: 5, regencies: 18, ipm: 75.36, ipmSeries: [[2020, 73.29], [2021, 73.48], [2022, 74.11], [2023, 74.70], [2024, 75.36]] },
  { code: "12", name: "Sumatera Utara", capital: "Medan", region: "Sumatera", area: 72461, pop: 15785800, pop2024: 15588500, pop2020: 14799361, density: 218, cities: 8, regencies: 25, ipm: 75.76, ipmSeries: [[2020, 73.62], [2021, 73.84], [2022, 74.51], [2023, 75.13], [2024, 75.76]] },
  { code: "13", name: "Sumatera Barat", capital: "Padang", region: "Sumatera", area: 42120, pop: 5914300, pop2024: 5836200, pop2020: 5534472, density: 140, cities: 7, regencies: 12, ipm: 76.43, ipmSeries: [[2020, 74.29], [2021, 74.56], [2022, 75.16], [2023, 75.64], [2024, 76.43]] },
  { code: "14", name: "Riau", capital: "Pekanbaru", region: "Sumatera", area: 89936, pop: 6811200, pop2024: 6728100, pop2020: 6394087, density: 76, cities: 2, regencies: 10, ipm: 75.67, ipmSeries: [[2020, 73.67], [2021, 73.89], [2022, 74.45], [2023, 74.95], [2024, 75.67]] },
  { code: "15", name: "Jambi", capital: "Jambi", region: "Sumatera", area: 49027, pop: 3768500, pop2024: 3724300, pop2020: 3548228, density: 77, cities: 2, regencies: 9, ipm: 74.36, ipmSeries: [[2020, 72.29], [2021, 72.62], [2022, 73.11], [2023, 73.73], [2024, 74.36]] },
  { code: "16", name: "Sumatera Selatan", capital: "Palembang", region: "Sumatera", area: 86772, pop: 8928500, pop2024: 8837300, pop2020: 8467432, density: 103, cities: 4, regencies: 13, ipm: 73.84, ipmSeries: [[2020, 71.62], [2021, 71.83], [2022, 72.48], [2023, 73.18], [2024, 73.84]] },
  { code: "17", name: "Bengkulu", capital: "Bengkulu", region: "Sumatera", area: 20128, pop: 2138000, pop2024: 2112200, pop2020: 2010670, density: 106, cities: 1, regencies: 9, ipm: 74.91, ipmSeries: [[2020, 72.93], [2021, 73.16], [2022, 73.68], [2023, 74.30], [2024, 74.91]] },
  { code: "18", name: "Lampung", capital: "Bandar Lampung", region: "Sumatera", area: 33570, pop: 9522900, pop2024: 9419600, pop2020: 9007848, density: 284, cities: 2, regencies: 13, ipm: 73.13, ipmSeries: [[2020, 71.04], [2021, 71.25], [2022, 71.79], [2023, 72.48], [2024, 73.13]] },
  { code: "19", name: "Kepulauan Bangka Belitung", capital: "Pangkal Pinang", region: "Sumatera", area: 16690, pop: 1550800, pop2024: 1531500, pop2020: 1455678, density: 93, cities: 1, regencies: 6, ipm: 74.55, ipmSeries: [[2020, 72.74], [2021, 72.96], [2022, 73.50], [2023, 74.09], [2024, 74.55]] },
  { code: "21", name: "Kepulauan Riau", capital: "Tanjung Pinang", region: "Sumatera", area: 8270, pop: 2213500, pop2024: 2183300, pop2020: 2064564, density: 268, cities: 2, regencies: 5, ipm: 79.89, ipmSeries: [[2020, 77.69], [2021, 77.87], [2022, 78.48], [2023, 79.08], [2024, 79.89]] },
  { code: "31", name: "DKI Jakarta", capital: "Jakarta Pusat", region: "Jawa", area: 661, pop: 10678000, pop2024: 10684900, pop2020: 10562088, density: 16154, cities: 5, regencies: 1, ipm: 84.15, ipmSeries: [[2020, 81.92], [2021, 82.25], [2022, 82.77], [2023, 83.55], [2024, 84.15]] },
  { code: "32", name: "Jawa Barat", capital: "Bandung", region: "Jawa", area: 37045, pop: 50759000, pop2024: 50345200, pop2020: 48274162, density: 1370, cities: 9, regencies: 18, ipm: 74.92, ipmSeries: [[2020, 72.61], [2021, 72.96], [2022, 73.63], [2023, 74.24], [2024, 74.92]] },
  { code: "33", name: "Jawa Tengah", capital: "Semarang", region: "Jawa", area: 34337, pop: 38233900, pop2024: 37892300, pop2020: 36516035, density: 1113, cities: 6, regencies: 29, ipm: 73.87, ipmSeries: [[2020, 71.88], [2021, 72.17], [2022, 72.80], [2023, 73.39], [2024, 73.87]] },
  { code: "34", name: "DI Yogyakarta", capital: "Yogyakarta", region: "Jawa", area: 3171, pop: 3781500, pop2024: 3759500, pop2020: 3668719, density: 1193, cities: 1, regencies: 4, ipm: 81.62, ipmSeries: [[2020, 79.95], [2021, 80.22], [2022, 80.65], [2023, 81.09], [2024, 81.62]] },
  { code: "35", name: "Jawa Timur", capital: "Surabaya", region: "Jawa", area: 48037, pop: 42089300, pop2024: 41814500, pop2020: 40665696, density: 876, cities: 9, regencies: 29, ipm: 75.35, ipmSeries: [[2020, 73.04], [2021, 73.48], [2022, 74.05], [2023, 74.65], [2024, 75.35]] },
  { code: "36", name: "Banten", capital: "Serang", region: "Jawa", area: 9353, pop: 12537400, pop2024: 12431400, pop2020: 11904562, density: 1340, cities: 4, regencies: 4, ipm: 76.35, ipmSeries: [[2020, 74.41], [2021, 74.68], [2022, 75.25], [2023, 75.77], [2024, 76.35]] },
  { code: "51", name: "Bali", capital: "Denpasar", region: "Bali & Nusa Tenggara", area: 5590, pop: 4461300, pop2024: 4433300, pop2020: 4317404, density: 798, cities: 1, regencies: 8, ipm: 78.63, ipmSeries: [[2020, 76.52], [2021, 76.69], [2022, 77.40], [2023, 78.01], [2024, 78.63]] },
  { code: "52", name: "Nusa Tenggara Barat", capital: "Mataram", region: "Bali & Nusa Tenggara", area: 19676, pop: 5731100, pop2024: 5646000, pop2020: 5320092, density: 291, cities: 2, regencies: 8, ipm: 73.10, ipmSeries: [[2020, 70.46], [2021, 70.86], [2022, 71.65], [2023, 72.37], [2024, 73.10]] },
  { code: "53", name: "Nusa Tenggara Timur", capital: "Kupang", region: "Bali & Nusa Tenggara", area: 46447, pop: 5742600, pop2024: 5656000, pop2020: 5325566, density: 124, cities: 1, regencies: 21, ipm: 69.14, ipmSeries: [[2020, 66.93], [2021, 67.02], [2022, 67.63], [2023, 68.40], [2024, 69.14]] },
  { code: "61", name: "Kalimantan Barat", capital: "Pontianak", region: "Kalimantan", area: 147037, pop: 5766000, pop2024: 5695500, pop2020: 5414390, density: 39, cities: 2, regencies: 12, ipm: 71.19, ipmSeries: [[2020, 68.76], [2021, 68.99], [2022, 69.71], [2023, 70.47], [2024, 71.19]] },
  { code: "62", name: "Kalimantan Tengah", capital: "Palangka Raya", region: "Kalimantan", area: 153444, pop: 2845000, pop2024: 2809700, pop2020: 2669969, density: 19, cities: 1, regencies: 13, ipm: 74.28, ipmSeries: [[2020, 72.62], [2021, 72.81], [2022, 73.17], [2023, 73.73], [2024, 74.28]] },
  { code: "63", name: "Kalimantan Selatan", capital: "Banjarbaru", region: "Kalimantan", area: 37135, pop: 4323300, pop2024: 4273400, pop2020: 4073584, density: 116, cities: 2, regencies: 11, ipm: 75.19, ipmSeries: [[2020, 73.09], [2021, 73.45], [2022, 74.00], [2023, 74.66], [2024, 75.19]] },
  { code: "64", name: "Kalimantan Timur", capital: "Samarinda", region: "Kalimantan", area: 126981, pop: 4267600, pop2024: 4045900, pop2020: 3766039, density: 34, cities: 3, regencies: 7, ipm: 78.79, ipmSeries: [[2020, 75.94], [2021, 76.60], [2022, 77.36], [2023, 78.20], [2024, 78.79]] },
  { code: "65", name: "Kalimantan Utara", capital: "Tanjung Selor", region: "Kalimantan", area: 70101, pop: 749400, pop2024: 739800, pop2020: 701814, density: 11, cities: 1, regencies: 4, ipm: 73.41, ipmSeries: [[2020, 71.00], [2021, 71.57], [2022, 72.21], [2023, 72.88], [2024, 73.41]] },
  { code: "71", name: "Sulawesi Utara", capital: "Manado", region: "Sulawesi", area: 14500, pop: 2721400, pop2024: 2701800, pop2020: 2621923, density: 188, cities: 4, regencies: 11, ipm: 75.68, ipmSeries: [[2020, 73.67], [2021, 74.03], [2022, 74.52], [2023, 75.04], [2024, 75.68]] },
  { code: "72", name: "Sulawesi Tengah", capital: "Palu", region: "Sulawesi", area: 61606, pop: 3156100, pop2024: 3121800, pop2020: 2985734, density: 51, cities: 1, regencies: 12, ipm: 72.24, ipmSeries: [[2020, 70.31], [2021, 70.54], [2022, 71.01], [2023, 71.66], [2024, 72.24]] },
  { code: "73", name: "Sulawesi Selatan", capital: "Makassar", region: "Sulawesi", area: 45331, pop: 9563100, pop2024: 9463400, pop2020: 9073509, density: 211, cities: 3, regencies: 21, ipm: 75.18, ipmSeries: [[2020, 73.08], [2021, 73.38], [2022, 73.96], [2023, 74.60], [2024, 75.18]] },
  { code: "74", name: "Sulawesi Tenggara", capital: "Kendari", region: "Sulawesi", area: 36160, pop: 2836700, pop2024: 2793100, pop2020: 2624875, density: 78, cities: 2, regencies: 15, ipm: 73.62, ipmSeries: [[2020, 71.61], [2021, 71.82], [2022, 72.38], [2023, 72.94], [2024, 73.62]] },
  { code: "75", name: "Gorontalo", capital: "Gorontalo", region: "Sulawesi", area: 12025, pop: 1242200, pop2024: 1227800, pop2020: 1171681, density: 103, cities: 1, regencies: 5, ipm: 72.01, ipmSeries: [[2020, 69.51], [2021, 69.82], [2022, 70.62], [2023, 71.25], [2024, 72.01]] },
  { code: "76", name: "Sulawesi Barat", capital: "Mamuju", region: "Sulawesi", area: 16595, pop: 1525300, pop2024: 1503200, pop2020: 1419229, density: 92, cities: 0, regencies: 6, ipm: 70.46, ipmSeries: [[2020, 68.40], [2021, 68.64], [2022, 69.19], [2023, 69.80], [2024, 70.46]] },
  { code: "81", name: "Maluku", capital: "Ambon", region: "Maluku", area: 46158, pop: 1970600, pop2024: 1945600, pop2020: 1848923, density: 43, cities: 2, regencies: 9, ipm: 73.40, ipmSeries: [[2020, 71.34], [2021, 71.55], [2022, 72.04], [2023, 72.75], [2024, 73.40]] },
  { code: "82", name: "Maluku Utara", capital: "Sofifi", region: "Maluku", area: 32999, pop: 1373800, pop2024: 1355600, pop2020: 1282937, density: 42, cities: 2, regencies: 8, ipm: 71.84, ipmSeries: [[2020, 69.30], [2021, 69.56], [2022, 70.26], [2023, 70.98], [2024, 71.84]] },
  { code: "91", name: "Papua", capital: "Jayapura", region: "Papua", area: 82681, pop: 1073600, pop2024: 1060600, pop2020: null, density: 13, cities: 1, regencies: 8, ipm: 73.83, ipmSeries: [[2022, 72.57], [2023, 73.23], [2024, 73.83]] },
  { code: "92", name: "Papua Barat", capital: "Manokwari", region: "Papua", area: 60275, pop: 587600, pop2024: 578700, pop2020: null, density: 10, cities: 0, regencies: 7, ipm: 67.69, ipmSeries: [[2022, 66.03], [2023, 66.84], [2024, 67.69]] },
  { code: "93", name: "Papua Selatan", capital: "Merauke", region: "Papua", area: 117849, pop: 549700, pop2024: 542100, pop2020: null, density: 5, cities: 0, regencies: 4, ipm: 68.86, ipmSeries: [[2022, 67.39], [2023, 68.24], [2024, 68.86]] },
  { code: "94", name: "Papua Tengah", capital: "Nabire", region: "Papua", area: 61073, pop: 1492300, pop2024: 1472900, pop2020: null, density: 24, cities: 0, regencies: 8, ipm: 60.25, ipmSeries: [[2022, 58.76], [2023, 59.44], [2024, 60.25]] },
  { code: "95", name: "Papua Pegunungan", capital: "Jayawijaya", region: "Papua", area: 51213, pop: 1484900, pop2024: 1467000, pop2020: null, density: 29, cities: 0, regencies: 8, ipm: 54.43, ipmSeries: [[2022, 52.69], [2023, 53.45], [2024, 54.43]] },
  { code: "96", name: "Papua Barat Daya", capital: "Sorong", region: "Papua", area: 39123, pop: 636400, pop2024: 627100, pop2020: null, density: 16, cities: 1, regencies: 5, ipm: 69.65, ipmSeries: [[2022, 68.60], [2023, 69.07], [2024, 69.65]] },
];

export const PROVINCE_TOTAL_2024 = PROVINCES.reduce((sum, p) => sum + p.pop2024, 0);
export const PROVINCE_TOTAL_2025 = PROVINCES.reduce((sum, p) => sum + p.pop, 0);

export const REGIONS = ["Semua", "Sumatera", "Jawa", "Bali & Nusa Tenggara", "Kalimantan", "Sulawesi", "Maluku", "Papua"];

export const SOURCES = [
  { figure: "Jumlah penduduk 284,67 juta; laju pertumbuhan 1,08%; rasio ketergantungan 45,05; struktur umur & generasi", source: "BPS, Survei Penduduk Antar Sensus (SUPAS) 2025", year: "2025" },
  { figure: "Penduduk per provinsi estimasi pertengahan 2025 (angka utama) dan pertengahan 2024; penduduk menurut pulau 2025", source: "BPS, Statistik Indonesia 2025 (tabel 3.1.1) & Proyeksi Penduduk Indonesia 2020-2050 (hasil SP2020)", year: "2024-2025" },
  { figure: "Penduduk per provinsi hasil Sensus Penduduk 2020 (32 provinsi berbatas sama)", source: "BPS, Hasil Sensus Penduduk 2020 (30 September 2020)", year: "2020" },
  { figure: "Indeks Pembangunan Manusia per provinsi 2020-2024", source: "BPS, Indeks Pembangunan Manusia 2024 (publikasi Mei 2025)", year: "2020-2024" },
  { figure: "Pertumbuhan ekonomi 2019-2025; PDB & PDB per kapita 2024-2025", source: "BPS, Berita Resmi Statistik Pertumbuhan Ekonomi", year: "2024-2025" },
  { figure: "Inflasi Desember (yoy) 2020-2024", source: "BPS, Berita Resmi Statistik Perkembangan Indeks Harga Konsumen", year: "2020-2024" },
  { figure: "Tingkat Pengangguran Terbuka Agustus 2019-2025; angkatan kerja 152,11 juta", source: "BPS, Sakernas (Survei Angkatan Kerja Nasional)", year: "2019-2025" },
  { figure: "Kemiskinan Mar 2023-Sep 2025; garis kemiskinan Rp595.242 (Sep 2024)", source: "BPS, Susenas (Survei Sosial Ekonomi Nasional)", year: "2023-2025" },
  { figure: "Gini ratio Sep 2024-Sep 2025", source: "BPS, Susenas", year: "2024-2025" },
  { figure: "IPM 2023-2026; umur harapan hidup 74,68 tahun; harapan lama sekolah 13,34 tahun", source: "BPS, Berita Resmi Statistik Indeks Pembangunan Manusia", year: "2023-2026" },
];
