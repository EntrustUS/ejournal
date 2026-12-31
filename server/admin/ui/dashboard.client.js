import { $, element, formatDate, openDetail, ratingBadge, request, toRecord, typeBadge } from '/admin/shared.js';

const RATING_KEYS = { Great: 'great', Good: 'good', Okay: 'okay', Poor: 'poor' };
let latest = 0;
let timelineData;

const plural = (count, word) => `${count.toLocaleString()} ${word}${count === 1 ? '' : 's'}`;
const percent = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);
/** Dates from the server are calendar days, so they are shown without a time zone shift. */
const day = (value, options) => formatDate(`${value}T00:00:00Z`, { timeZone: 'UTC', ...options });
const empty = (text) => element('p', text, { className: 'empty' });

function showStats(data) {
  $('total').textContent = data.total.toLocaleString();
  $('total-note').textContent = data.firstDay ? `Since ${day(data.firstDay, { dateStyle: 'medium' })}` : 'Nothing submitted yet';
  $('today').textContent = data.today.toLocaleString();
  $('today-note').textContent = `${data.yesterday.toLocaleString()} yesterday`;
  $('week').textContent = data.week.toLocaleString();
  const change = data.week - data.previousWeek;
  $('week-note').textContent = change
    ? `${Math.abs(change).toLocaleString()} ${change > 0 ? 'more' : 'fewer'} than the 7 days before`
    : 'Same as the 7 days before';
  $('positive').textContent = data.rated ? `${percent(data.positive, data.rated)}%` : '–';
  $('positive-note').textContent = data.rated ? `${data.positive} of ${data.rated} rated Great or Good` : 'No ratings yet';
}

/** A round step that gives at most four gridlines, in whole submissions. */
function scale(max) {
  let step = 1;
  for (let size = 1; ; size *= 10) {
    for (const factor of [1, 2, 5]) {
      step = factor * size;
      if (Math.ceil(max / step) <= 4) return { step, top: Math.max(1, Math.ceil(max / step)) * step };
    }
  }
}

function showTimeline({ buckets, unit, undated, count }) {
  const chart = $('time');
  const monthly = unit === 'month';
  const name = (date) => day(date, monthly ? { month: 'long', year: 'numeric' } : { dateStyle: 'full' });
  const shown = buckets.reduce((sum, bucket) => sum + bucket.count, 0);
  $('time-note').textContent =
    `${plural(shown, 'submission')}, counted by ${unit}${undated ? `. ${plural(undated, 'submission')} without a date not shown` : ''}`;
  $('time-table').replaceChildren(timeTable(buckets.filter((bucket) => bucket.count), monthly, name));
  if (!shown) return chart.replaceChildren(empty(count ? 'No dated submissions in this period.' : 'No submissions in this period.'));

  const { step, top } = scale(Math.max(...buckets.map((bucket) => bucket.count)));
  const plot = element('div', '', { className: 'plot', tabIndex: 0 });
  plot.setAttribute('role', 'group');
  plot.setAttribute('aria-label', 'Submissions over time. Use the left and right arrow keys to read each value.');
  for (let value = 0; value <= top; value += step) {
    const line = element('div', '', { className: 'gridline' });
    line.append(element('span', value.toLocaleString()));
    line.style.bottom = `${(value / top) * 100}%`;
    plot.append(line);
  }

  const tip = element('div', '', { className: 'tip', hidden: true });
  tip.setAttribute('role', 'status');
  // With many narrow columns, the last label would stick out on the right.
  const track = element('div', '', { className: buckets.length > 8 ? 'track narrow' : 'track' });
  const labelEvery = Math.ceil(buckets.length / Math.max(2, Math.min(7, Math.floor(chart.clientWidth / 75))));
  const slots = buckets.map(({ date, count: value }, i) => {
    const slot = element('span', '', { className: 'slot' });
    const bar = slot.appendChild(element('span', '', { className: 'bar' }));
    bar.style.height = `${(value / top) * 100}%`;
    // Counted back from today, so the newest date always has a label.
    if ((buckets.length - 1 - i) % labelEvery === 0) {
      slot.append(element('span', day(date, monthly ? { month: 'short', year: '2-digit' } : { month: 'short', day: 'numeric' }), { className: 'tick' }));
    }
    return slot;
  });

  let active = -1;
  const select = (index) => {
    slots[active]?.classList.remove('active');
    active = index;
    tip.hidden = index < 0;
    if (index < 0) return;
    slots[index].classList.add('active');
    tip.replaceChildren(element('strong', plural(buckets[index].count, 'submission')), element('span', name(buckets[index].date)));
    const center = track.offsetLeft + slots[index].offsetLeft + slots[index].offsetWidth / 2;
    const half = tip.offsetWidth / 2;
    tip.style.left = `${Math.min(Math.max(center, half), plot.clientWidth - half)}px`;
  };
  track.addEventListener('pointermove', (event) => {
    const { left, width } = track.getBoundingClientRect();
    select(Math.min(slots.length - 1, Math.max(0, Math.floor(((event.clientX - left) / width) * slots.length))));
  });
  track.addEventListener('pointerleave', () => select(-1));
  plot.addEventListener('blur', () => select(-1));
  plot.addEventListener('keydown', (event) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (event.key === 'Escape') select(-1);
    if (!move) return;
    event.preventDefault();
    select(active < 0 ? slots.length - 1 : Math.min(slots.length - 1, Math.max(0, active + move)));
  });

  track.append(...slots);
  plot.append(track, tip);
  chart.replaceChildren(plot);
}

