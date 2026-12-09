const $ = (selector) => document.querySelector(selector);
const svgNS = 'http://www.w3.org/2000/svg';
const percent = (n) => n.toFixed(1) + '%';
const count = (n) => n.toLocaleString('en-US');
const smallObservationNote = 'Small observation count. Interpret this estimate with care.';

const sectionMenu = $('.section-menu');
const compactNavigation = matchMedia('(max-width: 979px)');
const syncNavigation = () => { sectionMenu.open = !compactNavigation.matches; };
compactNavigation.addEventListener('change', syncNavigation);
syncNavigation();
sectionMenu.addEventListener('click', (event) => {
  if (compactNavigation.matches && event.target.closest('nav a')) sectionMenu.open = false;
});
sectionMenu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && compactNavigation.matches && sectionMenu.open) {
    sectionMenu.open = false;
    sectionMenu.querySelector('summary').focus();
  }
});

function svgElement(tag, attributes, label) {
  const element = document.createElementNS(svgNS, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  if (label !== undefined) element.textContent = label;
  return element;
}

function table(target, headings, rows) {
  const element = document.createElement('table');
  const header = element.createTHead().insertRow();
  for (const heading of headings) {
    const cell = document.createElement('th');
    cell.scope = 'col';
    cell.textContent = heading;
    header.append(cell);
  }
  const body = element.createTBody();
  for (const row of rows) {
    const line = body.insertRow();
    for (const value of row) line.insertCell().textContent = value;
  }
  $(target).append(element);
}

function quarter(date) {
  return 'Q' + Math.ceil(Number(date.slice(5, 7)) / 3);
}

table('#trend-table', ['Survey quarter', 'Published share (%)'],
  surveys.quarters.map(([date, value]) => [quarter(date) + ' ' + date.slice(0, 4), value]));

function drawTrend() {
  const container = $('#trend-chart');
  const width = container.clientWidth;
  const compact = width < 480;
  const left = 37, right = width - (compact ? 16 : 23);
  const top = 26, baseline = compact ? 156 : 198;
  const height = baseline + 53;
  const y = (value) => baseline - (baseline - top) * value / 50;
  const svg = svgElement('svg', {
    viewBox: `0 0 ${width} ${height}`, role: 'img',
    'aria-label': 'Quarterly workplace GenAI adoption from Q3 2024 through Q3 2026. Exact values are available below.'
  });
  const defs = svgElement('defs', {});
  const gradient = svgElement('linearGradient', {id: 'trend-wash', x2: 0, y2: 1});
  gradient.append(svgElement('stop', {offset: 0, 'stop-color': '#d9e8ef'}), svgElement('stop', {offset: 1, 'stop-color': '#d9e8ef', 'stop-opacity': 0}));
  defs.append(gradient);
  svg.append(defs);
  for (let tick = 0; tick <= 50; tick += 10) {
    svg.append(svgElement('line', {x1: left, x2: right, y1: y(tick), y2: y(tick), class: 'gridline'}));
    svg.append(svgElement('text', {x: left - 7, y: y(tick) + 4, 'text-anchor': 'end'}, tick + '%'));
  }
  const points = surveys.quarters.map(([date, value], index, rows) => ({
    date, value, x: left + (right - left) * index / (rows.length - 1), y: y(value)
  }));
  const coordinates = points.map((p) => `${p.x},${p.y}`).join(' ');
  svg.append(svgElement('polygon', {points: `${left},${baseline} ${coordinates} ${right},${baseline}`, fill: 'url(#trend-wash)'}));
  svg.append(svgElement('path', {d: `M${left} ${top}V${baseline}H${right}`, class: 'axis'}));
  svg.append(svgElement('polyline', {points: coordinates, class: 'trend-line'}));
  for (const [index, point] of points.entries()) {
    svg.append(svgElement('circle', {cx: point.x, cy: point.y, r: 3.5, class: 'trend-point'}));
    svg.append(svgElement('text', {
      x: point.x,
      y: point.y + (compact && index % 2 ? 18 : -9),
      'text-anchor': index === 0 ? 'start' : 'middle',
      class: 'trend-value'
    }, percent(point.value)));
    svg.append(svgElement('text', {x: point.x, y: baseline + 20, 'text-anchor': 'middle'}, quarter(point.date)));
  }
  for (const year of ['2024', '2025', '2026']) {
    const group = points.filter((point) => point.date.startsWith(year));
    svg.append(svgElement('text', {x: (group[0].x + group.at(-1).x) / 2, y: baseline + 41, 'text-anchor': 'middle', class: 'year'}, year));
  }
  container.replaceChildren(svg);
}

const accessories = [
  ['47-2000', '#f2d6a9', '<path d="M8 34a24 24 0 0 1 48 0l5 6c-16 6-42 6-58 0Z"/><path d="M24 32V18m16 14V18" fill="none"/>'],
  ['35-2000', '#f0e7e1', '<path d="m16 31 3 15h27l2-15c17-4 10-23-2-19-5-9-23-9-28 0C4 8 1 27 16 31ZM18 39h29"/>'],
  ['25-1000', '#b5cbd8', '<path d="M15 26v15q17 11 34 0V26M3 23l29-11 29 11-29 12Z"/><path d="M55 25v19" fill="none"/>'],
  ['15-1200', '#d6e5ec', '<path d="M6 24h52M26 26q6-5 12 0" fill="none"/><circle cx="16" cy="28" r="11"/><circle cx="48" cy="28" r="11"/>'],
  ['29-1000', '#edcdd2', '<path d="M14 14v9a16 16 0 0 0 32 0v-9M30 39v7q0 8 10 8t10-11" fill="none"/><circle cx="50" cy="38" r="5"/><circle cx="14" cy="13" r="3"/><circle cx="46" cy="13" r="3"/>'],
  ['45-2000', '#c9d9c6', '<path d="M9 34c-3-28 45-31 47 0l-1 7-29-1c-12 6-19 5-25 1Z"/><path d="M21 36c0-15 8-24 14-24m7 26c1-9-3-21-7-26" fill="none"/>'],
  ['11-1000', '#adc5cf', '<rect x="10" y="22" width="44" height="28" rx="4"/><path d="M24 22v-7h16v7M10 33q22 12 44 0m-26 5h8" fill="none"/>'],
  ['27-3000', '#d2dce2', '<path d="M13 35V27a19 19 0 0 1 38 0v8m0 5q0 11-14 11" fill="none" stroke-width="3"/><rect x="9" y="29" width="11" height="14" rx="4"/><rect x="44" y="29" width="11" height="14" rx="4"/>'],
  ['19-1000', '#cbded3', '<path d="M23 9h18m-15 0v17L15 45q-3 6 4 7h26q7-1 4-7L38 26V9M20 39h24"/><circle cx="30" cy="43" r="2"/><circle cx="37" cy="47" r="2"/>'],
  ['27-1000', '#ead2cf', '<path d="M43 13C14 5 2 41 24 48c10 3 6-11 13-12 20 0 27-16 6-23Z"/><circle cx="24" cy="23" r="3" fill="#95b8aa"/><circle cx="33" cy="18" r="3" fill="#aac2d7"/><circle cx="44" cy="21" r="3" fill="#e5b795"/><circle cx="18" cy="33" r="3" fill="#b39bad"/>'],
  ['13-2000', '#e3d9b7', '<rect x="18" y="8" width="28" height="44" rx="4"/><rect x="22" y="13" width="20" height="10" rx="1" fill="#fbf9f7"/><path d="M23 30h3m5 0h3m5 0h3m-19 7h3m5 0h3m5 0h3m-19 7h3m5 0h3m5 0h3" fill="none" stroke-width="2"/>'],
  ['25-4000', '#d6c7df', '<path d="M10 15q12-4 22 4 10-8 22-4v27q-13-4-22 4-9-8-22-4Zm22 4v27M15 24q7-1 13 3m8 0q6-4 13-3M15 31q7-1 13 3m8 0q6-4 13-3"/>'],
  ['49-3000', '#d5dbdc', '<path d="M37 10a12 12 0 0 0-10 15L11 42a5 5 0 0 0 7 7l17-17A12 12 0 0 0 50 19l-8 5-6-6 5-8Z"/>'],
  ['53-3000', '#eddbbd', '<circle cx="32" cy="30" r="22"/><circle cx="32" cy="30" r="16" fill="#fbf9f7"/><path d="M17 28h30M32 32v14" fill="none" stroke-width="4"/><circle cx="32" cy="30" r="6"/>']
];
const personShape = '<circle cx="12" cy="6" r="4.6"/><path d="M7 12h10a3 3 0 0 1 3 3v11a1.7 1.7 0 0 1-3.4 0v-9h-1v17a2 2 0 0 1-4 0V24h-1v10a2 2 0 0 1-4 0V17h-1v9a1.7 1.7 0 0 1-3.4 0V15A3 3 0 0 1 7 12Z"/>';
const person = `<svg viewBox="0 0 24 37" focusable="false">${personShape}</svg>`;
const occupation = $('#occupation');
const occupationByCode = new Map(surveys.occupations.map((item) => [item.soc_code, item]));
const alphabeticalOccupations = [...surveys.occupations].sort((a, b) => a.soc_name.localeCompare(b.soc_name));
let quizCode = '15-1200';
function matchesSearch(query, ...terms) {
  return terms.some((term) => term.toLowerCase().includes(query.trim().toLowerCase()));
}
function populatePicker(select, rows, labelKey, valueKey, current) {
  select.replaceChildren(...rows.map((row) => new Option(row[labelKey], row[valueKey])));
  select.value = current;
  if (select.selectedIndex < 0) {
    const placeholder = new Option(rows.length ? 'Choose a match' : 'No matches', '');
    placeholder.disabled = true;
    select.add(placeholder, 0);
    placeholder.selected = true;
  }
  select.disabled = rows.length === 0;
}
for (const item of alphabeticalOccupations) occupation.add(new Option(item.soc_name, item.soc_code));
const shortcuts = [];
for (const [code, fill, shape] of accessories) {
  const button = document.createElement('button');
  const name = occupationByCode.get(code).soc_name;
  button.type = 'button';
  button.dataset.code = code;
  button.setAttribute('aria-label', name);
  button.innerHTML = `<svg viewBox="0 0 64 60" aria-hidden="true" fill="${fill}">${shape}</svg>`;
  const label = document.createElement('span');
  label.className = 'occupation-icon-label';
  label.setAttribute('aria-hidden', 'true');
  label.textContent = name;
  button.append(label);
  button.onclick = () => chooseOccupation(code);
  shortcuts.push(button);
  $('#accessories').append(button);
}
function chooseOccupation(code) {
  const changed = quizCode !== code;
  quizCode = code;
  occupation.value = code;
  $('#selected-occupation').textContent = occupationByCode.get(code).soc_name;
  for (const button of shortcuts) button.setAttribute('aria-pressed', button.dataset.code === code);
  if (!changed) return;
  hideEstimate();
  document.dispatchEvent(new Event('quiz-occupation-change'));
}
occupation.onchange = () => { if (occupation.value) chooseOccupation(occupation.value); };
chooseOccupation('15-1200');

const guess = $('#guess');
const predictionPeople = Array.from({length: 10}, (_, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `Predict ${index + 1} out of 10`);
  button.innerHTML = person;
  button.onclick = () => {
    guess.value = index + 1;
    updateGuess();
  };
  return button;
});
$('#people').append(...predictionPeople);
function hideEstimate() {
  $('#result').hidden = true;
  $('#estimate-details').replaceChildren();
}
function updateGuess() {
  predictionPeople.forEach((icon, index) => {
    icon.classList.toggle('guessed', index < Number(guess.value));
    icon.setAttribute('aria-pressed', index + 1 === Number(guess.value));
  });
  const label = guess.value + ' out of 10';
  $('#guess-value').textContent = label;
  guess.setAttribute('aria-valuetext', label + ' workers');
  hideEstimate();
}
guess.oninput = updateGuess;
updateGuess();
$('#reveal').onclick = () => {
  const item = occupationByCode.get(quizCode);
  const estimate = item.adoption_rate * 100;
  const prediction = Number(guess.value) * 10;
  const heading = document.createElement('strong');
  heading.textContent = `${item.soc_name} · ${percent(estimate)} report using GenAI for work`;
  const comparison = document.createElement('p');
  const difference = prediction - estimate;
  const direction = difference > 0 ? 'higher' : 'lower';
  const roundedDifference = Math.abs(difference).toFixed(1);
  const distance = roundedDifference === '0.0' ? 'less than 0.1' : roundedDifference;
  const comparisonText = difference === 0 ? 'Your guess matched the survey estimate.'
    : `Your guess was ${distance} percentage points ${direction} than the survey estimate.`;
  comparison.textContent = `You guessed ${guess.value} out of 10 (${prediction}%). ${comparisonText}`;
  const pictogram = document.createElement('p');
  pictogram.className = 'note';
  pictogram.textContent = 'A partial figure illustrates a fraction of one person out of ten. Use the percentage for the estimate.';
  const source = document.createElement('p');
  source.className = 'source';
  const rps = document.createElement('a');
  rps.href = 'https://sites.google.com/view/covid-rps/data';
  rps.textContent = 'RPS occupation index';
  source.append(rps, ' · Aug 2025–May 2026');
  const observations = document.createElement('p');
  observations.className = 'source';
  observations.textContent = `${count(item.number_observations)} unweighted RPS respondent observations`;
  const icons = Array.from({length: 10}, (_, index) => {
    const fraction = Math.max(0, Math.min(1, estimate / 10 - index));
    const icon = svgElement('svg', {viewBox: '0 0 24 37', 'data-fraction': fraction});
    // Clip a second copy of the figure along its width for a proportional illustration.
    icon.innerHTML = `<defs><clipPath id="estimate-clip-${index}"><rect width="${24 * fraction}" height="37"/></clipPath></defs><g>${personShape}</g><g clip-path="url(#estimate-clip-${index})" class="estimated-fill">${personShape}</g>`;
    return icon;
  });
  $('#estimate-people').replaceChildren(...icons);
  $('#result').hidden = false;
  const details = $('#estimate-details');
  details.replaceChildren(heading, comparison, source, observations, pictogram);
  if (item.number_observations < 50) {
    const warning = document.createElement('p');
    warning.className = 'note';
    warning.textContent = smallObservationNote;
    details.append(warning);
  }
};

