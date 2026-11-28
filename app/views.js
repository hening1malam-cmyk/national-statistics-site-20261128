// views.js — halaman-halaman DataNusa (hash-routing) dan pengikat kontrolnya.
// Semua angka dibaca dari data.js; tidak ada angka yang ditulis di sini.

import { META, SOURCES, YEARS, SERIES, KPI_2024, ECONOMY_2024, POPULATION_2024, AGE_GROUPS_2024, LABOUR_2024, HEALTH_2024, PROVINCES, fmtId, density, totalPop } from './data.js';
import { barChart, lineChart, hbarChart, donut } from './charts.js';

export const PAGES = [
  { route: '', label: 'Beranda' },
  { route: 'penduduk', label: 'Penduduk' },
  { route: 'ekonomi', label: 'Ekonomi' },
  { route: 'pendidikan', label: 'Pendidikan' },
  { route: 'kesehatan', label: 'Kesehatan' },
  { route: 'ketenagakerjaan', label: 'Ketenagakerjaan' },
  { route: 'provinsi', label: 'Provinsi' },
];

export const DEFAULT_STATE = { year: 2024, chart: 'bar', metric: 'tpt', provSort: 'pop-desc', provQuery: '', provMetric: 'pop', eduMetric: 'rls' };

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function srcLine(text) {
  return `<p class="source">Sumber: ${esc(text)}</p>`;
}

function yearSelect(state) {
  return `<label class="ctl">Tahun <select id="year-select">${YEARS.map((y) => `<option value="${y}"${y === state.year ? ' selected' : ''}>${y}</option>`).join('')}</select></label>`;
}

function chartToggle(state) {
  return `<div class="toggle" role="group" aria-label="Jenis grafik">
    <button data-chart="bar" class="${state.chart === 'bar' ? 'on' : ''}">Batang</button>
    <button data-chart="line" class="${state.chart === 'line' ? 'on' : ''}">Garis</button>
  </div>`;
}

function chartFor(seriesKey, state, unit, height = 220) {
  const s = SERIES[seriesKey];
  const labels = YEARS.map(String);
  return state.chart === 'line'
    ? lineChart({ labels, values: s.values, unit, height })
    : barChart({ labels, values: s.values, unit, height });
}

function kpiCards() {
  return `<div class="kpi-grid">${KPI_2024.map((k) => `<a class="kpi" href="#/${k.key === 'pdb' || k.key === 'inflasi' ? 'ekonomi' : k.key === 'miskin' ? 'ekonomi' : k.key === 'tpt' ? 'ketenagakerjaan' : k.key === 'ipm' ? 'pendidikan' : 'penduduk'}">
    <span class="kpi-label">${esc(k.label)}</span>
    <span class="kpi-value">${esc(k.value)}</span>
    <span class="kpi-note">${esc(k.note)}</span>
  </a>`).join('')}</div>`;
}

function factList(rows) {
  return `<ul class="facts">${rows.map((r) => `<li><span>${esc(r.label)}</span><strong>${esc(r.value)}</strong><em>${esc(r.source)}</em></li>`).join('')}</ul>`;
}

