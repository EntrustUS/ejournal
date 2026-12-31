// Used by every admin page: requests, formatting, badges, the detail panel and signing out.
export const $ = (id) => document.getElementById(id);

// Feedback comes from strangers, so it is only ever added as text, never as HTML.
export function element(tag, text = '', props = {}) {
  const node = Object.assign(document.createElement(tag), props);
  node.textContent = text;
  return node;
}

export function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'use')).setAttribute('href', `#i-${name}`);
  return svg;
}

/** Fetches admin data. Goes back to the sign-in page if the session has ended. */
export async function request(url) {
  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error('Could not reach the server. Please try again.');
  }
  if (response.status === 401) {
    location.replace('/admin');
    return new Promise(() => {});
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

/** Turns a row into { column: value }. */
export const toRecord = (columns, values) => Object.fromEntries(columns.map((name, i) => [name, values[i]]));

export function formatDate(value, options = { dateStyle: 'medium', timeStyle: 'short' }) {
  const date = new Date(value);
  return value && !Number.isNaN(date.getTime()) ? date.toLocaleString(undefined, options) : value || 'No date';
}

const known = (value, list) => (list.includes(value) ? value.toLowerCase() : 'other');

export function typeBadge(type) {
  const badge = element('span', type || 'No type', { className: 'badge' });
  badge.dataset.type = known(type, ['Suggestion', 'Feedback', 'Concern', 'Issue']);
  return badge;
}

export function ratingBadge(rating) {
  if (!rating) return element('span', 'Not rated', { className: 'rating none' });
  const badge = element('span', rating, { className: 'rating' });
  badge.dataset.rating = known(rating, ['Great', 'Good', 'Okay', 'Poor']);
  if (badge.dataset.rating !== 'other') badge.prepend(icon(badge.dataset.rating));
  return badge;
}

const detail = $('detail');
const SHOWN_ABOVE = ['Short Title', 'Details', 'Timestamp', 'Type', 'Rating'];
let records = [];
let current = 0;

function showDetail(index) {
  current = index;
  const record = records[index];
  const email = record.Email ?? '';
  $('detail-badges').replaceChildren(typeBadge(record.Type), ratingBadge(record.Rating));
  $('detail-title').textContent = record['Short Title'] || 'No title';
  $('detail-date').textContent = formatDate(record.Timestamp, { dateStyle: 'full', timeStyle: 'short' });
  $('detail-text').textContent = record.Details || 'No details were given.';
  $('detail-fields').replaceChildren(
    ...Object.entries(record)
      .filter(([name]) => !SHOWN_ABOVE.includes(name))
      .flatMap(([name, value]) => [element('dt', name), element('dd', value || 'Not given', { className: value ? '' : 'muted' })])
  );
  const canReply = email.includes('@');
  $('detail-reply').hidden = $('detail-copy').hidden = !canReply;
  $('detail-reply').href = canReply
    ? `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${record['Short Title']} (${record.ID})`)}`
    : '#';
  $('detail-copy').lastElementChild.textContent = 'Copy address';
  $('detail-previous').disabled = index === 0;
  $('detail-next').disabled = index === records.length - 1;
  detail.querySelector('.detail-body').scrollTop = 0;
}

/** Opens one submission, with the others in the list one step away. */
export function openDetail(list, index) {
  records = list;
  showDetail(index);
  detail.showModal();
  $('detail-title').focus();
}

$('detail-close').addEventListener('click', () => detail.close());
$('detail-previous').addEventListener('click', () => showDetail(current - 1));
$('detail-next').addEventListener('click', () => showDetail(current + 1));
// A click on the dialog itself is a click on the dimmed page around the panel.
detail.addEventListener('click', (event) => { if (event.target === detail) detail.close(); });
$('detail-copy').addEventListener('click', async () => {
  const label = $('detail-copy').lastElementChild;
  try {
    await navigator.clipboard.writeText(records[current].Email);
    label.textContent = 'Copied';
  } catch {
    label.textContent = 'Could not copy';
  }
});

$('logout').addEventListener('click', async () => {
  try {
    const response = await fetch('/admin/api/logout', { method: 'POST' });
    if (!response.ok) throw new Error();
    location.replace('/admin');
  } catch {
    $('error').textContent = 'Could not sign out. Please try again.';
  }
});
// The Back button can bring back a saved copy of this page after signing out.
addEventListener('pageshow', (event) => { if (event.persisted) location.reload(); });
