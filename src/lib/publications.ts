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

/** An entry with its own page: these fields are then required. */
export type PagedPublication = Publication &
  Required<Pick<Publication, 'slug' | 'title' | 'authors' | 'date' | 'abstract'>>;

/** Whether the entry gets its own page; stops the build if a required field is missing. */
export function hasPage(p: Publication): p is PagedPublication {
  if (!p.slug) return false;
  const missing = (['title', 'authors', 'date', 'abstract'] as const).filter((k) => !p[k]?.length);
  if (missing.length) {
    throw new Error(`Publication "${p.slug}" has a slug but no ${missing.join(', ')} (src/data/publications.ts).`);
  }
  return true;
}

type Dated = { date: string };

export const year = (p: Dated) => dateParts(p.date).year;

/** 'November 16, 2026', 'November 2026' or '2026', depending on how precise the date is. */
export function formatDate(p: Dated): string {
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

export const fullTitle = (p: PagedPublication) => (p.subtitle ? `${p.title}: ${p.subtitle}` : p.title);

export const pagePath = (p: PagedPublication) => `papers/${p.slug}/`;
export const pageHref = (p: PagedPublication) => withBase(pagePath(p));

/** Link to the PDF: the copy on this site, else the external one; undefined if neither. */
export const pdfHref = (p: Publication) => (p.pdf ? withBase(p.pdf) : p.pdfUrl);
/** Absolute URL of the PDF, for metadata. */
export const pdfUrl = (p: Publication) => (p.pdf ? absoluteUrl(p.pdf) : p.pdfUrl);

/**
 * All entries, newest first. An entry without a date sorts with the entry
 * written before it, so it stays directly below it.
 */
export function sortedPublications(list: Publication[]): Publication[] {
  let previous = '9999';
  return list
    .map((p) => {
      previous = p.date ?? previous;
      return { p, key: previous };
    })
    .sort((a, b) => b.key.localeCompare(a.key))
    .map(({ p }) => p);
}

/** Meta description of the entry's page: `description`, else the abstract's first sentence. */
export function metaDescription(p: PagedPublication): string {
  if (p.description) return p.description;
  const first = p.abstract.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? p.abstract;
  return first.length > 200 ? `${first.slice(0, 197).trimEnd()}…` : first;
}

/** File name offered by the Download action, e.g. 'Stibor-2026-The-Answer-Was-Already-There.pdf'. */
export function downloadName(p: PagedPublication): string {
  const lastName = (p.authors[0] ?? '').split(' ').at(-1) ?? '';
  const title = p.title.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
  return `${[lastName, year(p), title].filter(Boolean).join('-')}.pdf`;
}

/**
 * Size of the PDF hosted in public/, e.g. '503 KB'. Stops the build with a
 * clear message if the file is missing, so a broken paper link can never ship.
 */
export function pdfSize(p: Publication & { pdf: string }): string {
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
export function bibtex(p: PagedPublication): string {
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

  // Conference paper, thesis, or anything else.
  let type = 'misc';
  const kind = p.kind?.toLowerCase() ?? '';
  if (p.booktitle) {
    type = 'inproceedings';
    fields.push(['booktitle', `{${escapeTex(p.booktitle)}}`]);
    if (p.pageRange) fields.push(['pages', `{${p.pageRange}}`]);
    if (p.publisher) fields.push(['publisher', `{${escapeTex(p.publisher)}}`]);
  } else if (kind.includes('thesis')) {
    type = 'mastersthesis'; // the usual BibTeX type for non-PhD theses; `type` gives the degree
    fields.push(['type', `{${escapeTex(p.kind ?? '')}}`]);
    if (p.venue) fields.push(['school', `{${escapeTex(p.venue)}}`]);
  } else if (p.venue) {
    fields.push(['howpublished', `{${escapeTex(p.venue)}}`]);
  }
  if (p.doi) fields.push(['doi', `{${p.doi}}`]);
  const url = p.pdf ? pdfUrl(p) : p.doi ? undefined : (p.links?.[0]?.url ?? pdfUrl(p));
  if (url) fields.push(['url', `{${url}}`]);

  const width = Math.max(...fields.map(([name]) => name.length));
  const body = fields.map(([name, value]) => `  ${name.padEnd(width)} = ${value}`).join(',\n');
  return `@${type}{${key},\n${body}\n}`;
}
