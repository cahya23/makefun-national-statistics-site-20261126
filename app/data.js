// Statistik Nusantara — data.
// Semua angka dibulatkan dan diberi tahun serta sumbernya di halaman yang
// menampilkannya. Sumber utama: BPS (Badan Pusat Statistik) dan Bank Dunia.
// Angka 2025 yang bertanda "perkiraan" adalah proyeksi, bukan hasil sensus.

export const META = {
  country: 'Indonesia',
  updated: '26 November 2026',
  sources: 'BPS dan Bank Dunia; angka dibulatkan, lihat catatan di tiap halaman.',
};

// Penduduk pertengahan tahun, juta jiwa (BPS, proyeksi hasil Sensus 2020).
export const population = [
  { year: 2019, total: 266.9, growth: 1.25 },
  { year: 2020, total: 270.2, growth: 1.22 },
  { year: 2021, total: 272.5, growth: 0.86 },
  { year: 2022, total: 275.8, growth: 1.21 },
  { year: 2023, total: 278.7, growth: 1.06 },
  { year: 2024, total: 281.6, growth: 1.03 },
  { year: 2025, total: 284.4, growth: 0.99, note: 'perkiraan' },
];

export const populationStructure = [
  { group: '0–14 tahun', share: 24.6 },
  { group: '15–64 tahun', share: 68.7 },
  { group: '65 tahun ke atas', share: 6.7 },
];

// Ekonomi: PDB nominal (Rp triliun), pertumbuhan (%), PDB per kapita (US$).
export const economy = [
  { year: 2019, gdp: 15833, growth: 5.02, perCapita: 4135 },
  { year: 2020, gdp: 15443, growth: -2.07, perCapita: 3870 },
  { year: 2021, gdp: 16977, growth: 3.7, perCapita: 4350 },
  { year: 2022, gdp: 19588, growth: 5.31, perCapita: 4784 },
  { year: 2023, gdp: 20892, growth: 5.05, perCapita: 4919 },
  { year: 2024, gdp: 22139, growth: 5.03, perCapita: 4981 },
];

// Struktur PDB 2024 menurut lapangan usaha, % (BPS, dibulatkan).
export const gdpSectors = [
  { sector: 'Industri pengolahan', share: 18.7 },
  { sector: 'Perdagangan', share: 13.0 },
  { sector: 'Pertanian, kehutanan, perikanan', share: 12.5 },
  { sector: 'Pertambangan dan penggalian', share: 8.4 },
  { sector: 'Konstruksi', share: 9.5 },
  { sector: 'Transportasi dan pergudangan', share: 5.3 },
  { sector: 'Informasi dan komunikasi', share: 4.4 },
  { sector: 'Jasa lainnya', share: 28.2 },
];

// Harga: inflasi tahunan Desember, % (BPS).
export const inflation = [
  { year: 2019, rate: 2.72, food: 3.1, core: 3.02 },
  { year: 2020, rate: 1.68, food: 2.2, core: 1.6 },
  { year: 2021, rate: 1.87, food: 2.4, core: 1.55 },
  { year: 2022, rate: 5.51, food: 5.8, core: 3.36 },
  { year: 2023, rate: 2.61, food: 3.0, core: 1.8 },
  { year: 2024, rate: 1.57, food: 1.9, core: 2.26 },
];

// Ketenagakerjaan dan kemiskinan, % (BPS).
export const labour = [
  { year: 2019, unemployment: 5.28, poverty: 9.22 },
  { year: 2020, unemployment: 7.07, poverty: 9.78 },
  { year: 2021, unemployment: 6.49, poverty: 9.71 },
  { year: 2022, unemployment: 5.86, poverty: 9.57 },
  { year: 2023, unemployment: 5.45, poverty: 9.36 },
  { year: 2024, unemployment: 4.91, poverty: 9.03 },
  { year: 2025, unemployment: 4.76, poverty: 8.47, note: 'Feb/Mar 2025' },
];

// Pendidikan dan kesehatan — angka kunci terbaru (BPS dan Kemenkes).
export const education = [
  { year: 2020, literacy: 96.0, schooling: 8.9 },
  { year: 2021, literacy: 96.1, schooling: 9.0 },
  { year: 2022, literacy: 97.4, schooling: 9.1 },
  { year: 2023, literacy: 97.9, schooling: 9.2 },
  { year: 2024, literacy: 98.0, schooling: 9.2 },
];