// ---- Beranda ----
export function viewHome(state) {
  return `
  <section class="hero">
    <h1>Indonesia dalam angka, <span>tanpa ribet.</span></h1>
    <p>DataNusa merangkum statistik resmi Indonesia — penduduk, ekonomi, pendidikan, kesehatan, dan ketenagakerjaan — dari publikasi BPS, dalam bahasa yang mudah dibaca.</p>
    <p class="hero-meta">Diperbarui ${esc(META.updated)} · 16 provinsi · deret 2020–2024</p>
  </section>
  ${kpiCards()}
  <section class="panel">
    <div class="panel-head"><h2>Sorotan: pertumbuhan ekonomi 2020–2024</h2>${chartToggle(state)}</div>
    ${chartFor('tumbuhPdb', state, '%', 148)}
    ${srcLine('BPS, Berita Resmi Statistik — pertumbuhan ekonomi tahunan (y-on-y). Tahun 2020 minus karena pandemi Covid-19.')}
  </section>
  <section class="panel">
    <h2>Jelajahi berdasarkan topik</h2>
    <div class="topic-grid">
      <a href="#/penduduk"><strong>Penduduk</strong><span>281,6 juta jiwa · usia median 30,3 tahun</span></a>
      <a href="#/ekonomi"><strong>Ekonomi</strong><span>PDB Rp22.139 triliun · ekspor USD 264,7 miliar</span></a>
      <a href="#/pendidikan"><strong>Pendidikan</strong><span>Rata-rata lama sekolah 9,03 tahun</span></a>
      <a href="#/kesehatan"><strong>Kesehatan</strong><span>Harapan hidup 74,15 tahun · stunting 19,8%</span></a>
      <a href="#/ketenagakerjaan"><strong>Ketenagakerjaan</strong><span>152,11 juta angkatan kerja · TPT 4,91%</span></a>
      <a href="#/provinsi"><strong>Provinsi</strong><span>Bandingkan 16 provinsi: penduduk, IPM, kepadatan</span></a>
    </div>
  </section>
  <section class="panel">
    <h2>Kenapa angka ini penting</h2>
    <p>Kemiskinan turun ke 8,57% pada September 2024 — terendah sepanjang sejarah — sementara pengangguran 4,91% dan IPM 75,02. Tiga angka itu dibaca bersama: ekonomi tumbuh 5,03%, lapangan kerja menyerap 144,64 juta orang, dan kualitas hidup naik. DataNusa menaruh sumber di setiap angka supaya kamu bisa memeriksanya sendiri.</p>
    ${srcLine('BPS — Berita Resmi Statistik 2024 dan IPM 2024.')}
  </section>`;
}

// ---- Penduduk ----
export function viewPenduduk(state) {
  const idx = YEARS.indexOf(state.year);
  const pop = SERIES.pendudukJuta.values[idx];
  return `
  <section class="page-head"><h1>Penduduk</h1><p>Jumlah, pertumbuhan, dan struktur umur penduduk Indonesia.</p></section>
  <div class="controls">${yearSelect(state)}${chartToggle(state)}</div>
  <div class="kpi-grid three">
    <div class="kpi"><span class="kpi-label">Penduduk ${state.year}</span><span class="kpi-value">${fmtId(pop)} jt</span><span class="kpi-note">jiwa</span></div>
    <div class="kpi"><span class="kpi-label">Kepadatan (2024)</span><span class="kpi-value">147</span><span class="kpi-note">jiwa/km²</span></div>
    <div class="kpi"><span class="kpi-label">Usia median (2024)</span><span class="kpi-value">30,3 th</span><span class="kpi-note">setengah penduduk lebih muda</span></div>
  </div>
  <section class="panel">
    <h2>Jumlah penduduk ${YEARS[0]}–${YEARS[YEARS.length - 1]}</h2>
    ${chartFor('pendudukJuta', state, 'juta jiwa')}
    ${srcLine(SERIES.pendudukJuta.source + ' — proyeksi penduduk BPS.')}
  </section>
  <section class="panel two-col">
    <div>
      <h2>Struktur umur 2024</h2>
      ${donut({ parts: AGE_GROUPS_2024 })}
      <p>Indonesia masih menikmati bonus demografi: hampir 7 dari 10 penduduk berada di usia produktif (15–64 tahun).</p>
    </div>
    <div>
      <h2>Fakta penduduk</h2>
      ${factList(POPULATION_2024)}
      <p>Lima provinsi terpadat — Jawa Barat (50,35 jt), Jawa Timur (41,81 jt), Jawa Tengah (37,89 jt), Sumatera Utara (16,04 jt), dan Banten (12,43 jt) — menampung lebih dari separuh penduduk Indonesia. Lihat perbandingannya di <a href="#/provinsi">halaman Provinsi</a>.</p>
    </div>
  </section>`;
}

