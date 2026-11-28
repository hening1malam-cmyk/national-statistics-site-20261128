// DataNusa — satu sumber data untuk seluruh situs.
// Semua angka berasal dari publikasi Badan Pusat Statistik (BPS):
// Statistik Indonesia 2025, Berita Resmi Statistik, IPM 2024,
// Sakernas Agustus 2024, dan Survei Status Gizi Indonesia (SSGI) 2024.
// IPM provinsi dibulatkan ke 1 desimal. Kepadatan = penduduk / luas (dihitung).

export const META = {
  name: 'DataNusa',
  tagline: 'Statistik Indonesia, dibaca dengan mudah.',
  country: 'Indonesia',
  updated: 'November 2026',
};

export const SOURCES = [
  'BPS — Statistik Indonesia 2025',
  'BPS — Berita Resmi Statistik (pertumbuhan ekonomi, inflasi, kemiskinan, ketenagakerjaan)',
  'BPS — Indeks Pembangunan Manusia 2024',
  'BPS — Survei Angkatan Kerja Nasional (Sakernas) Agustus 2024',
  'Kemenkes — Survei Status Gizi Indonesia (SSGI) 2024',
];

// Deret tahunan nasional, 2020–2024.
export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  pendudukJuta: { label: 'Penduduk (juta jiwa)', unit: 'juta jiwa', values: [270.20, 272.68, 275.77, 278.69, 281.60], source: 'BPS, proyeksi penduduk' },
  tumbuhPdb: { label: 'Pertumbuhan ekonomi (% y-on-y)', unit: '%', values: [-2.07, 3.70, 5.31, 5.05, 5.03], source: 'BPS, Berita Resmi Statistik' },
  inflasi: { label: 'Inflasi (% y-on-y, Desember)', unit: '%', values: [1.68, 1.87, 5.51, 2.61, 1.57], source: 'BPS, Berita Resmi Statistik' },
  miskin: { label: 'Penduduk miskin (% , September)', unit: '%', values: [10.19, 9.71, 9.57, 9.03, 8.57], source: 'BPS, Berita Resmi Statistik' },
  tpt: { label: 'Tingkat pengangguran terbuka (% , Agustus)', unit: '%', values: [7.07, 6.49, 5.86, 5.32, 4.91], source: 'BPS, Sakernas Agustus' },
  tpak: { label: 'Tingkat partisipasi angkatan kerja (% , Agustus)', unit: '%', values: [67.77, 68.08, 68.63, 69.48, 69.03], source: 'BPS, Sakernas Agustus' },
  ipm: { label: 'Indeks Pembangunan Manusia', unit: 'poin', values: [71.94, 72.29, 73.37, 74.39, 75.02], source: 'BPS, IPM 2024' },
  rls: { label: 'Rata-rata lama sekolah (tahun)', unit: 'tahun', values: [8.42, 8.56, 8.69, 8.77, 9.03], source: 'BPS, IPM 2024' },
  hls: { label: 'Harapan lama sekolah (tahun)', unit: 'tahun', values: [12.98, 13.10, 13.10, 13.15, 13.21], source: 'BPS, IPM 2024' },
  eksporMiliarUsd: { label: 'Ekspor (miliar USD)', unit: 'miliar USD', values: [163.19, 231.61, 291.90, 258.82, 264.70], source: 'BPS, Statistik Perdagangan Luar Negeri' },
  stunting: { label: 'Prevalensi stunting balita (%)', unit: '%', values: [null, 24.4, 21.6, 21.5, 19.8], source: 'Kemenkes, SSGI (2021–2024)' },
};

// Angka kunci 2024 untuk kartu KPI di Beranda.
export const KPI_2024 = [
  { key: 'penduduk', label: 'Penduduk', value: '281,6 jt', note: 'jiwa, proyeksi 2024', series: 'pendudukJuta' },
  { key: 'pdb', label: 'Pertumbuhan ekonomi', value: '5,03%', note: 'y-on-y, 2024', series: 'tumbuhPdb' },
  { key: 'inflasi', label: 'Inflasi', value: '1,57%', note: 'y-on-y, Des 2024', series: 'inflasi' },
  { key: 'miskin', label: 'Penduduk miskin', value: '8,57%', note: '24,06 jt jiwa, Sep 2024', series: 'miskin' },
  { key: 'tpt', label: 'Pengangguran terbuka', value: '4,91%', note: '7,47 jt jiwa, Agu 2024', series: 'tpt' },
  { key: 'ipm', label: 'Indeks Pembangunan Manusia', value: '75,02', note: 'status tinggi, 2024', series: 'ipm' },
];

