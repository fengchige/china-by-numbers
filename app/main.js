// China by Numbers — router and boot.
//
// Hash routes: #/ (overview), #/economy, #/people, #/regions, #/data,
// #/about. Each route renders into #app, marks its nav link active, and
// wires up the controls of the view it just rendered.

import { renderAbout, renderData, renderEconomy, renderHome, renderPeople, renderRegions, wireData, wireRegions } from './views.js';

const ROUTES = {
  '': { render: renderHome },
  economy: { render: renderEconomy },
  people: { render: renderPeople },
  regions: { render: renderRegions, wire: wireRegions },
  data: { render: renderData, wire: wireData },
  about: { render: renderAbout },
};

const app = document.getElementById('app');

function route() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  const entry = ROUTES[hash] || ROUTES[''];
  app.innerHTML = entry.render();
  if (entry.wire) entry.wire(app);
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === (hash || 'home'));
  });
  document.title = document.querySelector('#app h1')
    ? `${document.querySelector('#app h1').textContent} — China by Numbers`
    : 'China by Numbers — National Statistics Explorer';
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