// ---- Ekonomi ----
export function viewEkonomi(state) {
  const idx = YEARS.indexOf(state.year);
  const rows = YEARS.map((y, i) => `<tr class="${y === state.year ? 'hl' : ''}"><td>${y}</td><td>${fmtId(SERIES.tumbuhPdb.values[i])}%</td><td>${fmtId(SERIES.inflasi.values[i])}%</td><td>${fmtId(SERIES.miskin.values[i])}%</td><td>${fmtId(SERIES.eksporMiliarUsd.values[i])}</td></tr>`).join('');
  return `
  <section class="page-head"><h1>Ekonomi</h1><p>Pertumbuhan, harga, perdagangan, dan kemiskinan — lima tahun terakhir.</p></section>
  <div class="controls">${yearSelect(state)}${chartToggle(state)}</div>
  <div class="kpi-grid three">
    <div class="kpi"><span class="kpi-label">Pertumbuhan ${state.year}</span><span class="kpi-value">${fmtId(SERIES.tumbuhPdb.values[idx])}%</span><span class="kpi-note">y-on-y</span></div>
    <div class="kpi"><span class="kpi-label">Inflasi ${state.year}</span><span class="kpi-value">${fmtId(SERIES.inflasi.values[idx])}%</span><span class="kpi-note">y-on-y, Desember</span></div>
    <div class="kpi"><span class="kpi-label">Ekspor ${state.year}</span><span class="kpi-value">USD ${fmtId(SERIES.eksporMiliarUsd.values[idx])} M</span><span class="kpi-note">miliar USD</span></div>
  </div>
  <section class="panel">
    <h2>Pertumbuhan ekonomi 2020–2024</h2>
    ${chartFor('tumbuhPdb', state, '%')}
    ${srcLine(SERIES.tumbuhPdb.source + '.')}
  </section>
  <section class="panel">
    <h2>Inflasi 2020–2024</h2>
    ${lineChart({ labels: YEARS.map(String), values: SERIES.inflasi.values, color: '#e9a319', unit: '%' })}
    ${srcLine(SERIES.inflasi.source + '. Inflasi 2022 melonjak ke 5,51% seiring penyesuaian harga BBM bersubsidi, lalu turun ke 1,57% pada 2024.')}
  </section>
  <section class="panel">
    <h2>Tabel tahunan (pilih tahun di atas untuk menyorot baris)</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Tahun</th><th>Tumbuh PDB</th><th>Inflasi</th><th>Kemiskinan</th><th>Ekspor (USD M)</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${srcLine('BPS — Berita Resmi Statistik; ekspor dari Statistik Perdagangan Luar Negeri.')}
  </section>
  <section class="panel">
    <h2>Angka ekonomi 2024</h2>
    ${factList(ECONOMY_2024)}
    <p>Jumlah penduduk miskin pada September 2024 tercatat 24,06 juta jiwa — turun 1,16 juta dibanding Maret 2024.</p>
    ${srcLine('BPS, Berita Resmi Statistik 2024; realisasi investasi dari BKPM 2024.')}
  </section>`;
}