export const ECONOMY_2024 = [
  { label: 'PDB harga berlaku', value: 'Rp22.139,2 triliun', source: 'BPS 2024' },
  { label: 'PDB per kapita', value: 'Rp78,6 juta', source: 'BPS 2024' },
  { label: 'Ekspor', value: 'USD 264,70 miliar', source: 'BPS 2024' },
  { label: 'Impor', value: 'USD 233,66 miliar', source: 'BPS 2024' },
  { label: 'Surplus neraca perdagangan', value: 'USD 31,04 miliar', source: 'BPS 2024' },
  { label: 'Realisasi investasi', value: 'Rp1.714,2 triliun', source: 'BKPM 2024' },
  { label: 'Gini ratio', value: '0,379', source: 'BPS, Sep 2024' },
];

export const POPULATION_2024 = [
  { label: 'Laju pertumbuhan penduduk', value: '1,11% per tahun', source: 'BPS 2024' },
  { label: 'Kepadatan penduduk', value: '147 jiwa/km²', source: 'BPS 2024 (dihitung)' },
  { label: 'Usia median', value: '30,3 tahun', source: 'BPS 2024' },
  { label: 'Luas wilayah daratan', value: '±1,9 juta km²', source: 'BPS' },
];

export const AGE_GROUPS_2024 = [
  { label: '0–14 tahun', share: 23.9, color: '#0e5a63' },
  { label: '15–64 tahun', share: 68.9, color: '#e9a319' },
  { label: '65 tahun ke atas', share: 7.2, color: '#c96f4a' },
];

export const LABOUR_2024 = [
  { label: 'Angkatan kerja', value: '152,11 jt jiwa', source: 'BPS, Sakernas Agu 2024' },
  { label: 'Bekerja', value: '144,64 jt jiwa', source: 'BPS, Sakernas Agu 2024' },
  { label: 'Penganggur', value: '7,47 jt jiwa', source: 'BPS, Sakernas Agu 2024' },
  { label: 'Pekerja informal', value: '57,95%', source: 'BPS, Sakernas Agu 2024' },
  { label: 'TPAK', value: '69,03%', source: 'BPS, Sakernas Agu 2024' },
];

export const HEALTH_2024 = [
  { label: 'Angka harapan hidup', value: '74,15 tahun', source: 'BPS, IPM 2024' },
  { label: 'Prevalensi stunting balita', value: '19,8%', source: 'Kemenkes, SSGI 2024' },
  { label: 'IPM komponen kesehatan', value: '74,15 tahun', source: 'BPS, IPM 2024' },
];

// Provinsi: penduduk 2024 (juta), luas (km²), IPM 2024 (1 desimal).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, area: 37040, ipm: 75.6 },
  { name: 'Jawa Timur', pop: 41.81, area: 47803, ipm: 75.3 },
  { name: 'Jawa Tengah', pop: 37.89, area: 32801, ipm: 74.8 },
  { name: 'Sumatera Utara', pop: 16.04, area: 72981, ipm: 74.8 },
  { name: 'Banten', pop: 12.43, area: 9663, ipm: 76.0 },
  { name: 'DKI Jakarta', pop: 10.68, area: 664, ipm: 84.2 },
  { name: 'Sulawesi Selatan', pop: 9.46, area: 46717, ipm: 75.4 },
  { name: 'Lampung', pop: 9.32, area: 34623, ipm: 73.5 },
  { name: 'Sumatera Selatan', pop: 9.16, area: 91592, ipm: 73.7 },
  { name: 'Riau', pop: 7.06, area: 87024, ipm: 75.3 },
  { name: 'Sumatera Barat', pop: 5.86, area: 42013, ipm: 75.4 },
  { name: 'Bali', pop: 4.44, area: 5780, ipm: 78.4 },
  { name: 'Kalimantan Timur', pop: 4.03, area: 127347, ipm: 79.9 },
  { name: 'DI Yogyakarta', pop: 3.75, area: 3133, ipm: 82.0 },
  { name: 'Papua', pop: 1.08, area: 82680, ipm: 63.0 },
  { name: 'Papua Pegunungan', pop: 1.48, area: 51213, ipm: 52.5 },
];

export const fmtId = (n, decimals = 2) =>
  n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export const density = (p) => Math.round((p.pop * 1_000_000) / p.area);

export const totalPop = () => PROVINCES.reduce((s, p) => s + p.pop, 0);
