// China by Numbers — views.
//
// One render function per route. Each returns HTML for #app and wires up
// its own controls after it is placed in the page (search boxes, sorting,
// province comparison, CSV download). All figures come from data.js.

import {
  AGE_2024, CALENDAR, CPI_SERIES, GDP_SECTORS, GDP_SERIES, GRAIN_SERIES,
  INCOME_SERIES, INDICATORS, INVESTMENT_SERIES, KEY_INDICATORS, META,
  POP_SERIES, RD_SERIES, REGIONS, RELEASES, RETAIL_SERIES, TRADE_SERIES,
  UNEMPLOYMENT_SERIES,
} from './data.js';
import { barChart, donutChart, hbarChart, lineChart } from './charts.js';

function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function fmtNum(v) {
  return typeof v === 'number' ? v.toLocaleString('en-US') : v;
}

function statCard(ind) {
  const arrow = ind.changeDir === 'up' ? '▲' : ind.changeDir === 'down' ? '▼' : '—';
  const cls = ind.changeDir === 'up' ? 'up' : ind.changeDir === 'down' ? 'down' : '';
  return `<article class="card">
    <h3>${esc(ind.label)}</h3>
    <div class="big num">${esc(ind.value)} <small>${esc(ind.unit)}</small></div>
    <div class="sub"><span class="${cls}">${arrow} ${esc(ind.change)}</span> · ${esc(ind.note)}</div>
    <div class="sub fine">Source: ${esc(ind.source)}</div>
  </article>`;
}

function chartPanel(title, note, svg, source) {
  return `<section class="panel">
    <h3 class="chart-title">${esc(title)}</h3>
    <p class="chart-note">${esc(note)}</p>
    ${svg}
    <p class="source-line">Source: ${esc(source)}</p>
  </section>`;
}

// ---- Overview ------------------------------------------------------------

export function renderHome() {
  const cards = KEY_INDICATORS.map(statCard).join('');
  const releases = RELEASES.map((r) => `<li><a href="${r.href}">
    <span><span class="link-title">${esc(r.title)}</span><br><span class="small">${esc(r.text)}</span></span>
    <span class="link-sub num">${esc(r.date)}</span></a></li>`).join('');
  return `
  <section class="hero">
    <p class="kicker">National statistics · ${esc(META.country)}</p>
    <h1>China, in numbers.</h1>
    <p class="lede">Population, the economy, jobs, prices, trade and the provinces — the
    figures a country runs on, charted and sourced, in one place. Every number
    names where it came from and which year it describes.</p>
    <span class="updated">Latest release: 2024 annual data · ${esc(META.updated)}</span>
  </section>
  <section class="cards" aria-label="Key indicators, 2024">${cards}</section>
  <div class="grid2">
    ${chartPanel('The economy kept growing', 'GDP, trillion yuan, 2015–2024', barChart(GDP_SERIES), GDP_SERIES.source)}
    ${chartPanel('A smaller population, three years running', 'People at year-end, million, 2015–2024', lineChart(POP_SERIES), POP_SERIES.source)}
  </div>
  <section class="panel">
    <h2>Latest releases</h2>
    <ul class="link-list">${releases}</ul>
  </section>
  <section class="panel">
    <h2>Start exploring</h2>
    <ul class="link-list">
      <li><a href="#/economy"><span class="link-title">Economy</span><span class="link-sub">GDP, trade, investment, prices</span></a></li>
      <li><a href="#/people"><span class="link-title">People</span><span class="link-sub">Population, age, income, jobs</span></a></li>
      <li><a href="#/regions"><span class="link-title">Regions</span><span class="link-sub">Compare the provinces by GDP</span></a></li>
      <li><a href="#/data"><span class="link-title">Data explorer</span><span class="link-sub">Every indicator, 2020–2024, searchable</span></a></li>
    </ul>
  </section>`;
}

// ---- Economy -------------------------------------------------------------

