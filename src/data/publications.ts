/**
 * Everything listed under Contributions on the home page: papers, theses,
 * accepted work that is not public yet. Write entries in any order; the home
 * page sorts them newest first by date.
 *
 * Every entry is shown in the same format: title, authors, venue, tags,
 * abstract (collapsed after a few lines), and links. Anything left out is
 * shown as "TBA".
 *
 * An entry with a `slug` also gets its own page at /papers/<slug>/ with the
 * abstract, details and a BibTeX citation; it needs title, authors, date and
 * abstract. A PDF can be hosted here (`pdf`, the build stops if the file is
 * missing) or elsewhere (`pdfUrl`).
 *
 * Only record what the work itself states (or what you can verify): leave
 * optional fields out rather than guessing.
 */
export interface Publication {
  /**
   * Permanent identifier: the entry's own page is served at /papers/<slug>/.
   * Never change it after publishing: other people will link to it.
   * Leave out for an entry without its own page (e.g. not public yet).
   */
  slug?: string;
  /** e.g. 'Bachelor thesis', shown as a tag. Leave out for a paper. */
  kind?: string;
  /** Leave out while the title is not public. */
  title?: string;
  subtitle?: string;
  /** Authors exactly as listed on the work, in order. */
  authors?: string[];
  /**
   * Publication, conference or defence date, as YYYY-MM-DD (or YYYY-MM, or
   * YYYY). Leave out while not known: the entry then stays directly below the
   * entry written before it in this list.
   */
  date?: string;
  /** Abstract as printed (citation markers like [1] removed). */
  abstract?: string;
  /** One sentence for search engines and link previews of the entry's page. */
  description?: string;
  /**
   * PDF hosted on this site: its path inside public/, e.g.
   * 'papers/my-new-paper.pdf'. The URL /papers/my-new-paper.pdf must stay stable.
   */
  pdf?: string;
  /** PDF hosted elsewhere, e.g. by the publisher. Ignored when `pdf` is set. */
  pdfUrl?: string;
  /** Number of pages. */
  pages?: number;
  /** Conference or journal, or university and faculty for a thesis. */
  venue?: string;
  /** City and country. */
  location?: string;
  /** e.g. 'Accepted' or 'Preprint'. Only if stated or verified. */
  status?: string;
  /** Further short facts shown as tags, e.g. 'Written in Czech'. */
  tags?: string[];
  /** e.g. '10.1145/…'. */
  doi?: string;
  /** For the citation: full proceedings title, page range and publisher. */
  booktitle?: string;
  pageRange?: string;
  publisher?: string;
  /**
   * Further links, shown on the home page and in the details of the entry's
   * own page. `text` (details only) defaults to the URL.
   */
  links?: { label: string; url: string; text?: string }[];
  /** Overrides the generated BibTeX key. */
  bibKey?: string;
}

export const publications: Publication[] = [
  {
    title: 'Using Sparse Representations in Interpretable Recommendation Tasks',
    date: '2027-03', // conference: 21–25 March 2027
    venue: 'ECIR ’27: 49th European Conference on Information Retrieval',
    location: 'Southampton, United Kingdom',
    status: 'Accepted',
  },
  {
    kind: 'Diploma thesis',
    title: 'Interfaces for Interpretable Steering of Recommender Systems with Sparse Autoencoders',
    authors: ['Václav Stibor'],
  },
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
  {
    slug: 'streamlitrecommenders',
    title: 'StreamlitRecommenders: Towards Recommendation Inspectability as a New Reproducibility Standard',
    authors: ['Václav Stibor', 'Vojtěch Vančura', 'Ladislav Peška'],
    date: '2026-09-27', // Crossref record of the DOI
    abstract:
      'Reproducibility remains a persistent challenge in recommender systems (RS) research. While sharing datasets, code, or evaluation details is becoming standard, the support for model inspection and understanding is rare. This limits insight into the model behavior for individual users, its failure modes, or the influence of its hyperparameters. We argue that these issues may be alleviated through a visual inspection of model outputs, yet building such a system from scratch may impose a prohibitive burden on model authors. Therefore, we present StreamlitRecommenders, a lightweight Python library for effortless building of interactive RS demonstrations. The framework acts as a thin presentation layer atop existing recommender implementations, requiring minimal additional code and no expertise in web development or Streamlit internals. By lowering this entry barrier, we aim to promote interactive model inspection as a standard component of reproducible RS research.',
    pdfUrl: 'https://dl.acm.org/doi/pdf/10.1145/3773078.3841275',
    pages: 3,
    venue: 'RecSys ’26: 20th ACM Conference on Recommender Systems',
    location: 'Minneapolis, Minnesota, USA',
    doi: '10.1145/3773078.3841275',
    booktitle: 'Proceedings of the 20th ACM Conference on Recommender Systems',
    pageRange: '1832--1834',
    publisher: 'ACM',
    links: [{ label: 'ACM Digital Library', url: 'https://dl.acm.org/doi/10.1145/3773078.3841275' }],
  },
  {
    slug: 'financial-news-sentiment-analysis',
    kind: 'Bachelor thesis',
    title: 'Financial News Sentiment Analysis',
    authors: ['Václav Stibor'],
    date: '2024-09-05', // accepted (dspace.cuni.cz record)
    abstract:
      'In the current generation of information overload, monitoring associations and comprehending media and online news content, especially for investment purposes, is becoming increasingly demanding. This thesis addresses the challenge by developing an application that evaluates entity-level sentiment analysis and visualises connections between companies and news articles. The cornerstone of the application is the extraction of data from news articles, sentiment analysis of the extracted entities, and the provision of this information as an indicator of potential future influences on a company’s stock price. The application is designed to be easy to use and intuitive, allowing users to navigate to the articles and perform their analysis to verify the values provided by the application.',
    pdfUrl: 'https://dspace.cuni.cz/bitstream/handle/20.500.11956/194967/130402156.pdf?sequence=1&isAllowed=y',
    venue: 'Charles University, Faculty of Mathematics and Physics',
    location: 'Prague, Czech Republic',
    tags: ['Written in Czech'],
    links: [
      {
        label: 'Repository',
        text: 'Charles University Digital Repository',
        url: 'https://dspace.cuni.cz/handle/20.500.11956/194967',
      },
      {
        label: 'Google Scholar',
        text: 'scholar.google.com',
        url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=HN_qew8AAAAJ&citation_for_view=HN_qew8AAAAJ:u-x6o8ySG0sC',
      },
    ],
  },
];
