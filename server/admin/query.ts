import type { FeedbackTable } from '../feedback/store.ts';

/** Best to worst. */
export const RATINGS = ['Great', 'Good', 'Okay', 'Poor'];
const PAGE_SIZES = [10, 25, 50, 100];
/** Columns with a dropdown filter, and the name each has in the request. */
const FILTERS = { type: 'Type', area: 'Area', rating: 'Rating' };
/** Columns that can be sorted, and the name each has in the request. The date is the default. */
const SORTS: Record<string, string> = { title: 'Short Title', email: 'Email', ...FILTERS };
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

/** Searches, filters, sorts (newest first unless asked otherwise) and pages the submissions. */
export function queryFeedback({ columns, rows }: FeedbackTable, params: URLSearchParams) {
  const dateColumn = columns.indexOf('Timestamp');
  const entries = rows.map((cells, index) => ({
    cells,
    index,
    time: dateColumn < 0 ? NaN : Date.parse(cells[dateColumn]),
  }));

  const filters = Object.entries(FILTERS)
    .map(([key, column]) => ({ key, column, position: columns.indexOf(column) }))
    .filter(({ position }) => position >= 0)
    .map((filter) => ({
      ...filter,
      options: [...new Set(rows.map((cells) => cells[filter.position]).filter(Boolean))].sort(),
    }));

  const words = (params.get('q') ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  const from = Date.parse(params.get('from') ?? '');
  const to = Date.parse(params.get('to') ?? '');
  const matches = entries.filter(({ cells, time }) => {
    if (!Number.isNaN(from) && !(time >= from)) return false;
    if (!Number.isNaN(to) && !(time < to)) return false;
    if (filters.some(({ key, position }) => params.get(key) && cells[position] !== params.get(key))) return false;
    const text = cells.join('\n').toLowerCase();
    return words.every((word) => text.includes(word));
  });

  type Entry = (typeof entries)[number];
  const flip = params.get('dir') === 'asc' ? -1 : 1;
  // Rows without a readable date go last. Equal dates keep the later row first.
  const byDate = (direction: number) => (a: Entry, b: Entry) => {
    const missing = Number(Number.isNaN(a.time)) - Number(Number.isNaN(b.time));
    return missing || ((b.time - a.time) || b.index - a.index) * direction;
  };
  const sort = params.get('sort') ?? '';
  const sortColumn = Object.hasOwn(SORTS, sort) ? columns.indexOf(SORTS[sort]) : -1;
  if (sortColumn < 0) {
    matches.sort(byDate(flip));
  } else {
    // Ratings go from best to worst, not by letter. Empty values always go last.
    const compare = (a: string, b: string) =>
      sort === 'rating' ? RATINGS.indexOf(a) - RATINGS.indexOf(b) : collator.compare(b, a);
    matches.sort((a, b) => {
      const [x, y] = [a.cells[sortColumn], b.cells[sortColumn]];
      return Number(!x) - Number(!y) || compare(x, y) * flip || byDate(1)(a, b);
    });
  }

  const requestedSize = Number(params.get('size'));
  const size = PAGE_SIZES.includes(requestedSize) ? requestedSize : 25;
  const pages = Math.max(1, Math.ceil(matches.length / size));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(params.get('page'))) || 1));
  return {
    columns,
    rows: matches.slice((page - 1) * size, page * size).map(({ cells }) => cells),
    total: rows.length,
    matching: matches.length,
    page,
    pages,
    size,
    filters: filters.map(({ key, column, options }) => ({ key, column, options })),
  };
}
