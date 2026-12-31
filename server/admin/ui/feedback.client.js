import { $, element, formatDate, icon, openDetail, ratingBadge, request, toRecord, typeBadge } from '/admin/shared.js';

/** Table headings, with the name used for sorting and the direction of the first click. */
const HEADINGS = [
  ['Feedback', 'title', 'asc'],
  ['Type', 'type', 'asc'],
  ['Area', 'area', 'asc'],
  ['Rating', 'rating', 'desc'],
  ['From', 'email', 'asc'],
  ['Date', 'date', 'desc'],
];
const DROPDOWNS = { type: 'All types', area: 'All areas', rating: 'All ratings' };
const FILTERS = [...Object.keys(DROPDOWNS), 'from', 'to'];
const filters = $('filters');
const { elements: fields } = filters;

let sort = 'date';
let direction = 'desc';
let page = 1;
let latest = 0;
let timer;

function setOptions(key, options) {
  const select = fields[key];
  const chosen = select.value;
  // A value chosen on the dashboard may have gone since, but it must still show what is being filtered.
  const values = chosen && !options.includes(chosen) ? [...options, chosen] : options;
  select.replaceChildren(
    element('option', DROPDOWNS[key], { value: '' }),
    ...values.map((value) => element('option', value, { value }))
  );
  select.value = chosen;
}

function showHeadings() {
  $('head').replaceChildren(
    ...HEADINGS.map(([label, key]) => {
      const th = element('th', '', { scope: 'col' });
      const active = key === sort;
      th.setAttribute('aria-sort', active ? (direction === 'asc' ? 'ascending' : 'descending') : 'none');
      const button = th.appendChild(element('button', label, { type: 'button' }));
      button.append(icon(active ? 'down' : 'sort'));
      button.dataset.sort = key;
      return th;
    })
  );
}

function sortBy(key, dir) {
  sort = key;
  direction = dir;
  const select = $('sort');
  select.value = `${key}-${dir}`;
  showHeadings();
  reload();
}

function cell(label, ...content) {
  const td = element('td');
  td.dataset.label = label;
  td.append(...content);
  return td;
}

/** Only the face. Its name shows on hover and is read out by screen readers. */
function ratingIcon(rating) {
  if (!rating) return element('span', 'N/A', { className: 'rating none', title: 'Not rated' });
  const badge = ratingBadge(rating);
  const face = badge.querySelector('svg');
  if (face) badge.replaceChildren(face, element('span', rating, { className: 'hidden' }));
  badge.title = rating;
  return badge;
}

function rowFor(record, open) {
  const row = element('tr');
  const title = element('button', record['Short Title'] || 'No title', { type: 'button', className: 'title' });
  const sender = element('span', record.Email || 'No email', { className: record.Email ? 'email' : 'muted', title: record.Email });
  row.append(
    cell('Feedback', title, element('span', record.Details, { className: 'snippet' })),
    cell('Type', typeBadge(record.Type)),
    cell('Area', record.Area || '–'),
    cell('Rating', ratingIcon(record.Rating)),
    cell('From', sender, element('span', record.Device, { className: 'device', title: record.Device })),
    cell('Date', element('span', formatDate(record.Timestamp, { dateStyle: 'medium' })), element('span', new Date(record.Timestamp).getTime() ? formatDate(record.Timestamp, { timeStyle: 'short' }) : '', { className: 'time' }))
  );
  // The whole row opens the submission, unless the visitor is selecting text to copy.
  row.addEventListener('click', () => { if (!String(getSelection())) open(); });
  return row;
}

/** First, last and the pages around the current one. 0 marks a gap. */
function pageNumbers(current, last) {
  const pages = [...new Set([1, current - 1, current, current + 1, last])].filter((n) => n >= 1 && n <= last);
  return pages.flatMap((n, i) => (i && n - pages[i - 1] > 1 ? [n - pages[i - 1] === 2 ? n - 1 : 0, n] : [n]));
}

function showPages(current, last) {
  const go = (label, target, disabled) => {
    const button = element('button', '', { type: 'button', className: 'icon-button', disabled });
    button.setAttribute('aria-label', label);
    button.append(icon(label === 'Previous page' ? 'left' : 'right'));
    button.dataset.page = target;
    return button;
  };
  $('pages').replaceChildren(
    go('Previous page', current - 1, current <= 1),
    ...pageNumbers(current, last).map((number) => {
      if (!number) return element('span', '…', { className: 'gap' });
      const button = element('button', String(number), { type: 'button', className: 'page' });
      button.dataset.page = number;
      button.setAttribute('aria-label', `Page ${number}`);
      if (number === current) button.setAttribute('aria-current', 'page');
      return button;
    }),
    go('Next page', current + 1, current >= last)
  );
}