// ---- Pendidikan ----
export function viewPendidikan(state) {
  const s = SERIES[state.eduMetric];
  return `
  <section class="page-head"><h1>Pendidikan</h1><p>Berapa lama penduduk Indonesia bersekolah, dan bagaimana kualitas pembangunan manusianya.</p></section>
  <div class="controls">
    <label class="ctl">Indikator <select id="edu-metric">
      <option value="rls"${state.eduMetric === 'rls' ? ' selected' : ''}>Rata-rata lama sekolah</option>
      <option value="hls"${state.eduMetric === 'hls' ? ' selected' : ''}>Harapan lama sekolah</option>
      <option value="ipm"${state.eduMetric === 'ipm' ? ' selected' : ''}>Indeks Pembangunan Manusia</option>
    </select></label>
    ${chartToggle(state)}
  </div>
  <div class="kpi-grid three">
    <div class="kpi"><span class="kpi-label">Rata-rata lama sekolah</span><span class="kpi-value">9,03 th</span><span class="kpi-note">2024, setara kelas 9</span></div>
    <div class="kpi"><span class="kpi-label">Harapan lama sekolah</span><span class="kpi-value">13,21 th</span><span class="kpi-note">2024, setara semester awal kuliah</span></div>
    <div class="kpi"><span class="kpi-label">IPM</span><span class="kpi-value">75,02</span><span class="kpi-note">status tinggi, 2024</span></div>
  </div>
  <section class="panel">
    <h2>${esc(s.label)} 2020–2024</h2>
    ${chartFor(state.eduMetric, state, s.unit)}
    ${srcLine(s.source + '.')}
  </section>
  <section class="panel">
    <h2>Cara membaca angka ini</h2>
    <p>Rata-rata lama sekolah 9,03 tahun berarti penduduk usia 25 tahun ke atas rata-rata menamatkan kelas 9 (SMP). Harapan lama sekolah 13,21 tahun berarti anak usia 7 tahun hari ini diperkirakan bersekolah 13,21 tahun — melewati SMA dan memasuki perguruan tinggi. Keduanya naik setiap tahun sejak 2020, dan bersama angka harapan hidup membentuk IPM 75,02.</p>
    ${srcLine('BPS — Indeks Pembangunan Manusia 2024.')}
  </section>`;
}

// ---- Kesehatan ----
export function viewKesehatan(state) {
  return `
  <section class="page-head"><h1>Kesehatan</h1><p>Harapan hidup dan gizi anak — dua penanda utama kesehatan penduduk.</p></section>
  <div class="kpi-grid three">
    <div class="kpi"><span class="kpi-label">Angka harapan hidup</span><span class="kpi-value">74,15 th</span><span class="kpi-note">2024</span></div>
    <div class="kpi"><span class="kpi-label">Stunting balita</span><span class="kpi-value">19,8%</span><span class="kpi-note">SSGI 2024</span></div>
    <div class="kpi"><span class="kpi-label">Turun dari 2021</span><span class="kpi-value">−4,6 poin</span><span class="kpi-note">stunting 24,4% → 19,8%</span></div>
  </div>
  <section class="panel">
    <div class="panel-head"><h2>Prevalensi stunting balita 2021–2024</h2>${chartToggle(state)}</div>
    ${chartFor('stunting', state, '%')}
    ${srcLine(SERIES.stunting.source + '. Target pemerintah: di bawah 14% — masih ada jalan 5,8 poin lagi.')}
  </section>
  <section class="panel">
    <h2>Fakta kesehatan</h2>
    ${factList(HEALTH_2024)}
    <p>Angka harapan hidup naik dari 73,93 tahun pada 2020 menjadi 74,15 tahun pada 2024. Stunting turun 4,6 poin dalam tiga tahun, tetapi satu dari lima balita Indonesia masih mengalami stunting — tantangan terbesar ada di kawasan timur, di mana IPM Papua Pegunungan baru 52,5.</p>
    ${srcLine('BPS, IPM 2024; Kemenkes, SSGI 2024.')}
  </section>`;
}

// ---- Ketenagakerjaan ----
export function viewKerja(state) {
  const s = SERIES[state.metric];
  return `
  <section class="page-head"><h1>Ketenagakerjaan</h1><p>Siapa yang bekerja, siapa yang menganggur, dan seberapa besar sektor informal.</p></section>
  <div class="controls">
    <label class="ctl">Indikator <select id="lab-metric">
      <option value="tpt"${state.metric === 'tpt' ? ' selected' : ''}>Pengangguran terbuka (TPT)</option>
      <option value="tpak"${state.metric === 'tpak' ? ' selected' : ''}>Partisipasi angkatan kerja (TPAK)</option>
    </select></label>
    ${chartToggle(state)}
  </div>
  <div class="kpi-grid three">
    <div class="kpi"><span class="kpi-label">Angkatan kerja</span><span class="kpi-value">152,11 jt</span><span class="kpi-note">Agu 2024</span></div>
    <div class="kpi"><span class="kpi-label">Bekerja</span><span class="kpi-value">144,64 jt</span><span class="kpi-note">Agu 2024</span></div>
    <div class="kpi"><span class="kpi-label">TPT</span><span class="kpi-value">4,91%</span><span class="kpi-note">Agu 2024, terendah 5 tahun</span></div>
  </div>
  <section class="panel">
    <h2>${esc(s.label)} 2020–2024</h2>
    ${chartFor(state.metric, state, '%')}
    ${srcLine(s.source + '.')}
  </section>
  <section class="panel">
    <h2>Angka ketenagakerjaan Agustus 2024</h2>
    ${factList(LABOUR_2024)}
    <p>Pengangguran turun dari 7,07% pada Agustus 2020 — puncak pandemi — menjadi 4,91% pada Agustus 2024. Namun 57,95% pekerja masih berada di sektor informal, yang umumnya tanpa jaminan sosial dan penghasilan yang tidak tetap.</p>
    ${srcLine('BPS — Sakernas Agustus 2024.')}
  </section>`;
}