function drawStack(target, entries) {
  const chart = $(target);
  chart.replaceChildren();
  chart.style.setProperty('--segments', entries.length);
  const bar = document.createElement('div');
  bar.className = 'segments';
  bar.setAttribute('aria-hidden', 'true');
  const key = document.createElement('ol');
  key.className = 'stack-labels';
  const leaders = svgElement('svg', {viewBox: '0 0 100 24', preserveAspectRatio: 'none', class: 'stack-leaders', 'aria-hidden': 'true'});
  let total = 0;
  entries.forEach(([label, value], index) => {
    const segment = document.createElement('span');
    segment.className = 'swatch swatch-' + index;
    segment.style.width = value + '%';
    bar.append(segment);
    const entry = document.createElement('li');
    const dot = document.createElement('i');
    dot.className = segment.className;
    dot.setAttribute('aria-hidden', 'true');
    const name = document.createElement('span');
    name.textContent = label;
    const amount = document.createElement('strong');
    amount.textContent = value + '%';
    entry.append(dot, name, amount);
    key.append(entry);
    const midpoint = total + value / 2;
    const labelCenter = 100 * (index + 0.5) / entries.length;
    leaders.append(svgElement('path', {d: `M${labelCenter} 1 L${midpoint} 21 V24`}));
    total += value;
  });
  const ends = document.createElement('div');
  ends.className = 'stack-ends';
  ends.setAttribute('aria-hidden', 'true');
  ends.innerHTML = '<span>0%</span><span>100%</span>';
  chart.append(key, leaders, bar, ends);
}

