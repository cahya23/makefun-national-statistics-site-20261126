// Statistik Nusantara — halaman-halaman situs.
// Setiap halaman dirender dari data.js; tidak ada halaman kosong atau contoh.

import {
  population,
  populationStructure,
  economy,
  gdpSectors,
  inflation,
  labour,
  education,
  health,
  provinces,
  indicators,
} from './data.js';
import { lineChart, barChart, shareBars } from './charts.js';

const num = (v, d = 1) => v.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const src = (text) => `<p class="source">Sumber: ${text}</p>`;

function kpi(label, value, sub) {
  return `<div class="kpi"><span class="kpi-label">${label}</span><span class="kpi-value">${value}</span><span class="kpi-sub">${sub}</span></div>`;
}

function yearOptions(rows, selected) {
  return rows.map((r) => `<option value="${r.year}"${r.year === selected ? ' selected' : ''}>${r.year}</option>`).join('');
}

function table(headers, rowsHtml) {
  return `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rowsHtml}</tbody></table>`;
}

// ---- Beranda ----
export function viewHome(state) {
  const year = state.year || 2024;
  const pop = population.find((r) => r.year === year) || population[population.length - 1];
  const eco = economy.find((r) => r.year === year) || economy[economy.length - 1];
  const lab = labour.find((r) => r.year === year) || labour[labour.length - 1];
  const inf = inflation.find((r) => r.year === year) || inflation[inflation.length - 1];
  const top = [...provinces].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero">
    <div>
      <h1>Indonesia dalam angka</h1>
      <p class="lede">Penduduk, ekonomi, harga, pekerjaan, pendidikan, dan kesehatan — satu tempat untuk angka resmi Indonesia, lengkap dengan tahun dan sumbernya.</p>
      <p class="hero-meta">Diperbarui 26 November 2026 &middot; Data BPS dan Bank Dunia</p>
    </div>
    <label class="year-pick">Tahun data
      <select id="year-select" aria-label="Pilih tahun data">${yearOptions(population, year)}</select>
    </label>
  </section>
  <section class="kpis" aria-label="Angka kunci">
    ${kpi('Jumlah penduduk', `${num(pop.total)} jt`, `Tumbuh ${num(pop.growth, 2)}% per tahun`)}
    ${kpi('PDB nominal', `Rp ${num(eco.gdp, 0)} T`, `Tumbuh ${num(eco.growth, 2)}% (${eco.year})`)}
    ${kpi('PDB per kapita', `US$ ${num(eco.perCapita, 0)}`, `Tahun ${eco.year}`)}
    ${kpi('Inflasi', `${num(inf.rate, 2)}%`, `Desember ${inf.year}`)}
    ${kpi('Pengangguran', `${num(lab.unemployment, 2)}%`, `Tahun ${lab.year}`)}
    ${kpi('Penduduk miskin', `${num(lab.poverty, 2)}%`, `Tahun ${lab.year}`)}
  </section>
  <section class="grid2">
    <article class="card"><h2>Penduduk 2019–2025</h2>
      ${lineChart(population.map((r) => ({ x: String(r.year), y: r.total })), { label: 'Jumlah penduduk' })}
      <p>Dari ${num(266.9)} juta jiwa (2019) menjadi ${num(284.4)} juta (2025, perkiraan). Pertumbuhan melambat di bawah 1% per tahun sejak 2025.</p>
      ${src('BPS, proyeksi penduduk hasil Sensus 2020.')}
    </article>
    <article class="card"><h2>Pertumbuhan ekonomi 2019–2024</h2>
      ${barChart(economy.map((r) => ({ x: String(r.year), y: r.growth })), { label: 'Pertumbuhan PDB' })}
      <p>Ekonomi terkontraksi ${num(-2.07, 2)}% pada 2020, lalu pulih dan tumbuh stabil di atas 5% pada 2022–2024.</p>
      ${src('BPS, PDB atas dasar harga konstan 2010.')}
    </article>
  </section>
  <section class="grid2">
    <article class="card"><h2>Struktur penduduk 2024</h2>
      ${shareBars(populationStructure.map((s) => ({ label: s.group, value: s.share })))}
      <p>Indonesia masih dalam bonus demografi: hampir 7 dari 10 penduduk berusia produktif (15–64 tahun).</p>
    </article>
    <article class="card"><h2>Provinsi terpadat</h2>
      ${table(['Provinsi', 'Penduduk (jt)'], top.map((p) => `<tr><td><a href="#/daerah">${p.name}</a></td><td>${num(p.pop)}</td></tr>`).join(''))}
      <p><a href="#/daerah">Lihat semua 38 provinsi &rarr;</a></p>
    </article>
  </section>
  <section class="card"><h2>Jelajahi topik</h2>
    <nav class="topic-links">
      <a href="#/penduduk">Penduduk</a><a href="#/ekonomi">Ekonomi</a><a href="#/ketenagakerjaan">Ketenagakerjaan</a>
      <a href="#/harga">Harga &amp; inflasi</a><a href="#/pendidikan">Pendidikan</a><a href="#/kesehatan">Kesehatan</a>
      <a href="#/daerah">Daerah</a><a href="#/jelajahi">Penjelajah data</a>
    </nav>
  </section>`;
}

// ---- Penduduk ----
export function viewPopulation() {
  return `
  <h1>Penduduk</h1>
  <p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia, dengan sebaran yang sangat tidak merata: lebih dari separuh penduduk tinggal di Pulau Jawa.</p>
  <section class="kpis">
    ${kpi('Penduduk 2024', '281,6 jt', 'Proyeksi BPS')}
    ${kpi('Kepadatan', '147 jiwa/km²', 'Luas daratan 1,9 jt km²')}
    ${kpi('Usia produktif', '68,7%', '15–64 tahun, 2024')}
  </section>
  <section class="card"><h2>Jumlah penduduk 2019–2025</h2>
    ${lineChart(population.map((r) => ({ x: String(r.year), y: r.total })), { label: 'Jumlah penduduk' })}
    ${table(['Tahun', 'Penduduk (juta)', 'Tumbuh (%)'], population.map((r) => `<tr><td>${r.year}</td><td>${num(r.total)}</td><td>${num(r.growth, 2)}</td></tr>`).join(''))}
    ${src('BPS, proyeksi penduduk. Angka 2025 adalah perkiraan.')}
  </section>
  <section class="card"><h2>Struktur umur 2024</h2>
    ${shareBars(populationStructure.map((s) => ({ label: s.group, value: s.share })))}
    <p>Rasio ketergantungan sekitar 45: setiap 100 penduduk usia produktif menanggung sekitar 45 penduduk usia non-produktif.</p>
  </section>`;
}

// ---- Ekonomi ----
export function viewEconomy(state) {
  const mode = state.chart === 'bar' ? 'bar' : 'line';
  const chart =
    mode === 'bar'
      ? barChart(economy.map((r) => ({ x: String(r.year), y: r.gdp })), { label: 'PDB nominal' })
      : lineChart(economy.map((r) => ({ x: String(r.year), y: r.gdp })), { label: 'PDB nominal' });
  return `
  <h1>Ekonomi</h1>
  <p class="lede">PDB Indonesia menembus Rp 22 ribu triliun pada 2024, dengan industri pengolahan sebagai penyumbang terbesar.</p>
  <section class="kpis">
    ${kpi('PDB 2024', 'Rp 22.139 T', 'Nominal, harga berlaku')}
    ${kpi('Tumbuh 2024', '5,03%', 'Harga konstan 2010')}
    ${kpi('PDB per kapita', 'US$ 4.981', 'Tahun 2024')}
  </section>
  <section class="card"><h2>PDB nominal 2019–2024</h2>
    <div class="controls"><span>Tampilan grafik:</span>
      <button data-chart="line" class="${mode === 'line' ? 'active' : ''}">Garis</button>
      <button data-chart="bar" class="${mode === 'bar' ? 'active' : ''}">Batang</button>
    </div>
    ${chart}
    ${table(['Tahun', 'PDB (Rp T)', 'Tumbuh (%)', 'Per kapita (US$)'], economy.map((r) => `<tr><td>${r.year}</td><td>${num(r.gdp, 0)}</td><td>${num(r.growth, 2)}</td><td>${num(r.perCapita, 0)}</td></tr>`).join(''))}
    ${src('BPS dan Bank Dunia.')}
  </section>
  <section class="card"><h2>Struktur PDB 2024 menurut lapangan usaha</h2>
    ${shareBars(gdpSectors.map((s) => ({ label: s.sector, value: s.share })), { color: '#0e7490' })}
    ${src('BPS, dibulatkan.')}
  </section>`;
}

// ---- Ketenagakerjaan ----
export function viewLabour() {
  return `
  <h1>Ketenagakerjaan</h1>
  <p class="lede">Pengangguran turun ke bawah 5% pada 2024, dan kemiskinan ke titik terendah dalam satu dekade — tetapi keduanya masih jauh lebih tinggi di pedesaan.</p>
  <section class="kpis">
    ${kpi('Pengangguran 2025', '4,76%', 'Februari 2025, BPS')}
    ${kpi('Penduduk miskin 2025', '8,47%', 'Maret 2025, BPS')}
    ${kpi('Angkatan kerja', '± 154 jt', 'Februari 2025, perkiraan')}
  </section>
  <section class="grid2">
    <article class="card"><h2>Pengangguran terbuka</h2>
      ${lineChart(labour.map((r) => ({ x: String(r.year), y: r.unemployment })), { label: 'Pengangguran' })}
    </article>
    <article class="card"><h2>Penduduk miskin</h2>
      ${lineChart(labour.map((r) => ({ x: String(r.year), y: r.poverty })), { label: 'Kemiskinan' })}
    </article>
  </section>
  <section class="card"><h2>Pengangguran dan kemiskinan 2019–2025</h2>
    ${table(['Tahun', 'Pengangguran (%)', 'Miskin (%)'], labour.map((r) => `<tr><td>${r.year}${r.note ? ` (${r.note})` : ''}</td><td>${num(r.unemployment, 2)}</td><td>${num(r.poverty, 2)}</td></tr>`).join(''))}
    ${src('BPS, Sakernas dan Survei Sosial Ekonomi Nasional.')}
  </section>`;
}

// ---- Harga ----
export function viewPrices() {
  return `
  <h1>Harga &amp; inflasi</h1>
  <p class="lede">Inflasi Indonesia kembali ke kisaran sasaran Bank Indonesia (1,5%–3,5%) setelah melonjak di 2022 akibat kenaikan harga BBM dan pangan.</p>
  <section class="kpis">
    ${kpi('Inflasi Des 2024', '1,57%', 'yoy, BPS')}
    ${kpi('Inflasi inti 2024', '2,26%', 'yoy, Desember')}
    ${kpi('Tertinggi 2019–24', '5,51%', 'Desember 2022')}
  </section>
  <section class="card"><h2>Inflasi tahunan 2019–2024</h2>
    ${barChart(inflation.map((r) => ({ x: String(r.year), y: r.rate })), { label: 'Inflasi' })}
    ${table(['Tahun', 'Inflasi (%)', 'Pangan (%)', 'Inti (%)'], inflation.map((r) => `<tr><td>${r.year}</td><td>${num(r.rate, 2)}</td><td>${num(r.food, 1)}</td><td>${num(r.core, 2)}</td></tr>`).join(''))}
    ${src('BPS, Indeks Harga Konsumen.')}
  </section>`;
}

// ---- Pendidikan ----
export function viewEducation() {
  return `
  <h1>Pendidikan</h1>
  <p class="lede">Hampir semua penduduk usia 15 tahun ke atas kini bisa membaca dan menulis, tetapi rata-rata lama sekolah baru 9,2 tahun — setara kelas 3 SMP.</p>
  <section class="kpis">
    ${kpi('Melek huruf 2024', '98,0%', 'Usia 15+, BPS')}
    ${kpi('Lama sekolah', '9,2 thn', 'Rata-rata, 2024')}
    ${kpi('Harapan lama sekolah', '13,2 thn', 'BPS 2024')}
  </section>
  <section class="card"><h2>Melek huruf dan lama sekolah 2020–2024</h2>
    ${lineChart(education.map((r) => ({ x: String(r.year), y: r.literacy })), { label: 'Melek huruf' })}
    ${table(['Tahun', 'Melek huruf (%)', 'Rata-rata lama sekolah (thn)'], education.map((r) => `<tr><td>${r.year}</td><td>${num(r.literacy, 1)}</td><td>${num(r.schooling, 1)}</td></tr>`).join(''))}
    ${src('BPS, Survei Sosial Ekonomi Nasional.')}
  </section>`;
}

// ---- Kesehatan ----
export function viewHealth() {
  return `
  <h1>Kesehatan</h1>
  <p class="lede">Angka harapan hidup naik menjadi 74,2 tahun pada 2024, dan stunting turun ke 19,8% — masih di atas target nasional 14%.</p>
  <section class="kpis">
    ${kpi('Harapan hidup 2024', '74,2 thn', 'BPS')}
    ${kpi('Stunting 2024', '19,8%', 'Balita, SSGI')}
    ${kpi('Kematian bayi', '± 16 / 1.000', 'Lahir hidup, perkiraan')}
  </section>
  <section class="grid2">
    <article class="card"><h2>Angka harapan hidup</h2>
      ${lineChart(health.map((r) => ({ x: String(r.year), y: r.lifeExpectancy })), { label: 'Harapan hidup' })}
    </article>
    <article class="card"><h2>Stunting balita</h2>
      ${barChart(health.map((r) => ({ x: String(r.year), y: r.stunting })), { label: 'Stunting', color: '#b45309' })}
    </article>
  </section>
  <section class="card"><h2>Kesehatan 2020–2024</h2>
    ${table(['Tahun', 'Harapan hidup (thn)', 'Stunting (%)'], health.map((r) => `<tr><td>${r.year}</td><td>${num(r.lifeExpectancy, 1)}</td><td>${num(r.stunting, 1)}</td></tr>`).join(''))}
    ${src('BPS dan Survei Status Gizi Indonesia (Kemenkes).')}
  </section>`;
}

// ---- Daerah ----
export function viewRegions(state) {
  const q = (state.q || '').toLowerCase();
  const sortKey = state.sort || 'pop';
  const dir = state.dir === 'asc' ? 1 : -1;
  let rows = provinces.map((p) => ({ ...p, density: Math.round((p.pop * 1000000) / p.area) }));
  if (q) rows = rows.filter((p) => p.name.toLowerCase().includes(q));
  rows.sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : a[sortKey] < b[sortKey] ? -1 : 0) * dir);
  const arrow = (key) => (state.sort === key ? (state.dir === 'asc' ? ' ▲' : ' ▼') : '');
  const th = (key, label) => `<th><button class="sort-btn" data-sort="${key}">${label}${arrow(key)}</button></th>`;
  const top10 = [...provinces].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const short = { 'Jawa Barat': 'Jabar', 'Jawa Timur': 'Jatim', 'Jawa Tengah': 'Jateng', 'Sumatera Utara': 'Sumut', 'Banten': 'Banten', 'DKI Jakarta': 'Jakarta', 'Lampung': 'Lampung', 'Sulawesi Selatan': 'Sulsel', 'Sumatera Selatan': 'Sumsel', 'Riau': 'Riau' };
  return `
  <h1>Daerah: 38 provinsi</h1>
  <p class="lede">Jawa Barat adalah provinsi terpadat penduduknya (49,9 juta), DKI Jakarta terpadat per kilometer persegi, dan Papua Selatan paling jarang penduduknya.</p>
  <section class="card"><h2>Provinsi dengan penduduk terbanyak</h2>
    ${barChart(top10.map((p) => ({ x: short[p.name] || p.name, y: p.pop })), { label: 'Penduduk provinsi', height: 300 })}
    <p class="source">Juta jiwa, perkiraan 2024.</p>
  </section>
  <section class="card"><h2>Semua provinsi</h2>
    <div class="controls">
      <label>Cari provinsi <input id="province-search" type="search" placeholder="mis. Jawa" value="${state.q || ''}"></label>
      <span class="count">${rows.length} dari 38 provinsi</span>
    </div>
    <div class="table-wrap">${table(
      [th('name', 'Provinsi'), th('pop', 'Penduduk (jt)'), th('area', 'Luas (km²)'), th('density', 'Kepadatan (jiwa/km²)')],
      rows.map((p) => `<tr><td>${p.name}</td><td>${num(p.pop)}</td><td>${num(p.area, 0)}</td><td>${num(p.density, 0)}</td></tr>`).join('') || '<tr><td colspan="4">Tidak ada provinsi yang cocok.</td></tr>',
    )}</div>
    ${src('BPS, proyeksi penduduk 2024 dan luas wilayah. Kepadatan dihitung dari kedua angka itu.')}
  </section>`;
}

// ---- Penjelajah data ----
export function viewExplorer(state) {
  const key = indicators[state.indicator] ? state.indicator : 'gdp';
  const ind = indicators[key];
  const from = Number(state.from) || ind.rows[0].year;
  const to = Number(state.to) || ind.rows[ind.rows.length - 1].year;
  const rows = ind.rows.filter((r) => r.year >= Math.min(from, to) && r.year <= Math.max(from, to));
  const options = Object.entries(indicators)
    .map(([k, v]) => `<option value="${k}"${k === key ? ' selected' : ''}>${v.label} (${v.unit})</option>`)
    .join('');
  const years = [...new Set(Object.values(indicators).flatMap((i) => i.rows.map((r) => r.year)))].sort();
  const yOpts = (sel) => years.map((y) => `<option${y === sel ? ' selected' : ''}>${y}</option>`).join('');
  return `
  <h1>Penjelajah data</h1>
  <p class="lede">Pilih satu indikator dan rentang tahun, lihat grafik dan tabelnya, lalu unduh sebagai CSV untuk dipakai sendiri.</p>
  <section class="card"><h2>Atur tampilan</h2>
    <div class="controls">
      <label>Indikator <select id="explorer-indicator">${options}</select></label>
      <label>Dari <select id="explorer-from">${yOpts(from)}</select></label>
      <label>Sampai <select id="explorer-to">${yOpts(to)}</select></label>
      <button id="explorer-download">Unduh CSV</button>
    </div>
    ${lineChart(rows.map((r) => ({ x: String(r.year), y: r[ind.key] })), { label: ind.label })}
    ${table(['Tahun', `${ind.label} (${ind.unit})`], rows.map((r) => `<tr><td>${r.year}</td><td>${num(r[ind.key], 2)}</td></tr>`).join(''))}
    ${src('BPS dan Bank Dunia; angka dibulatkan.')}
  </section>`;
}

export function viewNotFound() {
  return `<h1>Halaman tidak ditemukan</h1><p class="lede">Tautan itu tidak ada di situs ini. Kembali ke <a href="#/">beranda</a> atau pilih topik di menu atas.</p>`;
}
