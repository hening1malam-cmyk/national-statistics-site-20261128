// main.js — bootstrap DataNusa: router hash, render halaman, nav aktif.

import { PAGES, VIEWS, DEFAULT_STATE, bindPage, sourcesFooter } from './views.js';

const state = { ...DEFAULT_STATE };
const app = document.getElementById('app');
const nav = document.getElementById('nav');
const footerSources = document.getElementById('sources');

nav.innerHTML = PAGES.map((p) => `<a href="#/${p.route}" data-route="${p.route}">${p.label}</a>`).join('');
footerSources.innerHTML = sourcesFooter();

function route() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return Object.prototype.hasOwnProperty.call(VIEWS, hash) ? hash : '';
}

function render() {
  const r = route();
  document.title = r ? `${PAGES.find((p) => p.route === r).label} — DataNusa` : 'DataNusa — Statistik Indonesia';
  nav.querySelectorAll('a').forEach((a) => a.classList.toggle('active', a.dataset.route === r));
  app.innerHTML = VIEWS[r](state);
  bindPage(r, state, render);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