const socMajors = {
  '11': 'Management', '13': 'Business and Financial Operations', '15': 'Computer and Mathematical',
  '17': 'Architecture and Engineering', '19': 'Life, Physical, and Social Science',
  '21': 'Community and Social Service', '23': 'Legal', '25': 'Educational Instruction and Library',
  '27': 'Arts, Design, Entertainment, Sports, and Media', '29': 'Healthcare Practitioners and Technical',
  '31': 'Healthcare Support', '33': 'Protective Service', '35': 'Food Preparation and Serving Related',
  '37': 'Building and Grounds Cleaning and Maintenance', '39': 'Personal Care and Service',
  '41': 'Sales and Related', '43': 'Office and Administrative Support', '45': 'Farming, Fishing, and Forestry',
  '47': 'Construction and Extraction', '49': 'Installation, Maintenance, and Repair',
  '51': 'Production', '53': 'Transportation and Material Moving'
};
const colorGroups = [
  ['Business, office & sales', '#40817a', ['11', '13', '41', '43']],
  ['Science, technology & education', '#8ca7a0', ['15', '17', '19', '25']],
  ['Health, services & creative work', '#dfa398', ['21', '23', '27', '29', '31', '33', '35', '37', '39']],
  ['Trades, production & transport', '#e6ce9f', ['45', '47', '49', '51', '53']]
];
const majorFor = (item) => item.soc_code.slice(0, 2);
const swarm = $('#swarm-chart');
const swarmGroup = $('#swarm-group');
const swarmDots = new Map();
const swarmLabels = new Map();
let swarmSelection = quizCode;

