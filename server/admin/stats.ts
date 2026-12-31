import type { FeedbackTable } from '../feedback/store.ts';
import { TYPES } from '../feedback/submit.ts';
import { RATINGS, queryFeedback } from './query.ts';

const DAY_MS = 24 * 60 * 60 * 1000;
const RANGES = [7, 30, 90];
/** Longer histories are counted by month, so the chart stays readable. */
const MAX_DAILY_BUCKETS = 92;
const RECENT = 6;

/** Must match the choices in src/pages/feedback/feedback.html. */
export const AREAS = [
  'General', 'Planner', 'Mood', 'Reminders', 'Paper Notes', 'Inventory', 'Meetings', 'Trips', 'Envelopes',
  'Wellness', 'Greetings', 'Backup and privacy', 'Billing', 'Website',
];
const POSITIVE = ['Great', 'Good'];

const addDays = (day: string, count: number) =>
  new Date(Date.parse(`${day}T00:00:00Z`) + count * DAY_MS).toISOString().slice(0, 10);

/** Turns a time into a calendar day, such as 2026-12-31, in the admin's time zone. */
function dayFormatter(timeZone: string | null) {
  const options = { year: 'numeric', month: '2-digit', day: '2-digit' } as const;
  try {
    return new Intl.DateTimeFormat('en-CA', { ...options, timeZone: timeZone || 'UTC' });
  } catch {
    return new Intl.DateTimeFormat('en-CA', { ...options, timeZone: 'UTC' });
  }
}

/** Counts each value. Every choice on the form is listed, even at 0, and so is any other value in the workbook. */
function countBy(values: string[], choices: string[]) {
  const counts = new Map(choices.map((name) => [name, 0]));
  for (const value of values) if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({ name, count }));
}

/** Submissions per day, or per month for a long history. Includes the empty ones. */
function timeline(days: string[], start: string, today: string) {
  const span = Math.round((Date.parse(today) - Date.parse(start)) / DAY_MS) + 1;
  const unit = span > MAX_DAILY_BUCKETS ? 'month' : 'day';
  const key = (day: string) => (unit === 'month' ? `${day.slice(0, 7)}-01` : day);
  const buckets = new Map<string, number>();
  for (let day = start; day <= today; day = addDays(day, 1)) buckets.set(key(day), 0);
  for (const day of days) if (buckets.has(key(day))) buckets.set(key(day), buckets.get(key(day))! + 1);
  return { unit, buckets: [...buckets].map(([date, count]) => ({ date, count })) };
}

/** Numbers for the dashboard. `range` (7, 30, 90 or all) applies to the charts only. */
export function summariseFeedback(table: FeedbackTable, params: URLSearchParams, now = Date.now()) {
  const { columns, rows } = table;
  const format = dayFormatter(params.get('tz'));
  const column = (name: string) => {
    const position = columns.indexOf(name);
    return (cells: string[]) => (position < 0 ? '' : cells[position]);
  };
  const [timestamp, type, area, rating] = ['Timestamp', 'Type', 'Area', 'Rating'].map(column);

  const today = format.format(now);
  const entries = rows.map((cells) => {
    const time = Date.parse(timestamp(cells));
    return { cells, day: Number.isNaN(time) ? '' : format.format(time) };
  });
  const between = (from: string, to: string) => entries.filter(({ day }) => day >= from && day <= to).length;
  const ratings = rows.map(rating).filter((value) => RATINGS.includes(value));

  const requested = Number(params.get('range'));
  const range = params.get('range') === 'all' ? 'all' : RANGES.includes(requested) ? requested : 30;
  const dated = entries.map(({ day }) => day).filter((day) => day && day <= today).sort();
  const start = range === 'all' ? (dated[0] ?? today) : addDays(today, 1 - range);
  const chosen = range === 'all' ? entries : entries.filter(({ day }) => day >= start && day <= today);
  const count = (read: (cells: string[]) => string, choices: string[]) =>
    countBy(chosen.map(({ cells }) => read(cells)), choices);
  const mostFirst = (a: { count: number }, b: { count: number }) => b.count - a.count;

  return {
    total: rows.length,
    today: between(today, today),
    yesterday: between(addDays(today, -1), addDays(today, -1)),
    week: between(addDays(today, -6), today),
    previousWeek: between(addDays(today, -13), addDays(today, -7)),
    rated: ratings.length,
    positive: ratings.filter((value) => POSITIVE.includes(value)).length,
    firstDay: dated[0] ?? null,
    range: {
      name: String(range),
      start: range === 'all' ? null : start,
      count: chosen.length,
      undated: chosen.filter(({ day }) => !day).length,
      ...timeline(dated, start, today),
      types: count(type, TYPES).sort(mostFirst),
      areas: count(area, AREAS).sort(mostFirst),
      ratings: count(rating, RATINGS).filter(({ name }) => RATINGS.includes(name)),
    },
    columns,
    recent: queryFeedback(table, new URLSearchParams()).rows.slice(0, RECENT),
  };
}