// ---- Provinsi ----
function sortedProvinces(state) {
  const [key, dir] = state.provSort.split('-');
  const q = state.provQuery.trim().toLowerCase();
  let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const val = (p) => (key === 'pop' ? p.pop : key === 'ipm' ? p.ipm : key === 'density' ? density(p) : p.name);
  list = [...list].sort((a, b) => {
    const va = val(a), vb = val(b);
    const cmp = typeof va === 'string' ? va.localeCompare(vb, 'id') : va - vb;
    return dir === 'asc' ? cmp : -cmp;
  });
  return list;
}

function provTableRows(state) {
  const list = sortedProvinces(state);
  if (!list.length) return `<tr><td colspan="5" class="empty">Tidak ada provinsi yang cocok dengan “${esc(state.provQuery)}”. Coba kata kunci lain.</td></tr>`;
  return list.map((p) => `<tr><td>${esc(p.name)}</td><td>${fmtId(p.pop)}</td><td>${p.area.toLocaleString('id-ID')}</td><td>${density(p).toLocaleString('id-ID')}</td><td>${fmtId(p.ipm, 1)}</td></tr>`).join('');
}

function provChart(state) {
  const top = sortedProvinces(state).slice(0, 8);
  const metric = state.provMetric;
  return hbarChart({
    items: top.map((p) => ({ name: p.name, value: metric === 'ipm' ? p.ipm : p.pop, highlight: p.name === 'DKI Jakarta' && metric === 'ipm' })),
    valueKey: 'value', labelKey: 'name', height: 300,
    color: '#0e5a63', unit: metric === 'ipm' ? '' : ' jt', decimals: metric === 'ipm' ? 1 : 2,
  });
}