function keyEntry(label, color) {
  const entry = document.createElement('li');
  const swatch = document.createElement('i');
  swatch.style.backgroundColor = color;
  swatch.setAttribute('aria-hidden', 'true');
  entry.append(swatch, label);
  return entry;
}

for (const [code, name] of Object.entries(socMajors)) swarmGroup.add(new Option(code + ' · ' + name, code));
for (const [label, color] of colorGroups) $('#swarm-key').append(keyEntry(label, color));

function showSwarmDetail(code) {
  const detail = $('#swarm-detail');
  const item = occupationByCode.get(code);
  if (!item) {
    detail.textContent = 'No occupations are available in this group.';
    return;
  }
  const title = document.createElement('h3');
  title.textContent = item.soc_name;
  const stats = document.createElement('p');
  stats.textContent = `${percent(item.adoption_rate * 100)} report using GenAI for work`;
  const observations = document.createElement('p');
  observations.className = 'source';
  observations.textContent = `${count(item.number_observations)} unweighted RPS respondent observations`;
  const classification = document.createElement('p');
  classification.className = 'source';
  classification.textContent = `${code} · ${socMajors[majorFor(item)]}${code === quizCode ? ' · Quiz selection' : ''}`;
  detail.replaceChildren(title, stats, observations, classification);
  if (item.number_observations < 50) {
    const warning = document.createElement('p');
    warning.className = 'note';
    warning.textContent = smallObservationNote;
    detail.append(warning);
  }
}