export function renderEconomy() {
  const sectorRows = GDP_SECTORS.rows.map((r) => ({ ...r, short: r.name.split(' — ')[0] }));
  return `
  <section class="hero">
    <p class="kicker">Economy</p>
    <h1>The economy in 2024</h1>
    <p class="lede">GDP reached 134.91 trillion yuan, up 5.0% in real terms. Services now
    make up 56.7% of the economy; goods trade hit a record 43.85 trillion yuan.</p>
  </section>
  <div class="grid2">
    ${chartPanel('Ten years of growth', 'GDP, trillion yuan, 2015–2024', barChart(GDP_SERIES), GDP_SERIES.source)}
    ${chartPanel('What the economy is made of', 'GDP by sector, 2024', donutChart(sectorRows, { centre: '134.91', centreSub: 'trillion yuan' }), GDP_SECTORS.source)}
  </div>
  <div class="grid2">
    ${chartPanel('Trade keeps setting records', 'Goods trade, trillion yuan, 2020–2024', barChart(TRADE_SERIES, { color: '#2e7d4f' }), TRADE_SERIES.source)}
    ${chartPanel('What households spent', 'Retail sales, trillion yuan, 2020–2024', lineChart(RETAIL_SERIES, { color: '#d98a1f' }), RETAIL_SERIES.source)}
  </div>
  <div class="grid2">
    ${chartPanel('Investment steadied', 'Fixed-asset investment, trillion yuan, 2020–2024', barChart(INVESTMENT_SERIES, { color: '#0e7c7b' }), INVESTMENT_SERIES.source + '. ' + INVESTMENT_SERIES.note)}
    ${chartPanel('Research keeps rising', 'R&D spending, trillion yuan, 2020–2024', lineChart(RD_SERIES, { color: '#b3402e' }), RD_SERIES.source + '. R&D was 2.68% of GDP in 2024.')}
  </div>
  <div class="grid2">
    ${chartPanel('Prices barely moved', 'Consumer price inflation, % on a year earlier', lineChart(CPI_SERIES, { color: '#2e7d4f' }), CPI_SERIES.source)}
    ${chartPanel('Jobs: the rate eased', 'Surveyed urban unemployment, % annual average', lineChart(UNEMPLOYMENT_SERIES, { color: '#0e7c7b' }), UNEMPLOYMENT_SERIES.source)}
  </div>
  <section class="panel">
    <h2>Trade in 2024, in one line</h2>
    <p>Exports of <strong class="num">25.45 trillion yuan</strong> (+7.1%) and imports of
    <strong class="num">18.39 trillion yuan</strong> (+2.3%) left a goods surplus of
    <strong class="num">7.06 trillion yuan</strong>. New-energy vehicle output reached
    <strong class="num">12.89 million</strong>, and grain output passed 700 million tonnes
    for the first time, at <strong class="num">706.5 million tonnes</strong>.</p>
    <p class="source-line">Sources: NBS 2024 communiqué; General Administration of Customs.</p>
  </section>`;
}

// ---- People --------------------------------------------------------------

