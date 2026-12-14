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

  /** One line under the name in the hero. */
  tagline: 'Computer Science · Machine Learning · Recommender Systems',

  /** Short introduction in the hero; also the default meta description. */
  bio: 'I work on machine learning and recommender systems, with a particular interest in interpretable models, sparse autoencoders, and user-controllable AI systems.',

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
    linkedin: '', // e.g. 'https://www.linkedin.com/in/username'
    scholar: '', // e.g. 'https://scholar.google.com/citations?user=…'
  },
} as const;

export type ContactKey = keyof typeof site.contact;

/** Display labels for the contact entries. */
export const contactLabels: Record<ContactKey, string> = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  scholar: 'Google Scholar',
};