export const health = [
  { year: 2020, lifeExpectancy: 71.9, stunting: 27.7 },
  { year: 2021, lifeExpectancy: 72.1, stunting: 24.4 },
  { year: 2022, lifeExpectancy: 73.1, stunting: 21.6 },
  { year: 2023, lifeExpectancy: 73.9, stunting: 21.5 },
  { year: 2024, lifeExpectancy: 74.2, stunting: 19.8 },
];

// 38 provinsi: penduduk 2024 (juta jiwa, perkiraan, dibulatkan) dan luas (km2).
export const provinces = [
  { name: 'Aceh', pop: 5.55, area: 57367 },
  { name: 'Sumatera Utara', pop: 15.59, area: 72981 },
  { name: 'Sumatera Barat', pop: 5.76, area: 42013 },
  { name: 'Riau', pop: 6.71, area: 87024 },
  { name: 'Jambi', pop: 3.65, area: 50059 },
  { name: 'Sumatera Selatan', pop: 8.84, area: 91592 },
  { name: 'Bengkulu', pop: 2.09, area: 19918 },
  { name: 'Lampung', pop: 9.42, area: 34624 },
  { name: 'Kep. Bangka Belitung', pop: 1.53, area: 16424 },
  { name: 'Kepulauan Riau', pop: 2.22, area: 8201 },
  { name: 'DKI Jakarta', pop: 10.56, area: 664 },
  { name: 'Jawa Barat', pop: 49.94, area: 35378 },
  { name: 'Jawa Tengah', pop: 37.89, area: 32800 },
  { name: 'DI Yogyakarta', pop: 3.76, area: 3133 },
  { name: 'Jawa Timur', pop: 41.81, area: 47799 },
  { name: 'Banten', pop: 12.43, area: 9663 },
  { name: 'Bali', pop: 4.41, area: 5780 },
  { name: 'Nusa Tenggara Barat', pop: 5.62, area: 18572 },
  { name: 'Nusa Tenggara Timur', pop: 5.68, area: 48718 },
  { name: 'Kalimantan Barat', pop: 5.8, area: 147307 },
  { name: 'Kalimantan Tengah', pop: 2.76, area: 153564 },
  { name: 'Kalimantan Selatan', pop: 4.24, area: 38744 },
  { name: 'Kalimantan Timur', pop: 3.92, area: 127267 },
  { name: 'Kalimantan Utara', pop: 0.73, area: 75468 },
  { name: 'Sulawesi Utara', pop: 2.71, area: 13851 },
  { name: 'Sulawesi Tengah', pop: 3.09, area: 61841 },
  { name: 'Sulawesi Selatan', pop: 9.36, area: 46717 },
  { name: 'Sulawesi Tenggara', pop: 2.79, area: 38068 },
  { name: 'Gorontalo', pop: 1.26, area: 11258 },
  { name: 'Sulawesi Barat', pop: 1.59, area: 16787 },
  { name: 'Maluku', pop: 1.99, area: 46914 },
  { name: 'Maluku Utara', pop: 1.4, area: 31983 },
  { name: 'Papua Barat', pop: 1.21, area: 64500 },
  { name: 'Papua Barat Daya', pop: 0.62, area: 39000 },
  { name: 'Papua', pop: 1.18, area: 78665 },
  { name: 'Papua Pegunungan', pop: 1.47, area: 54393 },
  { name: 'Papua Tengah', pop: 1.37, area: 61186 },
  { name: 'Papua Selatan', pop: 0.54, area: 117849 },
];

// Indikator untuk penjelajah data: kunci, label, satuan, dan deret tahunannya.
export const indicators = {
  population: { label: 'Jumlah penduduk', unit: 'juta jiwa', key: 'total', rows: population },
  growth: { label: 'Pertumbuhan penduduk', unit: '% per tahun', key: 'growth', rows: population },
  gdp: { label: 'PDB nominal', unit: 'Rp triliun', key: 'gdp', rows: economy },
  gdpGrowth: { label: 'Pertumbuhan ekonomi', unit: '% per tahun', key: 'growth', rows: economy },
  perCapita: { label: 'PDB per kapita', unit: 'US$', key: 'perCapita', rows: economy },
  inflation: { label: 'Inflasi (Desember)', unit: '% yoy', key: 'rate', rows: inflation },
  unemployment: { label: 'Pengangguran terbuka', unit: '%', key: 'unemployment', rows: labour },
  poverty: { label: 'Penduduk miskin', unit: '%', key: 'poverty', rows: labour },
  literacy: { label: 'Melek huruf 15+', unit: '%', key: 'literacy', rows: education },
  lifeExpectancy: { label: 'Angka harapan hidup', unit: 'tahun', key: 'lifeExpectancy', rows: health },
};