function selectSwarmDot(code) {
  swarmSelection = code;
  for (const [id, dot] of swarmDots) dot.setAttribute('aria-pressed', String(id === code));
  showSwarmDetail(code);
}

function filterSwarm() {
  const matching = [];
  for (const item of surveys.occupations) {
    const code = item.soc_code;
    const visible = !swarmGroup.value || majorFor(item) === swarmGroup.value;
    swarmDots.get(code).classList.toggle('filtered-out', !visible);
    swarmLabels.get(code)?.classList.toggle('filtered-out', !visible);
    if (visible) matching.push(code);
  }
  $('#swarm-count').textContent = `${matching.length} of ${surveys.occupations.length} occupations shown`;
  selectSwarmDot(matching.includes(swarmSelection) ? swarmSelection : matching[0]);
}

function drawSwarm() {
  const width = swarm.clientWidth;
  const top = 22, bottom = 430, left = 42, right = width - 12;
  const middle = (left + right) / 2;
  const dotRadius = width < 370 ? 6 : 8;
  const spacing = 2 * dotRadius + 2;
  const svg = svgElement('svg', {viewBox: `0 0 ${width} 458`, role: 'group',
    'aria-label': 'GenAI use by occupation, from zero to 100 percent'});
  const y = (rate) => bottom - (bottom - top) * rate;
  for (let tick = 0; tick <= 100; tick += 20) {
    const position = y(tick / 100);
    svg.append(svgElement('line', {x1: left, x2: right, y1: position, y2: position, class: 'gridline'}));
    svg.append(svgElement('text', {x: left - 6, y: position + 4, 'text-anchor': 'end'}, tick + '%'));
  }
  const placed = [];
  const order = [...surveys.occupations].sort((a, b) => b.adoption_rate - a.adoption_rate || a.soc_code.localeCompare(b.soc_code));
  swarmDots.clear();
  swarmLabels.clear();
  for (const item of order) {
    const code = item.soc_code;
    const cy = y(item.adoption_rate);
    const neighbors = placed.filter((dot) => Math.abs(dot.cy - cy) < spacing);
    // Candidate x positions touch the edge of a neighbor's exclusion circle.
    const candidates = [middle];
    for (const dot of neighbors) {
      const distance = Math.sqrt(spacing ** 2 - (dot.cy - cy) ** 2);
      candidates.push(dot.cx - distance, dot.cx + distance);
    }
    candidates.sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle) || a - b);
    const cx = candidates.find((x) => neighbors.every((dot) => Math.hypot(dot.cx - x, dot.cy - cy) >= spacing - 1e-6));
    placed.push({cx, cy});
    const [, color] = colorGroups.find(([, , majors]) => majors.includes(majorFor(item)));
    const dot = svgElement('circle', {
      cx, cy, r: dotRadius, fill: color, tabindex: '0', role: 'button', class: 'swarm-dot',
      'data-code': code, 'aria-label': `${item.soc_name}, ${percent(item.adoption_rate * 100)} report using GenAI for work, ${count(item.number_observations)} unweighted RPS respondent observations`
    });
    dot.onpointerenter = dot.onfocus = () => showSwarmDetail(code);
    dot.onpointerleave = dot.onblur = () => showSwarmDetail(swarmSelection);
    dot.onclick = () => selectSwarmDot(code);
    dot.onkeydown = (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      selectSwarmDot(code);
    };
    swarmDots.set(code, dot);
    svg.append(dot);
    if (width > 520 && (item === order[0] || item === order.at(-1))) {
      const label = svgElement('g', {class: 'swarm-label', 'aria-hidden': 'true'});
      const labelY = cy + (item === order[0] ? -17 : 17);
      label.append(
        svgElement('line', {x1: cx + dotRadius, x2: cx + 20, y1: cy, y2: labelY}),
        svgElement('text', {x: cx + 24, y: labelY + 4}, item.soc_name)
      );
      swarmLabels.set(code, label);
      svg.append(label);
    }
  }
  swarm.replaceChildren(svg);
  filterSwarm();
}
swarmGroup.onchange = filterSwarm;
document.addEventListener('quiz-occupation-change', () => {
  swarmSelection = quizCode;
  swarmGroup.value = '';
  if (swarmDots.size) filterSwarm();
});
new ResizeObserver(drawSwarm).observe(swarm);
table('#swarm-table', ['Occupational group', 'GenAI use', 'Observations'],
  alphabeticalOccupations.map((item) => [`${item.soc_name} (${item.soc_code})`, percent(item.adoption_rate * 100), count(item.number_observations)]));

