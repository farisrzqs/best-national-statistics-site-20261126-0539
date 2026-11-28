// AngkaNusa data: every figure on the site lives here, with its source.
// National indicators: BPS (Badan Pusat Statistik) releases.
// Provincial populations: BPS official mid-2024 estimates
// (Proyeksi Penduduk Indonesia 2020-2050, hasil Sensus Penduduk 2020).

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
  // Population by island group, mid-2024 estimates (BPS).
  islands2024: [
    { label: "Jawa", value: 156.93 },
    { label: "Sumatera", value: 61.52 },
    { label: "Sulawesi", value: 20.81 },
    { label: "Kalimantan", value: 17.56 },
    { label: "Bali & Nusa Tenggara", value: 15.74 },
    { label: "Papua", value: 5.75 },
    { label: "Maluku", value: 3.30 },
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

// 38 provinces. Population and density: BPS official estimates, mid-2024.
// Area: km2. Cities/regencies: second-level divisions.
export const PROVINCES = [
  { code: "11", name: "Aceh", capital: "Banda Aceh", region: "Sumatera", area: 56835, pop: 5554800, density: 98, cities: 5, regencies: 18 },
  { code: "12", name: "Sumatera Utara", capital: "Medan", region: "Sumatera", area: 72461, pop: 15588500, density: 215, cities: 8, regencies: 25 },
  { code: "13", name: "Sumatera Barat", capital: "Padang", region: "Sumatera", area: 42120, pop: 5836200, density: 139, cities: 7, regencies: 12 },
  { code: "14", name: "Riau", capital: "Pekanbaru", region: "Sumatera", area: 89936, pop: 6728100, density: 75, cities: 2, regencies: 10 },
  { code: "15", name: "Jambi", capital: "Jambi", region: "Sumatera", area: 49027, pop: 3724300, density: 76, cities: 2, regencies: 9 },
  { code: "16", name: "Sumatera Selatan", capital: "Palembang", region: "Sumatera", area: 86772, pop: 8837300, density: 102, cities: 4, regencies: 13 },
  { code: "17", name: "Bengkulu", capital: "Bengkulu", region: "Sumatera", area: 20128, pop: 2112200, density: 105, cities: 1, regencies: 9 },
  { code: "18", name: "Lampung", capital: "Bandar Lampung", region: "Sumatera", area: 33570, pop: 9419600, density: 281, cities: 2, regencies: 13 },
  { code: "19", name: "Kepulauan Bangka Belitung", capital: "Pangkal Pinang", region: "Sumatera", area: 16690, pop: 1531500, density: 92, cities: 1, regencies: 6 },
  { code: "21", name: "Kepulauan Riau", capital: "Tanjung Pinang", region: "Sumatera", area: 8270, pop: 2183300, density: 264, cities: 2, regencies: 5 },
  { code: "31", name: "DKI Jakarta", capital: "Jakarta Pusat", region: "Jawa", area: 661, pop: 10684900, density: 16165, cities: 5, regencies: 1 },
  { code: "32", name: "Jawa Barat", capital: "Bandung", region: "Jawa", area: 37045, pop: 50345200, density: 1359, cities: 9, regencies: 18 },
  { code: "33", name: "Jawa Tengah", capital: "Semarang", region: "Jawa", area: 34337, pop: 37892300, density: 1104, cities: 6, regencies: 29 },
  { code: "34", name: "DI Yogyakarta", capital: "Yogyakarta", region: "Jawa", area: 3171, pop: 3759500, density: 1186, cities: 1, regencies: 4 },
  { code: "35", name: "Jawa Timur", capital: "Surabaya", region: "Jawa", area: 48037, pop: 41814500, density: 870, cities: 9, regencies: 29 },
  { code: "36", name: "Banten", capital: "Serang", region: "Jawa", area: 9353, pop: 12431400, density: 1329, cities: 4, regencies: 4 },
  { code: "51", name: "Bali", capital: "Denpasar", region: "Bali & Nusa Tenggara", area: 5590, pop: 4433300, density: 793, cities: 1, regencies: 8 },
  { code: "52", name: "Nusa Tenggara Barat", capital: "Mataram", region: "Bali & Nusa Tenggara", area: 19676, pop: 5646000, density: 287, cities: 2, regencies: 8 },
  { code: "53", name: "Nusa Tenggara Timur", capital: "Kupang", region: "Bali & Nusa Tenggara", area: 46447, pop: 5656000, density: 122, cities: 1, regencies: 21 },
  { code: "61", name: "Kalimantan Barat", capital: "Pontianak", region: "Kalimantan", area: 147037, pop: 5695500, density: 39, cities: 2, regencies: 12 },
  { code: "62", name: "Kalimantan Tengah", capital: "Palangka Raya", region: "Kalimantan", area: 153444, pop: 2809700, density: 18, cities: 1, regencies: 13 },
  { code: "63", name: "Kalimantan Selatan", capital: "Banjarbaru", region: "Kalimantan", area: 37135, pop: 4273400, density: 115, cities: 2, regencies: 11 },
  { code: "64", name: "Kalimantan Timur", capital: "Samarinda", region: "Kalimantan", area: 126981, pop: 4045900, density: 32, cities: 3, regencies: 7 },
  { code: "65", name: "Kalimantan Utara", capital: "Tanjung Selor", region: "Kalimantan", area: 70101, pop: 739800, density: 11, cities: 1, regencies: 4 },
  { code: "71", name: "Sulawesi Utara", capital: "Manado", region: "Sulawesi", area: 14500, pop: 2701800, density: 186, cities: 4, regencies: 11 },
  { code: "72", name: "Sulawesi Tengah", capital: "Palu", region: "Sulawesi", area: 61606, pop: 3121800, density: 51, cities: 1, regencies: 12 },
  { code: "73", name: "Sulawesi Selatan", capital: "Makassar", region: "Sulawesi", area: 45331, pop: 9463400, density: 209, cities: 3, regencies: 21 },
  { code: "74", name: "Sulawesi Tenggara", capital: "Kendari", region: "Sulawesi", area: 36160, pop: 2793100, density: 77, cities: 2, regencies: 15 },
  { code: "75", name: "Gorontalo", capital: "Gorontalo", region: "Sulawesi", area: 12025, pop: 1227800, density: 102, cities: 1, regencies: 5 },
  { code: "76", name: "Sulawesi Barat", capital: "Mamuju", region: "Sulawesi", area: 16595, pop: 1503200, density: 91, cities: 0, regencies: 6 },
  { code: "81", name: "Maluku", capital: "Ambon", region: "Maluku", area: 46158, pop: 1945600, density: 42, cities: 2, regencies: 9 },
  { code: "82", name: "Maluku Utara", capital: "Sofifi", region: "Maluku", area: 32999, pop: 1355600, density: 41, cities: 2, regencies: 8 },
  { code: "91", name: "Papua", capital: "Jayapura", region: "Papua", area: 82681, pop: 1060600, density: 13, cities: 1, regencies: 8 },
  { code: "92", name: "Papua Barat", capital: "Manokwari", region: "Papua", area: 60275, pop: 578700, density: 10, cities: 0, regencies: 7 },
  { code: "93", name: "Papua Selatan", capital: "Merauke", region: "Papua", area: 117849, pop: 542100, density: 5, cities: 0, regencies: 4 },
  { code: "94", name: "Papua Tengah", capital: "Timika", region: "Papua", area: 61073, pop: 1472900, density: 24, cities: 0, regencies: 8 },
  { code: "95", name: "Papua Pegunungan", capital: "Jayawijaya", region: "Papua", area: 51213, pop: 1467000, density: 29, cities: 0, regencies: 8 },
  { code: "96", name: "Papua Barat Daya", capital: "Sorong", region: "Papua", area: 39123, pop: 627100, density: 16, cities: 1, regencies: 5 },
];

export const PROVINCE_TOTAL_2024 = PROVINCES.reduce((sum, p) => sum + p.pop, 0);

export const REGIONS = ["Semua", "Sumatera", "Jawa", "Bali & Nusa Tenggara", "Kalimantan", "Sulawesi", "Maluku", "Papua"];

export const SOURCES = [
  { figure: "Jumlah penduduk 284,67 juta; laju pertumbuhan 1,08%; rasio ketergantungan 45,05; struktur umur & generasi", source: "BPS, Survei Penduduk Antar Sensus (SUPAS) 2025", year: "2025" },
  { figure: "Penduduk per provinsi, luas, kepadatan (38 provinsi)", source: "BPS, Proyeksi Penduduk Indonesia 2020-2050 (hasil SP2020), estimasi pertengahan 2024", year: "2024" },
  { figure: "Pertumbuhan ekonomi 2019-2025; PDB & PDB per kapita 2024-2025", source: "BPS, Berita Resmi Statistik Pertumbuhan Ekonomi", year: "2024-2025" },
  { figure: "Inflasi Desember (yoy) 2020-2024", source: "BPS, Berita Resmi Statistik Perkembangan Indeks Harga Konsumen", year: "2020-2024" },
  { figure: "Tingkat Pengangguran Terbuka Agustus 2019-2025; angkatan kerja 152,11 juta", source: "BPS, Sakernas (Survei Angkatan Kerja Nasional)", year: "2019-2025" },
  { figure: "Kemiskinan Mar 2023-Sep 2025; garis kemiskinan Rp595.242 (Sep 2024)", source: "BPS, Susenas (Survei Sosial Ekonomi Nasional)", year: "2023-2025" },
  { figure: "Gini ratio Sep 2024-Sep 2025", source: "BPS, Susenas", year: "2024-2025" },
  { figure: "IPM 2023-2026; umur harapan hidup 74,68 tahun; harapan lama sekolah 13,34 tahun", source: "BPS, Berita Resmi Statistik Indeks Pembangunan Manusia", year: "2023-2026" },
];