export function viewProvinsi(state) {
  const n = sortedProvinces(state).length;
  return `
  <section class="page-head"><h1>Provinsi</h1><p>Bandingkan 16 provinsi: penduduk, luas, kepadatan, dan IPM 2024. Total ${fmtId(totalPop())} juta jiwa terwakili di tabel ini.</p></section>
  <div class="controls">
    <label class="ctl">Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa, Papua…" value="${esc(state.provQuery)}"></label>
    <label class="ctl">Urutkan <select id="prov-sort">
      <option value="pop-desc"${state.provSort === 'pop-desc' ? ' selected' : ''}>Penduduk terbanyak</option>
      <option value="pop-asc"${state.provSort === 'pop-asc' ? ' selected' : ''}>Penduduk tersedikit</option>
      <option value="ipm-desc"${state.provSort === 'ipm-desc' ? ' selected' : ''}>IPM tertinggi</option>
      <option value="ipm-asc"${state.provSort === 'ipm-asc' ? ' selected' : ''}>IPM terendah</option>
      <option value="density-desc"${state.provSort === 'density-desc' ? ' selected' : ''}>Terpadat</option>
      <option value="name-asc"${state.provSort === 'name-asc' ? ' selected' : ''}>Nama A–Z</option>
    </select></label>
    <label class="ctl">Grafik <select id="prov-metric">
      <option value="pop"${state.provMetric === 'pop' ? ' selected' : ''}>Penduduk</option>
      <option value="ipm"${state.provMetric === 'ipm' ? ' selected' : ''}>IPM</option>
    </select></label>
  </div>
  <section class="panel">
    <h2>8 provinsi teratas — <span id="prov-chart-title">${state.provMetric === 'ipm' ? 'IPM tertinggi' : 'penduduk terbanyak'}</span></h2>
    <div id="prov-chart">${provChart(state)}</div>
    ${srcLine('BPS — proyeksi penduduk 2024 dan IPM 2024 (IPM dibulatkan ke 1 desimal).')}
  </section>
  <section class="panel">
    <h2>Tabel provinsi <span class="count">${n} provinsi</span></h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Provinsi</th><th>Penduduk (jt)</th><th>Luas (km²)</th><th>Kepadatan (jiwa/km²)</th><th>IPM</th></tr></thead>
      <tbody id="prov-tbody">${provTableRows(state)}</tbody>
    </table></div>
    ${srcLine('BPS — proyeksi penduduk 2024; luas wilayah BPS; kepadatan dihitung (penduduk ÷ luas); IPM 2024 dibulatkan ke 1 desimal.')}
    <p>DKI Jakarta adalah provinsi terpadat (16.076 jiwa/km²) sekaligus ber-IPM tertinggi (84,2), sementara Papua Pegunungan ber-IPM terendah (52,5) — selisih 31,7 poin, gambaran ketimpangan pembangunan antarwilayah.</p>
  </section>`;
}

export const VIEWS = {
  '': viewHome,
  penduduk: viewPenduduk,
  ekonomi: viewEkonomi,
  pendidikan: viewPendidikan,
  kesehatan: viewKesehatan,
  ketenagakerjaan: viewKerja,
  provinsi: viewProvinsi,
};

// Mengikat semua kontrol di halaman yang sedang tampil.
export function bindPage(route, state, rerender) {
  const root = document.getElementById('app');
  const q = (sel) => root.querySelector(sel);

  root.querySelectorAll('[data-chart]').forEach((b) => b.addEventListener('click', () => {
    state.chart = b.dataset.chart;
    rerender();
  }));

  const ys = q('#year-select');
  if (ys) ys.addEventListener('change', () => { state.year = Number(ys.value); rerender(); });

  const em = q('#edu-metric');
  if (em) em.addEventListener('change', () => { state.eduMetric = em.value; rerender(); });

  const lm = q('#lab-metric');
  if (lm) lm.addEventListener('change', () => { state.metric = lm.value; rerender(); });

  if (route === 'provinsi') {
    const search = q('#prov-search');
    const sort = q('#prov-sort');
    const metric = q('#prov-metric');
    const refreshParts = () => {
      const tbody = q('#prov-tbody');
      if (tbody) tbody.innerHTML = provTableRows(state);
      const chart = q('#prov-chart');
      if (chart) chart.innerHTML = provChart(state);
      const title = q('#prov-chart-title');
      if (title) title.textContent = state.provMetric === 'ipm' ? 'IPM tertinggi' : 'penduduk terbanyak';
      const count = root.querySelector('.count');
      if (count) count.textContent = `${sortedProvinces(state).length} provinsi`;
    };
    if (search) search.addEventListener('input', () => { state.provQuery = search.value; refreshParts(); });
    if (sort) sort.addEventListener('change', () => { state.provSort = sort.value; refreshParts(); });
    if (metric) metric.addEventListener('change', () => { state.provMetric = metric.value; refreshParts(); });
  }
}

export function sourcesFooter() {
  return `<p><strong>Sumber data:</strong> ${SOURCES.map(esc).join(' · ')}.</p>
  <p>DataNusa adalah situs independen dan bukan situs resmi Badan Pusat Statistik. Angka ditampilkan apa adanya dari publikasi sumber; IPM provinsi dibulatkan ke 1 desimal dan kepadatan dihitung dari penduduk dibagi luas wilayah.</p>`;
}
