// China by Numbers — data.
//
// Every figure is a published figure from the National Bureau of Statistics
// of China (annual Statistical Communiqué and China Statistical Yearbook),
// or from a provincial statistical communiqué where a row says so. Values
// are rounded for display; the source and year of each series are recorded
// beside it. Figures are nominal yuan unless a row says "real" or "%".

export const META = {
  country: 'China',
  latestYear: 2024,
  publisher: 'National Bureau of Statistics of China',
  updated: 'Figures as published for 2024 (communiqué of 28 February 2025)',
};

// Headline indicators for the overview cards.
export const KEY_INDICATORS = [
  { id: 'gdp', label: 'GDP', value: '134.91', unit: 'trillion yuan', change: '+5.0%', changeDir: 'up', note: '2024, real growth on 2023', source: 'NBS, 2024' },
  { id: 'gdp-pc', label: 'GDP per person', value: '95,749', unit: 'yuan', change: '+5.1%', changeDir: 'up', note: '2024, about US$13,400', source: 'NBS, 2024' },
  { id: 'pop', label: 'Population', value: '1,408.28', unit: 'million', change: '−1.39m', changeDir: 'down', note: 'Year-end 2024; third yearly fall', source: 'NBS, 2024' },
  { id: 'cpi', label: 'Consumer prices (CPI)', value: '+0.2%', unit: 'year on year', change: 'flat', changeDir: 'flat', note: '2024 average; food prices fell 0.6%', source: 'NBS, 2024' },
  { id: 'jobs', label: 'Urban jobless rate', value: '5.1%', unit: 'surveyed average', change: '−0.1 pt', changeDir: 'up', note: '2024 average, from 5.2% in 2023', source: 'NBS, 2024' },
  { id: 'income', label: 'Income per person', value: '41,314', unit: 'yuan a year', change: '+5.3%', changeDir: 'up', note: 'Disposable income, 2024, nominal', source: 'NBS, 2024' },
];

// GDP, nominal, trillion yuan, 2015–2024, with real growth.
export const GDP_SERIES = {
  title: 'Gross domestic product',
  unit: 'trillion yuan',
  source: 'NBS annual data, 2015–2024',
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  values: [68.89, 74.64, 83.20, 91.93, 98.65, 101.36, 114.92, 120.47, 126.06, 134.91],
  growth: [6.9, 6.7, 6.9, 6.7, 6.0, 2.2, 8.6, 3.0, 5.2, 5.0],
};

// GDP by sector, 2024, billion yuan.
export const GDP_SECTORS = {
  title: 'GDP by sector, 2024',
  unit: 'billion yuan',
  source: 'NBS, 2024',
  rows: [
    { name: 'Primary — farming, forestry, fishing, mining of raw materials', value: 9141.4, share: 6.8, color: '#2e7d4f' },
    { name: 'Secondary — manufacturing and construction', value: 49208.7, share: 36.5, color: '#0e7c7b' },
    { name: 'Tertiary — services', value: 76558.3, share: 56.7, color: '#d98a1f' },
  ],
};

// Population at year-end, million, 2015–2024.
export const POP_SERIES = {
  title: 'Population at year-end',
  unit: 'million people',
  source: 'NBS annual data, 2015–2024',
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  values: [1374.62, 1382.71, 1390.08, 1395.38, 1400.05, 1411.78, 1412.60, 1411.75, 1409.67, 1408.28],
};

// Age structure, year-end 2024.
export const AGE_2024 = {
  title: 'Age structure, end of 2024',
  unit: 'million people',
  source: 'NBS, 2024',
  rows: [
    { name: 'Aged 0–15', value: 235.85, share: 16.7, color: '#0e7c7b' },
    { name: 'Aged 16–59 (working age)', value: 857.98, share: 60.9, color: '#2e7d4f' },
    { name: 'Aged 60 and over', value: 310.31, share: 22.0, color: '#d98a1f' },
    { name: 'Aged 65 and over (of the above)', value: 220.23, share: 15.6, color: '#b3402e' },
  ],
};

// Consumer prices, % year on year.
export const CPI_SERIES = {
  title: 'Consumer price inflation',
  unit: '% change on a year earlier',
  source: 'NBS annual data, 2020–2024',
  years: [2020, 2021, 2022, 2023, 2024],
  values: [2.5, 0.9, 2.0, 0.2, 0.2],
};

// Surveyed urban unemployment rate, annual average, %.
export const UNEMPLOYMENT_SERIES = {
  title: 'Surveyed urban unemployment rate',
  unit: '% (annual average)',
  source: 'NBS annual data, 2020–2024',
  years: [2020, 2021, 2022, 2023, 2024],
  values: [5.6, 5.1, 5.6, 5.2, 5.1],
};

// Disposable income per person, yuan.
export const INCOME_SERIES = {
  title: 'Disposable income per person',
  unit: 'yuan a year',
  source: 'NBS annual data, 2020–2024',
  years: [2020, 2021, 2022, 2023, 2024],
  values: [32189, 35128, 36883, 39218, 41314],
  urban2024: 54188,
  rural2024: 23119,
};