export function renderPeople() {
  const ageRows = AGE_2024.rows.map((r) => ({ name: r.name, value: r.value, color: r.color }));
  return `
  <section class="hero">
    <p class="kicker">People</p>
    <h1>1.41 billion people, getting older</h1>
    <p class="lede">The population fell for a third straight year in 2024, to 1,408.28 million.
    One person in five is now 60 or older, and two in three live in a town or city.</p>
  </section>
  <div class="grid2">
    ${chartPanel('The population turns', 'People at year-end, million, 2015–2024', lineChart(POP_SERIES), POP_SERIES.source)}
    ${chartPanel('Who lives here', 'Age structure, end of 2024, million people', hbarChart(ageRows, { label: AGE_2024.title, format: (v) => `${fmtNum(v)}m` }), AGE_2024.source)}
  </div>
  <div class="grid2">
    ${chartPanel('Incomes keep climbing', 'Disposable income per person, yuan a year, 2020–2024', lineChart(INCOME_SERIES, { color: '#2e7d4f' }), INCOME_SERIES.source)}
    <section class="panel">
      <h3 class="chart-title">The town–country gap</h3>
      <p class="chart-note">Disposable income per person, 2024</p>
      <p><span class="big" style="font-family: Georgia, serif; font-size: 1.9rem;">54,188 <small style="font-size: 0.95rem;">yuan</small></span><br>
      <span class="small">Urban residents, 2024</span></p>
      <p><span class="big" style="font-family: Georgia, serif; font-size: 1.9rem;">23,119 <small style="font-size: 0.95rem;">yuan</small></span><br>
      <span class="small">Rural residents, 2024 — the urban figure is 2.34 times the rural one</span></p>
      <p class="source-line">Source: NBS, 2024. Life expectancy at birth reached 79.0 years in 2024.</p>
    </section>
  </div>
  <section class="panel">
    <h2>How the country is changing</h2>
    <p><strong>Urbanisation reached 67.0%</strong> in 2024, up from 63.9% in 2020 — about
    two in three people now live in towns and cities. Births fell to 9.54 million in 2024
    while deaths were 10.93 million, a natural decrease of 1.39 million people. The
    working-age population (16–59) stood at 857.98 million, 60.9% of everyone.</p>
    <p class="source-line">Source: NBS, 2024.</p>
  </section>`;
}

// ---- Regions -------------------------------------------------------------

let regionQuery = '';
let regionSort = { key: 'gdp', dir: -1 };
let regionCompare = new Set();

function regionRows() {
  let rows = REGIONS.filter((r) => r.name.toLowerCase().includes(regionQuery.toLowerCase()));
  const { key, dir } = regionSort;
  rows = [...rows].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0) * dir);
  return rows;
}

function regionTableHtml() {
  const rows = regionRows().map((r) => {
    const checked = regionCompare.has(r.name) ? 'checked' : '';
    const national = ((r.gdp / 134908.4) * 100).toFixed(1);
    return `<tr>
      <td><label><input type="checkbox" data-compare="${esc(r.name)}" ${checked}> ${esc(r.name)}</label></td>
      <td class="num">${fmtNum(r.gdp)}</td>
      <td class="num">${national}%</td>
      <td class="num">+${r.growth.toFixed(1)}%</td>
      <td class="num">${fmtNum(r.pop)}</td>
    </tr>`;
  }).join('');
  return `<div class="table-wrap"><table>
    <thead><tr>
      <th><button data-sort="name">Province ⇅</button></th>
      <th class="num"><button data-sort="gdp">GDP, bn yuan ⇅</button></th>
      <th class="num">Share of China</th>
      <th class="num"><button data-sort="growth">Growth 2024 ⇅</button></th>
      <th class="num"><button data-sort="pop">People, m ⇅</button></th>
    </tr></thead>
    <tbody>${rows || '<tr><td colspan="5">No province matches that search.</td></tr>'}</tbody>
  </table></div>`;
}

function compareHtml() {
  const picked = REGIONS.filter((r) => regionCompare.has(r.name));
  if (picked.length === 0) return '<p class="small">Tick up to three provinces in the table to compare them here.</p>';
  const bars = picked.map((r) => ({ name: r.name, value: r.gdp, color: '#0e7c7b' }));
  return `<p class="small">GDP, billion yuan, 2024</p>${hbarChart(bars, { label: 'Province comparison', format: (v) => fmtNum(v) })}
  <p class="small">${picked.map((r) => `${esc(r.name)} grew ${r.growth.toFixed(1)}% in 2024`).join(' · ')}</p>`;
}