const industry = $('#industry');
for (const {name} of surveys.industries) industry.add(new Option(name));
const frequencyLabels = [
  'Daily',
  'A few times a week or more, but not daily',
  'A few times a year or more, but below a few times a week',
  'Less than a few times a year or never'
];
const frequencyColors = ['#6eaaa1', '#adcbd9', '#d4e4ce', '#e6dadb'];
function updateIndustry() {
  const {name, thresholds: [daily, weekly, yearly]} = surveys.industries.find((row) => row.name === industry.value);
  const values = [daily, weekly - daily, yearly - weekly, 100 - yearly];
  $('#industry-caption').textContent = name;
  const group = name === 'All U.S. employees' ? 'U.S. employees' : name === 'College or University' ? 'college and university employees' : `employees in ${name}`;
  $('#industry-summary').textContent = `Among ${group}, ${yearly}% reported using AI at work at least a few times a year, ${weekly}% at least a few times a week, and ${daily}% daily.`;
  const key = $('#frequency-key');
  key.replaceChildren(...values.map((value, index) => keyEntry(`${frequencyLabels[index]} · ${value}%`, frequencyColors[index])));
  const chart = $('#frequency-chart');
  chart.replaceChildren();
  // Each column's width is its share; each cell takes its share of that column's height.
  const leftShare = values[0] + values[1];
  chart.style.gridTemplateColumns = `minmax(0, ${leftShare}fr) minmax(0, ${100 - leftShare}fr)`;
  for (const start of [0, 2]) {
    const column = document.createElement('div');
    column.className = 'treemap-column';
    column.style.gridTemplateRows = `minmax(0, ${values[start]}fr) minmax(0, ${values[start + 1]}fr)`;
    for (const index of [start, start + 1]) {
      const cell = document.createElement('div');
      cell.className = 'treemap-cell';
      cell.style.backgroundColor = frequencyColors[index];
      const label = document.createElement('span');
      label.textContent = frequencyLabels[index];
      const value = document.createElement('strong');
      value.textContent = values[index] + '%';
      cell.append(label, value);
      column.append(cell);
    }
    chart.append(column);
  }
}
industry.onchange = updateIndustry;
updateIndustry();