// Goods trade, total imports + exports, trillion yuan.
export const TRADE_SERIES = {
  title: 'Trade in goods (imports + exports)',
  unit: 'trillion yuan',
  source: 'NBS / General Administration of Customs, 2020–2024',
  years: [2020, 2021, 2022, 2023, 2024],
  values: [32.16, 39.10, 42.07, 41.76, 43.85],
  exports2024: 25.45,
  imports2024: 18.39,
};

// Retail sales of consumer goods, trillion yuan.
export const RETAIL_SERIES = {
  title: 'Retail sales of consumer goods',
  unit: 'trillion yuan',
  source: 'NBS annual data, 2020–2024',
  years: [2020, 2021, 2022, 2023, 2024],
  values: [39.20, 44.08, 43.97, 47.15, 48.79],
};

// Fixed-asset investment, trillion yuan. 2023 is on a revised scope, so the
// 2022–2023 step is not like-for-like; the note travels with the chart.
export const INVESTMENT_SERIES = {
  title: 'Fixed-asset investment',
  unit: 'trillion yuan',
  source: 'NBS annual data, 2020–2024',
  note: 'The 2023 figure is on a revised statistical scope and is not directly comparable with 2022.',
  years: [2020, 2021, 2022, 2023, 2024],
  values: [51.89, 54.45, 57.21, 50.31, 51.44],
};

// R&D spending, trillion yuan.
export const RD_SERIES = {
  title: 'Research and development spending',
  unit: 'trillion yuan',
  source: 'NBS annual data, 2020–2024',
  years: [2020, 2021, 2022, 2023, 2024],
  values: [2.44, 2.80, 3.09, 3.33, 3.61],
  share2024: 2.68,
};

// Grain output, million tonnes.
export const GRAIN_SERIES = {
  title: 'Grain output',
  unit: 'million tonnes',
  source: 'NBS annual data, 2020–2024',
  years: [2020, 2021, 2022, 2023, 2024],
  values: [669.49, 682.85, 686.53, 695.41, 706.50],
};

// Provinces and municipalities by GDP, 2024. Sources: provincial statistical
// communiqués, 2024. Growth is real growth on 2023.
export const REGIONS = [
  { name: 'Guangdong', gdp: 14163.8, growth: 3.5, pop: 127.8 },
  { name: 'Jiangsu', gdp: 13707.0, growth: 5.8, pop: 85.3 },
  { name: 'Shandong', gdp: 9856.6, growth: 5.7, pop: 101.7 },
  { name: 'Zhejiang', gdp: 9010.2, growth: 5.5, pop: 66.3 },
  { name: 'Sichuan', gdp: 6471.9, growth: 5.7, pop: 83.5 },
  { name: 'Henan', gdp: 6352.1, growth: 5.1, pop: 98.1 },
  { name: 'Hubei', gdp: 6001.3, growth: 5.8, pop: 58.0 },
  { name: 'Fujian', gdp: 5772.6, growth: 5.5, pop: 41.9 },
  { name: 'Shanghai', gdp: 5392.7, growth: 5.0, pop: 24.8 },
  { name: 'Hunan', gdp: 5323.0, growth: 4.8, pop: 65.8 },
  { name: 'Anhui', gdp: 5068.7, growth: 5.6, pop: 61.1 },
  { name: 'Beijing', gdp: 4984.3, growth: 5.2, pop: 21.8 },
  { name: 'Hebei', gdp: 4753.9, growth: 5.4, pop: 73.9 },
  { name: 'Chongqing', gdp: 3219.3, growth: 5.7, pop: 32.1 },
  { name: 'Yunnan', gdp: 3155.0, growth: 3.3, pop: 46.6 },
  { name: 'Liaoning', gdp: 3261.2, growth: 5.1, pop: 41.9 },
];