export function renderRegions() {
  const top10 = [...REGIONS].sort((a, b) => b.gdp - a.gdp).slice(0, 10)
    .map((r) => ({ name: r.name, value: r.gdp }));
  return `
  <section class="hero">
    <p class="kicker">Regions</p>
    <h1>Two provinces top 13 trillion yuan</h1>
    <p class="lede">Guangdong (14,163.8 billion yuan) and Jiangsu (13,707.0 billion) lead the
    country. Search the table, sort it, or tick provinces to compare them side by side.</p>
  </section>
  ${chartPanel('The ten biggest provincial economies', 'GDP, billion yuan, 2024', hbarChart(top10, { label: 'Top 10 provinces by GDP', format: (v) => fmtNum(v) }), 'Provincial statistical communiqués, 2024')}
  <section class="panel">
    <div class="section-head"><h2>All provinces in the table</h2><span class="small">16 provinces and municipalities shown</span></div>
    <div class="controls">
      <label>Search <input type="search" id="region-search" placeholder="Type a province name…" value="${esc(regionQuery)}" aria-label="Search provinces"></label>
      <button class="ghost" id="region-clear">Clear</button>
    </div>
    <div id="region-table">${regionTableHtml()}</div>
    <p class="source-line">Source: provincial statistical communiqués, 2024. GDP in billion yuan; people in millions at year-end 2024. Shares are of national GDP, 134,908.4 billion yuan.</p>
  </section>
  <section class="panel">
    <h2>Compare provinces</h2>
    <div id="region-compare">${compareHtml()}</div>
  </section>`;
}

export function wireRegions(root) {
  const search = root.querySelector('#region-search');
  const table = root.querySelector('#region-table');
  const compare = root.querySelector('#region-compare');
  const refresh = () => {
    table.innerHTML = regionTableHtml();
    compare.innerHTML = compareHtml();
  };
  search.addEventListener('input', () => { regionQuery = search.value; refresh(); });
  root.querySelector('#region-clear').addEventListener('click', () => {
    regionQuery = ''; search.value = ''; refresh(); search.focus();
  });
  table.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-sort]');
    if (btn) {
      const key = btn.dataset.sort;
      regionSort = regionSort.key === key
        ? { key, dir: -regionSort.dir }
        : { key, dir: key === 'name' ? 1 : -1 };
      refresh();
    }
  });
  table.addEventListener('change', (ev) => {
    const box = ev.target.closest('[data-compare]');
    if (!box) return;
    if (box.checked) {
      if (regionCompare.size >= 3) { box.checked = false; return; }
      regionCompare.add(box.dataset.compare);
    } else regionCompare.delete(box.dataset.compare);
    compare.innerHTML = compareHtml();
  });
}

// ---- Data explorer --------------------------------------------------------

let dataQuery = '';

function indicatorRows() {
  const q = dataQuery.toLowerCase();
  return INDICATORS.filter((ind) => ind.name.toLowerCase().includes(q) || ind.unit.toLowerCase().includes(q));
}

function indicatorTableHtml() {
  const rows = indicatorRows().map((ind) => {
    const cells = [2020, 2021, 2022, 2023, 2024].map((y) => `<td class="num">${fmtNum(ind.values[y])}</td>`).join('');
    return `<tr><td>${esc(ind.name)}</td><td>${esc(ind.unit)}</td>${cells}<td>${esc(ind.source)}</td></tr>`;
  }).join('');
  return `<div class="table-wrap"><table>
    <thead><tr><th>Indicator</th><th>Unit</th><th class="num">2020</th><th class="num">2021</th><th class="num">2022</th><th class="num">2023</th><th class="num">2024</th><th>Source</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="8">No indicator matches that search.</td></tr>'}</tbody>
  </table></div>`;
}

