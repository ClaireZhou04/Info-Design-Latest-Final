const $ = (selector) => document.querySelector(selector);
const svgNS = 'http://www.w3.org/2000/svg';
const percent = (n) => n.toFixed(1) + '%';
const count = (n) => n.toLocaleString('en-US');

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
      'text-anchor': compact && index === 0 ? 'start' : 'middle',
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
  ['45-2000', '#c9d9c6', '<path d="M9 34c-3-28 45-31 47 0l-1 7-29-1c-12 6-19 5-25 1Z"/><path d="M21 36c0-15 8-24 14-24m7 26c1-9-3-21-7-26" fill="none"/>']
];
const personShape = '<circle cx="12" cy="6" r="4.6"/><path d="M7 12h10a3 3 0 0 1 3 3v11a1.7 1.7 0 0 1-3.4 0v-9h-1v17a2 2 0 0 1-4 0V24h-1v10a2 2 0 0 1-4 0V17h-1v9a1.7 1.7 0 0 1-3.4 0V15A3 3 0 0 1 7 12Z"/>';
const person = `<svg viewBox="0 0 24 37" focusable="false">${personShape}</svg>`;
const occupation = $('#occupation');
for (const item of [...surveys.occupations].sort((a, b) => a.soc_name.localeCompare(b.soc_name))) {
  occupation.add(new Option(item.soc_name, item.soc_code));
}
const shortcuts = [];
const zone = $('#drop-zone');
for (const [code, fill, shape] of accessories) {
  const button = document.createElement('button');
  const name = surveys.occupations.find((item) => item.soc_code === code).soc_name;
  button.type = 'button';
  button.draggable = true;
  button.dataset.code = code;
  button.setAttribute('aria-label', name);
  button.innerHTML = `<svg viewBox="0 0 64 60" aria-hidden="true" fill="${fill}">${shape}</svg><span aria-hidden="true">${name}</span>`;
  button.onclick = () => chooseOccupation(code);
  button.ondragstart = (event) => {
    event.dataTransfer.setData('application/x-occupation', code);
    event.dataTransfer.effectAllowed = 'copy';
  };
  button.ondragend = () => zone.classList.remove('is-drop-target');
  shortcuts.push(button);
  $('#accessories').append(button);
}
zone.ondragover = (event) => {
  if (!event.dataTransfer.types.includes('application/x-occupation')) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = 'copy';
  zone.classList.add('is-drop-target');
};
zone.ondragleave = (event) => {
  if (!zone.contains(event.relatedTarget)) zone.classList.remove('is-drop-target');
};
zone.ondrop = (event) => {
  event.preventDefault();
  zone.classList.remove('is-drop-target');
  const code = event.dataTransfer.getData('application/x-occupation');
  if (accessories.some(([id]) => id === code)) chooseOccupation(code);
};
function chooseOccupation(code) {
  occupation.value = code;
  for (const button of shortcuts) button.setAttribute('aria-pressed', button.dataset.code === code);
  const accessory = shortcuts.find((button) => button.dataset.code === code)?.firstElementChild;
  $('#avatar').innerHTML = person;
  if (accessory) $('#avatar').prepend(accessory.cloneNode(true));
  $('#result').replaceChildren();
}
occupation.onchange = () => chooseOccupation(occupation.value);
chooseOccupation('15-1200');

const guess = $('#guess');
$('#people').innerHTML = person.repeat(10);
function updateGuess() {
  [...$('#people').children].forEach((icon, index) => icon.classList.toggle('guessed', index < Number(guess.value)));
  const label = guess.value + ' out of 10';
  $('#guess-value').textContent = label;
  guess.setAttribute('aria-valuetext', label + ' workers');
  $('#result').replaceChildren();
}
guess.oninput = updateGuess;
updateGuess();
$('#reveal').onclick = () => {
  const item = surveys.occupations.find((row) => row.soc_code === occupation.value);
  const estimate = item.adoption_rate * 100;
  const prediction = Number(guess.value) * 10;
  const heading = document.createElement('strong');
  heading.textContent = item.soc_name + ' · ' + percent(estimate);
  const comparison = document.createElement('p');
  comparison.textContent = `You guessed ${guess.value} out of 10 (${prediction}%). The difference is ${Math.abs(estimate - prediction).toFixed(1)} percentage points.`;
  const source = document.createElement('p');
  source.className = 'source';
  source.textContent = 'RPS occupation index · Aug 2025–May 2026';
  $('#result').replaceChildren(heading, comparison, source);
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

const industry = $('#industry');
const industryShortcuts = [];
for (const {name} of surveys.industries) industry.add(new Option(name));
for (const name of ['Technology', 'Finance', 'Healthcare', 'Manufacturing']) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = name;
  button.onclick = () => {
    industry.value = name;
    updateIndustry();
  };
  industryShortcuts.push(button);
  $('#industries').append(button);
}
const frequencyLabels = ['Daily', 'A few times a week or more, below daily', 'A few times a year or more, below the weekly threshold', 'Below the yearly threshold'];
function updateIndustry() {
  const {name, thresholds: [daily, weekly, yearly]} = surveys.industries.find((row) => row.name === industry.value);
  const values = [daily, weekly - daily, yearly - weekly, 100 - yearly];
  for (const button of industryShortcuts) button.setAttribute('aria-pressed', button.textContent === name);
  $('#industry-caption').textContent = name;
  $('#industry-summary').textContent = `In ${name}, ${weekly}% reported using AI at work at least a few times a week, including ${daily}% who used it daily.`;
  drawStack('#frequency-chart', frequencyLabels.map((label, index) => [label, values[index]]));
}
industry.onchange = updateIndustry;
updateIndustry();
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
let selectedGroup;
function updateTask() {
  const record = selectedGroup.tasks[task.selectedIndex];
  const title = document.createElement('p');
  title.className = 'task-name';
  title.textContent = record.dwatitle;
  const stats = document.createElement('p');
  stats.textContent = `${percent(record.adoption_rate * 100)} · ${count(record.number_observations)} observations`;
  const note = document.createElement('p');
  note.className = 'note';
  note.textContent = record.number_observations < 50 ? 'Small observation count. Interpret this estimate with care.' : 'Rate among observations of this performed activity.';
  $('#task-result').replaceChildren(title, stats, note);
}
task.onchange = updateTask;
function selectCategory(index) {
  selectedGroup = surveys.activities[index];
  petals.forEach((petal, position) => petal.setAttribute('aria-pressed', index === position));
  categoryButtons.forEach((button, position) => button.setAttribute('aria-pressed', index === position));
  $('#category').textContent = selectedGroup.bwatitle;
  $('#category-rate').textContent = `${percent(selectedGroup.adoption_rate * 100)} · ${count(selectedGroup.number_observations)} observations`;
  task.replaceChildren(...selectedGroup.tasks.map((record) => new Option(record.dwatitle, record.dwaid)));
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