// The full indicator table for the data explorer: value per year, 2020–2024.
export const INDICATORS = [
  { name: 'GDP', unit: 'trillion yuan', values: { 2020: 101.36, 2021: 114.92, 2022: 120.47, 2023: 126.06, 2024: 134.91 }, source: 'NBS' },
  { name: 'GDP per person', unit: 'yuan', values: { 2020: 72000, 2021: 81370, 2022: 85698, 2023: 89358, 2024: 95749 }, source: 'NBS' },
  { name: 'GDP, primary sector', unit: 'billion yuan', values: { 2020: 7803.1, 2021: 8328.5, 2022: 8833.7, 2023: 8995.7, 2024: 9141.4 }, source: 'NBS' },
  { name: 'GDP, secondary sector', unit: 'billion yuan', values: { 2020: 38356.1, 2021: 45178.7, 2022: 49048.6, 2023: 48238.7, 2024: 49208.7 }, source: 'NBS' },
  { name: 'GDP, tertiary sector', unit: 'billion yuan', values: { 2020: 55199.5, 2021: 61424.3, 2022: 62561.4, 2023: 68823.8, 2024: 76558.3 }, source: 'NBS' },
  { name: 'Population, year-end', unit: 'million', values: { 2020: 1411.78, 2021: 1412.60, 2022: 1411.75, 2023: 1409.67, 2024: 1408.28 }, source: 'NBS' },
  { name: 'Urbanisation rate', unit: '% of population', values: { 2020: 63.89, 2021: 64.72, 2022: 65.22, 2023: 66.16, 2024: 67.00 }, source: 'NBS' },
  { name: 'Life expectancy at birth', unit: 'years', values: { 2020: 77.93, 2021: 78.2, 2022: 78.6, 2023: 78.6, 2024: 79.0 }, source: 'NBS' },
  { name: 'Disposable income per person', unit: 'yuan', values: { 2020: 32189, 2021: 35128, 2022: 36883, 2023: 39218, 2024: 41314 }, source: 'NBS' },
  { name: 'Disposable income, urban', unit: 'yuan', values: { 2020: 43834, 2021: 47412, 2022: 49283, 2023: 51821, 2024: 54188 }, source: 'NBS' },
  { name: 'Disposable income, rural', unit: 'yuan', values: { 2020: 17131, 2021: 18931, 2022: 20133, 2023: 21691, 2024: 23119 }, source: 'NBS' },
  { name: 'Consumer prices (CPI)', unit: '% change', values: { 2020: 2.5, 2021: 0.9, 2022: 2.0, 2023: 0.2, 2024: 0.2 }, source: 'NBS' },
  { name: 'Surveyed urban unemployment', unit: '% average', values: { 2020: 5.6, 2021: 5.1, 2022: 5.6, 2023: 5.2, 2024: 5.1 }, source: 'NBS' },
  { name: 'Trade in goods, total', unit: 'trillion yuan', values: { 2020: 32.16, 2021: 39.10, 2022: 42.07, 2023: 41.76, 2024: 43.85 }, source: 'NBS / Customs' },
  { name: 'Exports of goods', unit: 'trillion yuan', values: { 2020: 17.93, 2021: 21.73, 2022: 23.97, 2023: 23.77, 2024: 25.45 }, source: 'NBS / Customs' },
  { name: 'Imports of goods', unit: 'trillion yuan', values: { 2020: 14.23, 2021: 17.37, 2022: 18.10, 2023: 17.99, 2024: 18.39 }, source: 'NBS / Customs' },
  { name: 'Retail sales of consumer goods', unit: 'trillion yuan', values: { 2020: 39.20, 2021: 44.08, 2022: 43.97, 2023: 47.15, 2024: 48.79 }, source: 'NBS' },
  { name: 'Fixed-asset investment', unit: 'trillion yuan', values: { 2020: 51.89, 2021: 54.45, 2022: 57.21, 2023: 50.31, 2024: 51.44 }, source: 'NBS' },
  { name: 'R&D spending', unit: 'trillion yuan', values: { 2020: 2.44, 2021: 2.80, 2022: 3.09, 2023: 3.33, 2024: 3.61 }, source: 'NBS' },
  { name: 'Grain output', unit: 'million tonnes', values: { 2020: 669.49, 2021: 682.85, 2022: 686.53, 2023: 695.41, 2024: 706.50 }, source: 'NBS' },
  { name: 'New-energy vehicle output', unit: 'million vehicles', values: { 2020: 1.37, 2021: 3.54, 2022: 7.06, 2023: 9.59, 2024: 12.89 }, source: 'NBS / industry data' },
  { name: 'Mobile phone subscriptions', unit: 'million', values: { 2020: 1593.0, 2021: 1642.0, 2022: 1683.0, 2023: 1728.0, 2024: 1798.0 }, source: 'MIIT' },
];

// Short "latest releases" items for the overview page.
export const RELEASES = [
  { date: '28 Feb 2025', title: 'Statistical Communiqué on 2024', text: 'GDP grew 5.0% to 134.91 trillion yuan; population fell by 1.39 million to 1,408.28 million.', href: '#/economy' },
  { date: '17 Jan 2025', title: '2024 annual data release', text: 'Disposable income per person reached 41,314 yuan; surveyed urban unemployment averaged 5.1%.', href: '#/people' },
  { date: '14 Jan 2025', title: '2024 foreign trade', text: 'Goods trade totalled 43.85 trillion yuan, up 5.0%; exports rose 7.1% to 25.45 trillion yuan.', href: '#/economy' },
  { date: 'Dec 2024', title: 'Grain output passes 700m tonnes', text: 'Grain output reached 706.5 million tonnes, up 1.6% — the first year above 700 million tonnes.', href: '#/data' },
];

// Release calendar shown on the Sources page.
export const CALENDAR = [
  { when: 'Mid-January', what: 'Annual data release: GDP, population, income, jobs for the year just ended' },
  { when: 'Late February', what: 'Statistical Communiqué on the previous year' },
  { when: 'Quarterly', what: 'Quarterly GDP and monthly indicators (industrial output, retail, trade, prices)' },
  { when: 'Every 10 years', what: 'Population census (last: 2020); economic census every 5 years' },
];