function show(data) {
  page = data.page;
  $('total').textContent = `${data.total.toLocaleString()} ${data.total === 1 ? 'submission' : 'submissions'}`;
  for (const { key, options } of data.filters) setOptions(key, options);

  const records = data.rows.map((values) => toRecord(data.columns, values));
  const rows = records.map((record, i) => rowFor(record, () => openDetail(records, i)));
  if (!rows.length) {
    const message = element('td', '', { className: 'empty', colSpan: HEADINGS.length });
    message.append(
      icon(data.total ? 'search' : 'inbox'),
      element('strong', data.total ? 'No matching feedback' : 'No feedback yet'),
      element('span', data.total ? 'Try another word, or clear the filters.' : 'New submissions will appear here.')
    );
    rows.push(element('tr'));
    rows[0].append(message);
  }
  $('rows').replaceChildren(...rows);

  const first = (data.page - 1) * data.size + 1;
  $('status').textContent = data.matching
    ? `Showing ${first}–${first + data.rows.length - 1} of ${data.matching.toLocaleString()}${data.matching < data.total ? ' matching' : ''}`
    : 'Showing 0';
  showPages(data.page, data.pages);
}

/** Midnight at the start of the chosen day in the admin's own time zone. */
function startOfDay(value, addDays = 0) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day + addDays).toISOString();
}

async function load() {
  const call = ++latest;
  const values = Object.fromEntries(new FormData(filters));
  const active = FILTERS.filter((key) => values[key]).length;
  $('filter-count').hidden = !active;
  $('filter-count').textContent = active;
  $('clear').disabled = !active && !values.q;
  if (values.from) values.from = startOfDay(values.from);
  if (values.to) values.to = startOfDay(values.to, 1);
  const params = new URLSearchParams({ ...values, sort, dir: direction, page, size: $('size').value });
  $('rows').setAttribute('aria-busy', 'true');
  $('refresh').disabled = true;
  try {
    const data = await request(`/admin/api/feedback?${params}`);
    if (call !== latest) return;
    $('error').textContent = '';
    show(data);
  } catch (error) {
    if (call !== latest) return;
    $('status').textContent = '';
    $('error').textContent = error.message;
  }
  $('rows').removeAttribute('aria-busy');
  $('refresh').disabled = false;
}

function reload(delay = 0) {
  clearTimeout(timer);
  page = 1;
  timer = setTimeout(load, delay);
}

filters.addEventListener('submit', (event) => { event.preventDefault(); reload(); });
filters.addEventListener('input', (event) => {
  if (event.target.id !== 'sort') reload(event.target.name === 'q' ? 250 : 0);
});
filters.addEventListener('reset', () => sortBy('date', 'desc'));
$('filter-toggle').addEventListener('click', () => {
  const open = filters.classList.toggle('open');
  $('filter-toggle').setAttribute('aria-expanded', String(open));
});
$('sort').addEventListener('change', (event) => sortBy(...event.target.value.split('-')));
$('head').addEventListener('click', (event) => {
  const key = event.target.closest('button')?.dataset.sort;
  if (!key) return;
  const first = HEADINGS.find((heading) => heading[1] === key)[2];
  sortBy(key, key === sort ? (direction === 'asc' ? 'desc' : 'asc') : first);
  $('head').querySelector(`[data-sort=${key}]`).focus();
});
$('size').addEventListener('change', () => reload());
$('pages').addEventListener('click', (event) => {
  const target = event.target.closest('button')?.dataset.page;
  if (!target) return;
  page = Number(target);
  load();
  filters.scrollIntoView({ block: 'start' });
});
$('refresh').addEventListener('click', load);

// The dashboard links here with a filter already chosen, such as ?type=Issue.
const linked = new URLSearchParams(location.search);
for (const key of FILTERS) {
  const value = linked.get(key);
  if (!value) continue;
  if (key in DROPDOWNS) fields[key].append(element('option', value, { value }));
  fields[key].value = value;
}
showHeadings();
load();
