/**
 * Central site configuration.
 *
 * Every personal detail on the site comes from this file (publications live in
 * src/data/publications.ts). Change it here and every page, meta tag and
 * structured-data block follows.
 *
 * Placeholders: an empty string means "not provided yet". Empty links are left
 * out of the built site, shown as marked placeholders while `npm run dev` runs,
 * and listed as a warning at the end of `npm run build`.
 */
export const site = {
  name: 'Václav Stibor',

  /**
   * Canonical address of the site, without a trailing slash,
   * e.g. 'https://vaclavstibor.com'.
   *
   * Leave empty while the site is hosted on GitHub Pages: the deploy workflow
   * reads the address (including a custom domain) from the repository's Pages
   * settings. A value here is used for builds outside GitHub Actions.
   */
  url: '',

  /** Language of the page content (BCP 47). */
  lang: 'en',

  /**
   * Under the name in the hero: 'TBA' (shown as "to be announced") or a list
   * of areas shown as tags, e.g. ['Machine Learning', 'Recommender Systems'].
   */
  tagline: 'TBA' as 'TBA' | readonly string[],

  /**
   * Short introduction in the hero; also the default meta description and the
   * schema.org description, unless it is 'TBA' (then `description` is used).
   */
  bio: 'TBA',

  /** Meta description of the home page while `bio` is 'TBA'. */
  description: 'Research papers by Václav Stibor.',

  /** Research areas, used for structured data (schema.org `knowsAbout`). */
  topics: ['Computer Science', 'Machine Learning', 'Recommender Systems'],

  /**
   * Contact section: profile links only. Only non-empty entries are shown, in
   * this order. By design the site never shows an email address.
   * PLACEHOLDERS: fill in the empty ones. Add Google Scholar only if a real
   * profile exists.
   */
  contact: {
    github: 'https://github.com/vaclavstibor',
    linkedin: 'https://www.linkedin.com/in/v%C3%A1clav-stibor-a26892293',
    scholar: 'https://scholar.google.com/citations?user=HN_qew8AAAAJ&hl=en',
  },
} as const;

export type ContactKey = keyof typeof site.contact;

/** Display labels for the contact entries. */
export const contactLabels: Record<ContactKey, string> = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  scholar: 'Google Scholar',
};