const industryComparison = surveys.industries
  .filter(({name}) => name !== 'All U.S. employees')
  .map(({name, thresholds}) => ({name, daily: thresholds[0], yearly: thresholds[2]}))
  .sort((a, b) => b.yearly - a.yearly);

for (const {name, daily, yearly} of industryComparison) {
  const row = document.createElement('div');
  row.className = 'dumbbell-row';
  const label = document.createElement('span');
  label.textContent = name;
  const plot = document.createElement('div');
  plot.className = 'dumbbell-plot';
  plot.style.setProperty('--daily', daily + '%');
  plot.style.setProperty('--yearly', yearly + '%');
  for (const [value, colorClass] of [[daily, 'daily-dot'], [yearly, 'yearly-dot']]) {
    const dot = document.createElement('span');
    dot.className = 'dumbbell-dot ' + colorClass;
    const valueLabel = document.createElement('span');
    valueLabel.textContent = value + '%';
    dot.append(valueLabel);
    plot.append(dot);
  }
  row.append(label, plot);
  $('#industry-dumbbells').append(row);
}
table('#industry-comparison-table', ['Industry', 'Daily', 'At least a few times a year'],
  industryComparison.map(({name, daily, yearly}) => [name, daily + '%', yearly + '%']));

drawStack('#savings-chart', surveys.savings);

const shortNames = [
  ['Reasoning &', 'decisions'], ['Information', 'processing'], ['Coordinating', '& advising'],
  ['Technical', 'activities'], ['Finding', 'information'], ['Communicating'],
  ['Evaluating', 'information'], ['Administering'], ['Physical &', 'manual work']
];
const petalColors = ['#edcbd2', '#d8e5ce', '#cbdde8', '#d9e7d4', '#c7dce9', '#e2d8e8', '#c4d9d2', '#f1ded4', '#e2ead8'];
const labelPositions = [[310, 28], [456, 83], [487, 190], [467, 303], [370, 396], [173, 394], [138, 312], [126, 209], [164, 95]];
const rose = svgElement('svg', {viewBox: '0 0 620 450', role: 'group', 'aria-label': 'Work activity rose chart. Select one of nine categories.'});
const center = [310, 226];
const radius = (rate) => 147 * Math.sqrt(rate / 0.30);
const point = (r, theta) => [center[0] + r * Math.cos(theta), center[1] + r * Math.sin(theta)];
const angle = Math.PI * 2 / 9;
const petals = [];
const categoryButtons = [];
const task = $('#task');
const taskSearch = $('#task-search');
let selectedGroup;
let selectedTask;
function updateTask() {
  const record = selectedGroup.tasks.find((item) => item.dwaid === selectedTask);
  const title = document.createElement('p');
  title.className = 'task-name';
  title.textContent = record.dwatitle;
  const stats = document.createElement('p');
  stats.textContent = `For this specific activity, the estimated GenAI use rate is ${percent(record.adoption_rate * 100)}.`;
  const observations = document.createElement('p');
  observations.className = 'source';
  observations.textContent = `Based on ${count(record.number_observations)} unweighted activity observations. This is not a percentage of all workers.`;
  $('#task-result').replaceChildren(title, stats, observations);
  if (record.number_observations < 50) {
    const note = document.createElement('p');
    note.className = 'note';
    note.textContent = smallObservationNote;
    $('#task-result').append(note);
  }
}
function updateTaskPicker() {
  const matches = selectedGroup.tasks.filter((record) => matchesSearch(taskSearch.value, record.dwatitle, record.dwaid));
  populatePicker(task, matches, 'dwatitle', 'dwaid', selectedTask);
}
taskSearch.oninput = updateTaskPicker;
task.onchange = () => {
  if (!task.value) return;
  selectedTask = task.value;
  updateTask();
};
function selectCategory(index) {
  selectedGroup = surveys.activities[index];
  petals.forEach((petal, position) => petal.setAttribute('aria-pressed', index === position));
  categoryButtons.forEach((button, position) => button.setAttribute('aria-pressed', index === position));
  $('#category').textContent = selectedGroup.bwatitle;
  $('#category-rate').textContent = `GenAI use rate across this category: ${percent(selectedGroup.adoption_rate * 100)}`;
  selectedTask = selectedGroup.tasks[0].dwaid;
  taskSearch.value = '';
  updateTaskPicker();
  updateTask();
}