function timeTable(buckets, monthly, name) {
  if (!buckets.length) return empty('Nothing to list.');
  const table = element('table');
  const row = (tag, ...cells) => {
    const tr = element('tr');
    tr.append(...cells.map((text) => element(tag, text)));
    return tr;
  };
  table.append(row('th', monthly ? 'Month' : 'Day', 'Submissions'));
  table.append(...buckets.toReversed().map(({ date, count }) => row('td', name(date), count.toLocaleString())));
  return table;
}

/** The feedback list, showing only these submissions. */
function listUrl(key, name, start) {
  return `/admin/feedback?${new URLSearchParams({ [key]: name, ...(start && { from: start }) })}`;
}

function showRatings({ ratings, count: total, start }) {
  const rated = ratings.reduce((sum, { count }) => sum + count, 0);
  $('ratings-note').textContent = `${rated.toLocaleString()} rated, ${(total - rated).toLocaleString()} not rated`;
  const bar = element('div', '', { className: 'split', hidden: !rated });
  bar.setAttribute('aria-hidden', 'true');
  const list = element('ul', '', { className: 'legend' });
  for (const { name, count } of ratings) {
    if (count) {
      const part = bar.appendChild(element('span'));
      part.dataset.rating = RATING_KEYS[name];
      part.style.flexGrow = count;
    }
    const row = count ? element('a', '', { href: listUrl('rating', name, start) }) : element('span');
    row.append(ratingBadge(name), element('span', `${percent(count, rated)}%`, { className: 'muted' }), element('strong', count.toLocaleString()));
    list.appendChild(element('li')).append(row);
  }
  $('ratings').replaceChildren(bar, list);
}

/** One bar per choice. Bars with submissions open them in the feedback list. */
function showBars(id, key, items, { count: total, start }) {
  const most = Math.max(1, ...items.map(({ count }) => count));
  $(`${id}-note`).textContent = plural(total, 'submission');
  $(id).replaceChildren(
    ...items.map(({ name, count }) => {
      const row = count ? element('a', '', { href: listUrl(key, name, start) }) : element('span', '', { className: 'none' });
      const track = element('span', '', { className: 'bar-track' });
      if (count) track.appendChild(element('span', '', { className: 'bar' })).style.width = `${(count / most) * 100}%`;
      row.append(element('span', name, { className: 'bar-name', title: name }), track, element('strong', count.toLocaleString()));
      const item = element('li');
      item.append(row);
      return item;
    })
  );
}

function showRecent(columns, rows) {
  if (!rows.length) return $('recent').replaceChildren(empty('New feedback will appear here.'));
  const records = rows.map((values) => toRecord(columns, values));
  $('recent').replaceChildren(
    ...records.map((record, i) => {
      const item = element('li');
      const button = item.appendChild(element('button', '', { type: 'button' }));
      const text = element('span', '', { className: 'recent-text' });
      text.append(
        element('strong', record['Short Title'] || 'No title'),
        element('span', record.Details, { className: 'muted' })
      );
      button.append(text, typeBadge(record.Type), element('span', formatDate(record.Timestamp, { dateStyle: 'medium' }), { className: 'recent-date muted' }));
      button.addEventListener('click', () => openDetail(records, i));
      return item;
    })
  );
}

async function load() {
  const call = ++latest;
  const range = document.querySelector('[name=range]:checked').value;
  const params = new URLSearchParams({ range, tz: Intl.DateTimeFormat().resolvedOptions().timeZone });
  $('refresh').disabled = true;
  $('date').textContent = new Date().toLocaleDateString(undefined, { dateStyle: 'full' });
  try {
    const data = await request(`/admin/api/stats?${params}`);
    if (call !== latest) return;
    $('error').textContent = '';
    $('dashboard').classList.remove('loading');
    showStats(data);
    timelineData = data.range;
    showTimeline(timelineData);
    showRatings(data.range);
    showBars('types', 'type', data.range.types, data.range);
    showBars('areas', 'area', data.range.areas, data.range);
    showRecent(data.columns, data.recent);
  } catch (error) {
    if (call === latest) $('error').textContent = error.message;
  }
  if (call === latest) $('refresh').disabled = false;
}

// Redrawn when the width changes, such as turning a phone, so the date labels always fit.
let width = innerWidth;
addEventListener('resize', () => {
  if (innerWidth === width || !timelineData) return;
  width = innerWidth;
  showTimeline(timelineData);
});
$('range').addEventListener('change', load);
$('refresh').addEventListener('click', load);
load();
