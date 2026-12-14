/**
 * Publications, newest first.
 *
 * To add a paper:
 *   1. Put the PDF in public/papers/ under a short, descriptive, permanent
 *      file name, e.g. public/papers/my-new-paper.pdf.
 *   2. Add an entry to the top of the list below.
 * The listing on the home page, the paper's own page, the sitemap and the
 * citation metadata are all generated from this entry. The build stops with
 * an error if the PDF file is missing.
 *
 * Only record what the paper itself states (or what you can verify):
 * leave optional fields out rather than guessing.
 */
export interface Publication {
  /**
   * Permanent identifier. The paper page is served at /papers/<slug>/.
   * Never change it after publishing: other people will link to it.
   */
  slug: string;
  title: string;
  subtitle?: string;
  /** Authors exactly as listed on the paper, in order. */
  authors: string[];
  /** Date printed on the paper, as YYYY-MM-DD (or YYYY-MM, or YYYY). */
  date: string;
  /** One sentence for the home page listing. */
  description: string;
  /** Abstract as printed in the paper (citation markers like [1] removed). */
  abstract: string;
  /**
   * Path of the PDF inside public/, e.g. 'papers/my-new-paper.pdf'.
   * The public URL is /papers/my-new-paper.pdf and must stay stable.
   */
  pdf: string;
  /** Number of pages in the PDF. */
  pages?: number;
  /** e.g. 'Preprint' or 'Accepted at …'. Only if stated or verified. */
  status?: string;
  /** Journal, conference or workshop, if any. */
  venue?: string;
  /** e.g. '10.5281/zenodo.1234567', once archived on Zenodo. */
  doi?: string;
  /**
   * Extra links shown in the paper page's details, e.g.
   * { label: 'Code', url: 'https://github.com/…' }. `text` defaults to the URL.
   */
  links?: { label: string; url: string; text?: string }[];
  /** Overrides the generated BibTeX key. */
  bibKey?: string;
}

export const publications: Publication[] = [
  {
    slug: 'the-answer-was-already-there',
    title: 'The Answer Was Already There',
    subtitle: 'Teaching Qwen3-0.6B to stop thinking once it has decided',
    authors: ['Václav Stibor'],
    date: '2026-11-16',
    description:
      'Shortening the thinking of Qwen3-0.6B by changing its weights only: self-distillation followed by SimPO saves 37.8% of tokens at −1.23 percentage points of accuracy.',
    abstract:
      'We shorten the thinking of Qwen3-0.6B by changing its weights only. The base model wastes tokens mostly by not stopping. On arithmetic, 67% of its thinking follows the first appearance of the answer. Officially, our root model saves 37.8% of tokens at −1.23 pp (percentage points). The 95% CIs (Confidence Intervals) are 36.6–39.0% and −1.92 to −0.57 pp. The model comes from on-policy self-distillation toward itself with a “be concise” instruction, followed by SimPO on its own verified pairs. Our first bet, a “concise” direction stored in one attention bias, is the only model at accuracy parity, and it needs no training (−18.7% tokens, −0.21 pp). Continuing the preference run traces a length/accuracy curve to −58.7% at −4.17 pp (Figure 4, Table 2).',
    pdf: 'papers/the-answer-was-already-there.pdf',
    pages: 7,
    links: [
      {
        label: 'Task',
        text: 'BottleCapAI/ThinkingCap-Test',
        url: 'https://github.com/BottleCapAI/ThinkingCap-Test',
      },
    ],
  },
];
