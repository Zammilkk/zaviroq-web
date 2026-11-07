import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'pagesData.json');

export function getPagesData(): Record<string, any> {
  try {
    if (fs.existsSync(dataFilePath)) {
      const raw = fs.readFileSync(dataFilePath, 'utf8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed reading pagesData.json:', err);
  }
  return {};
}

export function getPageData<T = Record<string, any>>(pageKey: string, fallback?: T): T {
  const all = getPagesData();
  const res = all[pageKey];
  if (res) return res as T;
  return (fallback !== undefined ? fallback : {}) as T;
}
