import fs from 'node:fs/promises';
import ExcelJS from 'exceljs';

const SHEET_NAME = 'Feedback';
const COLUMNS = [
  'ID', 'Timestamp', 'Type', 'Area', 'Short Title', 'Details', 'Device', 'Rating', 'Email',
] as const;

export type FeedbackRow = Record<(typeof COLUMNS)[number], string>;

/** Every stored submission, with values in the same order as `columns`. */
export interface FeedbackTable {
  columns: string[];
  rows: string[][];
}

let queue: Promise<unknown> = Promise.resolve();

/** Runs one file operation at a time, so simultaneous submissions are not lost and reads never block a save. */
function exclusive<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task);
  queue = result.catch(() => {});
  return result;
}

export const saveFeedback = (file: string, row: FeedbackRow) => exclusive(() => appendRow(file, row));

async function appendRow(file: string, row: FeedbackRow): Promise<void> {
  const workbook = new ExcelJS.Workbook();
  const exists = await fs.access(file).then(() => true, () => false);
  // An unreadable workbook throws here, so existing data is never overwritten.
  if (exists) await workbook.xlsx.readFile(file);

  const sheet =
    workbook.getWorksheet(SHEET_NAME) ?? workbook.worksheets[0] ?? workbook.addWorksheet(SHEET_NAME);
  if (sheet.rowCount === 0) sheet.addRow([...COLUMNS]);
  // exceljs saves a missing default row height as 0, which hides every row in Excel.
  if (!sheet.properties.defaultRowHeight) sheet.properties.defaultRowHeight = 15;

  // Match by header text so columns can be reordered in Excel.
  const positions = new Map<string, number>();
  sheet.getRow(1).eachCell((cell, column) => positions.set(cell.text.trim(), column));
  const target = sheet.getRow(sheet.rowCount + 1);
  for (const column of COLUMNS) {
    let position = positions.get(column);
    if (!position) {
      position = sheet.getRow(1).cellCount + 1;
      sheet.getRow(1).getCell(position).value = column;
    }
    target.getCell(position).value = row[column];
  }

  // Write then rename, so a crash cannot leave a half-written workbook.
  const temp = `${file}.tmp`;
  await workbook.xlsx.writeFile(temp);
  try {
    await fs.rename(temp, file);
  } catch (error) {
    await fs.rm(temp, { force: true });
    throw error;
  }
}

function cellText(cell: ExcelJS.Cell): string {
  if (cell.value instanceof Date) return cell.value.toISOString();
  try {
    return cell.text ?? '';
  } catch {
    // exceljs cannot turn a few unusual cells, such as an empty link, into text.
    return '';
  }
}

async function parse(data: Buffer): Promise<FeedbackTable> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(data as unknown as ExcelJS.Buffer);
  const sheet = workbook.getWorksheet(SHEET_NAME) ?? workbook.worksheets[0];
  if (!sheet) return { columns: [...COLUMNS], rows: [] };

  const width = sheet.columnCount;
  const values = (row: ExcelJS.Row) => Array.from({ length: width }, (_, i) => cellText(row.getCell(i + 1)));
  const columns = values(sheet.getRow(1)).map((name, i) => name.trim() || `Column ${i + 1}`);
  const rows: string[][] = [];
  sheet.eachRow((row, number) => {
    if (number === 1) return;
    const cells = values(row);
    if (cells.some((cell) => cell.trim())) rows.push(cells);
  });
  return { columns, rows };
}

/** Reads the workbook without ever writing to it. The result is reused until the file changes. */
export function createFeedbackReader(file: string) {
  let cached: { version: string; table: FeedbackTable } | undefined;
  return async (): Promise<FeedbackTable> => {
    const found = await exclusive(async () => {
      const stat = await fs.stat(file).catch((error: NodeJS.ErrnoException) => {
        if (error.code === 'ENOENT') return null;
        throw error;
      });
      if (!stat) return null;
      const version = `${stat.mtimeMs}:${stat.size}`;
      return { version, data: cached?.version === version ? null : await fs.readFile(file) };
    });
    // The file is created by the first submission.
    if (!found) return { columns: [...COLUMNS], rows: [] };
    if (found.data) cached = { version: found.version, table: await parse(found.data) };
    return cached!.table;
  };
}
