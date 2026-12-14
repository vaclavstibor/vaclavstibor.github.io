import { statSync } from 'node:fs';
import { join } from 'node:path';
import type { Publication } from '../data/publications';
import { absoluteUrl, withBase } from './url';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const BIBTEX_MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

function dateParts(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return { year, month, day };
}

export const year = (p: Publication) => dateParts(p.date).year;

/** 'November 16, 2026', 'November 2026' or '2026', depending on how precise the date is. */
export function formatDate(p: Publication): string {
  const { year, month, day } = dateParts(p.date);
  if (!month) return String(year);
  if (!day) return `${MONTHS[month - 1]} ${year}`;
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

/** 'Ada Lovelace', 'Ada Lovelace and Alan Turing', 'A, B, and C'. */
export function formatAuthors(authors: string[]): string {
  if (authors.length <= 2) return authors.join(' and ');
  return `${authors.slice(0, -1).join(', ')}, and ${authors.at(-1)}`;
}

export const fullTitle = (p: Publication) => (p.subtitle ? `${p.title}: ${p.subtitle}` : p.title);

export const pagePath = (p: Publication) => `papers/${p.slug}/`;
export const pageHref = (p: Publication) => withBase(pagePath(p));
export const pdfHref = (p: Publication) => withBase(p.pdf);
export const pdfUrl = (p: Publication) => absoluteUrl(p.pdf);

/** File name offered by the Download action, e.g. 'Stibor-2026-The-Answer-Was-Already-There.pdf'. */
export function downloadName(p: Publication): string {
  const lastName = (p.authors[0] ?? '').split(' ').at(-1) ?? '';
  const title = p.title.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
  return `${[lastName, year(p), title].filter(Boolean).join('-')}.pdf`;
}

/**
 * Size of the PDF in public/, e.g. '503 KB'. Stops the build with a clear
 * message if the file is missing, so a broken paper link can never ship.
 */
export function pdfSize(p: Publication): string {
  const file = join(process.cwd(), 'public', p.pdf);
  let bytes: number;
  try {
    bytes = statSync(file).size;
  } catch {
    throw new Error(
      `Missing PDF for "${p.title}": expected public/${p.pdf}. ` +
        'Add the file or correct the "pdf" field in src/data/publications.ts.',
    );
  }
  return bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.round(bytes / 1000)} KB`;
}

/** Escapes characters that LaTeX treats as special. */
const escapeTex = (s: string) => s.replace(/([&%$#_])/g, '\\$1');

/**
 * Braces words such as 'Qwen3-0.6B' or 'SimPO' (digits, or capitals after the
 * first letter) so bibliography styles that change case keep them as printed.
 */
const protectCase = (title: string) =>
  title.replace(/[\p{L}\p{N}][\p{L}\p{N}.\-]*[\p{L}\p{N}]/gu, (word) =>
    /\d/.test(word) || /\p{Lu}/u.test(word.slice(1)) ? `{${word}}` : word,
  );

/** BibTeX entry built only from the publication's own metadata. */
export function bibtex(p: Publication): string {
  const { year, month } = dateParts(p.date);
  const firstAuthorLast = (p.authors[0] ?? 'anon').split(' ').at(-1) ?? 'anon';
  const firstWord =
    p.title
      .toLowerCase()
      .split(/\s+/)
      .find((w) => !['a', 'an', 'the', 'on', 'of', 'towards', 'toward'].includes(w)) ?? '';
  const key =
    p.bibKey ??
    `${firstAuthorLast}${year}${firstWord}`
      .normalize('NFD')
      .replace(/[^\w]/g, '')
      .toLowerCase();

  const fields: [string, string][] = [
    ['title', `{${protectCase(escapeTex(fullTitle(p)))}}`],
    ['author', `{${escapeTex(p.authors.join(' and '))}}`],
    ['year', `{${year}}`],
  ];
  if (month) fields.push(['month', BIBTEX_MONTHS[month - 1]]);
  if (p.venue) fields.push(['howpublished', `{${escapeTex(p.venue)}}`]);
  if (p.doi) fields.push(['doi', `{${p.doi}}`]);
  fields.push(['url', `{${pdfUrl(p)}}`]);

  const width = Math.max(...fields.map(([name]) => name.length));
  const body = fields.map(([name, value]) => `  ${name.padEnd(width)} = ${value}`).join(',\n');
  return `@misc{${key},\n${body}\n}`;
}