for (const [index, group] of surveys.activities.entries()) {
  const theta = -Math.PI / 2 + index * angle;
  const r = radius(group.adoption_rate);
  const start = point(r, theta - angle / 2);
  const end = point(r, theta + angle / 2);
  const tip = point(r, theta);
  const [x, y] = labelPositions[index];
  const right = x > center[0];
  const top = index === 0;
  const anchor = top || index === 4 || index === 5 ? 'middle' : right ? 'start' : 'end';
  const lineEnd = anchor === 'middle' ? [x, top ? y + 42 : y - 14] : [x + (right ? -8 : 8), y + 10];
  const petal = svgElement('g', {tabindex: '0', role: 'button', class: 'petal', 'aria-label': group.bwatitle + ', ' + percent(group.adoption_rate * 100)});
  petal.append(svgElement('path', {
    d: `M${center}L${start}A${r},${r} 0 0 1 ${end}Z`, fill: petalColors[index], class: 'sector'
  }));
  petal.append(svgElement('path', {d: `M${tip} L${lineEnd}`, class: 'petal-leader'}));
  const lines = [...shortNames[index], percent(group.adoption_rate * 100)];
  lines.forEach((line, row) => petal.append(svgElement('text', {x, y: y + row * 16, 'text-anchor': anchor}, line)));
  petal.addEventListener('click', () => selectCategory(index));
  petal.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    selectCategory(index);
  });
  petals.push(petal);
  rose.append(petal);
  const button = document.createElement('button');
  button.type = 'button';
  const dot = document.createElement('i');
  dot.style.background = petalColors[index];
  dot.setAttribute('aria-hidden', 'true');
  button.append(dot, shortNames[index].join(' ') + ' · ' + percent(group.adoption_rate * 100));
  button.onclick = () => selectCategory(index);
  categoryButtons.push(button);
  $('#mobile-categories').append(button);
}
for (const tick of [0.10, 0.20, 0.30]) {
  const r = radius(tick);
  rose.append(svgElement('circle', {cx: center[0], cy: center[1], r, class: 'rose-ring', 'aria-hidden': 'true'}));
  rose.append(svgElement('text', {x: center[0] - 4, y: center[1] - r + 11, 'text-anchor': 'end', class: 'ring-label', 'aria-hidden': 'true'}, Math.round(tick * 100) + '%'));
}
$('#rose-chart').append(rose);
const narrowRose = matchMedia('(max-width: 600px)');
function fitRose() {
  rose.setAttribute('viewBox', narrowRose.matches ? '151 67 318 318' : '0 0 620 450');
}
narrowRose.addEventListener('change', fitRose);
fitRose();
selectCategory(4);
table('#activity-table', ['Broad activity', 'GenAI use', 'Observations'],
  surveys.activities.map((group) => [group.bwatitle, percent(group.adoption_rate * 100), count(group.number_observations)]));

new ResizeObserver(drawTrend).observe($('#trend-chart'));