function downloadCsv() {
  const head = 'Indicator,Unit,2020,2021,2022,2023,2024,Source\n';
  const body = INDICATORS.map((ind) => {
    const vals = [2020, 2021, 2022, 2023, 2024].map((y) => ind.values[y]).join(',');
    return `"${ind.name}","${ind.unit}",${vals},"${ind.source}"`;
  }).join('\n');
  const blob = new Blob([head + body], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'china-by-numbers-indicators-2020-2024.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export function renderData() {
  return `
  <section class="hero">
    <p class="kicker">Data explorer</p>
    <h1>Every indicator, 2020–2024</h1>
    <p class="lede">Twenty-two headline indicators in one table. Search it, or download the
    whole table as a CSV file to work with yourself.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label>Search <input type="search" id="data-search" placeholder="Try “trade”, “income”, “grain”… " value="${esc(dataQuery)}" aria-label="Search indicators"></label>
      <button id="data-csv">Download CSV</button>
      <button class="ghost" id="data-clear">Clear</button>
    </div>
    <div id="data-table">${indicatorTableHtml()}</div>
    <p class="source-line">Sources: National Bureau of Statistics of China; General Administration of Customs; Ministry of Industry and Information Technology. Figures are rounded; see <a href="#/about">Sources &amp; methods</a> for notes, including the 2023 investment-scope revision.</p>
  </section>`;
}

export function wireData(root) {
  const search = root.querySelector('#data-search');
  const table = root.querySelector('#data-table');
  search.addEventListener('input', () => { dataQuery = search.value; table.innerHTML = indicatorTableHtml(); });
  root.querySelector('#data-clear').addEventListener('click', () => {
    dataQuery = ''; search.value = ''; table.innerHTML = indicatorTableHtml(); search.focus();
  });
  root.querySelector('#data-csv').addEventListener('click', downloadCsv);
}

// ---- Sources -------------------------------------------------------------

export function renderAbout() {
  const calendar = CALENDAR.map((c) => `<li><a href="#/data"><span class="link-title">${esc(c.when)}</span><span class="link-sub">${esc(c.what)}</span></a></li>`).join('');
  return `
  <section class="hero">
    <p class="kicker">Sources &amp; methods</p>
    <h1>Where every number comes from</h1>
    <p class="lede">A statistics site is only as good as its sources. This page lists them
    all, explains the methods, and says what is rounded or revised.</p>
  </section>
  <section class="panel">
    <h2>Sources</h2>
    <p><strong>National Bureau of Statistics of China (NBS)</strong> — Statistical
    Communiqué on 2024 National Economic and Social Development (28 February 2025) and
    China Statistical Yearbook 2024. This is the source of the GDP, population, income,
    price, jobs, investment, R&amp;D and grain figures on this site.</p>
    <p><strong>General Administration of Customs</strong> — 2024 foreign trade data,
    via the NBS communiqué: total goods trade 43.85 trillion yuan, exports 25.45 trillion,
    imports 18.39 trillion.</p>
    <p><strong>Provincial bureaus of statistics</strong> — 2024 provincial statistical
    communiqués for the Regions table.</p>
    <p><strong>Ministry of Industry and Information Technology (MIIT)</strong> — mobile
    phone subscriptions.</p>
  </section>
  <section class="panel">
    <h2>Methods and notes</h2>
    <p><strong>Growth rates are real</strong> (price-adjusted) unless a figure says
    “nominal”. GDP is nominal yuan; GDP per person divides nominal GDP by the
    mid-year population.</p>
    <p><strong>Fixed-asset investment, 2023:</strong> the 2023 figure (50.31 trillion
    yuan) is on a revised statistical scope and is not directly comparable with 2022
    (57.21 trillion). The chart carries this note.</p>
    <p><strong>Rounding:</strong> figures are rounded to the precision shown; shares
    and growth rates are computed from unrounded values, so a column may not sum
    exactly. Population for 2020 is census-based.</p>
    <p><strong>Unemployment:</strong> the surveyed urban unemployment rate is a
    monthly survey average, not the registered unemployment rate.</p>
  </section>
  <section class="panel">
    <h2>Release calendar</h2>
    <ul class="link-list">${calendar}</ul>
  </section>
  <div class="callout teal">
    <strong>About this site.</strong> China by Numbers is an independent explorer built
    to make national statistics readable: charts first, tables second, and a source
    beside every figure. It is not affiliated with the National Bureau of Statistics.
  </div>`;
}
