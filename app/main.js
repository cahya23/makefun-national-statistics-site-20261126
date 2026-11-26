// Statistik Nusantara — router dan kontrol.
// Rute hash: #/ beranda, #/penduduk, #/ekonomi, #/ketenagakerjaan, #/harga,
// #/pendidikan, #/kesehatan, #/daerah, #/jelajahi. Semua kontrol di bawah
// benar-benar mengubah tampilan; tidak ada tombol pajangan.

import { indicators } from './data.js';
import {
  viewHome,
  viewPopulation,
  viewEconomy,
  viewLabour,
  viewPrices,
  viewEducation,
  viewHealth,
  viewRegions,
  viewExplorer,
  viewNotFound,
} from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

// Keadaan yang bisa dibagikan lewat URL: tahun beranda, pencarian dan urutan
// provinsi, serta pilihan penjelajah data.
const state = {
  year: 2024,
  q: '',
  sort: 'pop',
  dir: 'desc',
  chart: 'line',
  indicator: 'gdp',
  from: 2019,
  to: 2024,
};

const routes = {
  '/': viewHome,
  '/penduduk': viewPopulation,
  '/ekonomi': viewEconomy,
  '/ketenagakerjaan': viewLabour,
  '/harga': viewPrices,
  '/pendidikan': viewEducation,
  '/kesehatan': viewHealth,
  '/daerah': viewRegions,
  '/jelajahi': viewExplorer,
};

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const path = hash.split('?')[0];
  return routes[path] ? path : '/404';
}

function render() {
  const path = route();
  const view = routes[path] || viewNotFound;
  app.innerHTML = view(state);
  document.querySelectorAll('#nav a').forEach((a) => {
    a.classList.toggle('current', `#${path}` === a.getAttribute('href'));
  });
  document.title = `Statistik Nusantara — ${path === '/' ? 'Indonesia dalam angka' : document.querySelector('h1')?.textContent || 'Statistik'}`;
  window.scrollTo(0, 0);
  bindControls(path);
}

function bindControls(path) {
  const yearSelect = document.getElementById('year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      state.year = Number(yearSelect.value);
      render();
    });
  }
  document.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chart = btn.dataset.chart;
      render();
    });
  });
  const search = document.getElementById('province-search');
  if (search) {
    search.addEventListener('input', () => {
      state.q = search.value;
      render();
      const again = document.getElementById('province-search');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (state.sort === key) {
        state.dir = state.dir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sort = key;
        state.dir = key === 'name' ? 'asc' : 'desc';
      }
      render();
    });
  });
  const ind = document.getElementById('explorer-indicator');
  const from = document.getElementById('explorer-from');
  const to = document.getElementById('explorer-to');
  const dl = document.getElementById('explorer-download');
  if (ind) ind.addEventListener('change', () => { state.indicator = ind.value; render(); });
  if (from) from.addEventListener('change', () => { state.from = Number(from.value); render(); });
  if (to) to.addEventListener('change', () => { state.to = Number(to.value); render(); });
  if (dl) dl.addEventListener('click', downloadCsv);
}

function downloadCsv() {
  const ind = indicators[state.indicator];
  const rows = ind.rows.filter((r) => r.year >= Math.min(state.from, state.to) && r.year <= Math.max(state.from, state.to));
  const lines = [`tahun,${ind.label} (${ind.unit})`, ...rows.map((r) => `${r.year},${r[ind.key]}`)];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `statistik-nusantara-${state.indicator}-${state.from}-${state.to}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Menu seluler: tombol membuka dan menutup daftar tautan.
const menuBtn = document.getElementById('menu-btn');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') nav.classList.remove('open');
  });
}

window.addEventListener('hashchange', render);
render();
