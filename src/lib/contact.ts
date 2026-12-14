import { contactLabels, site, type ContactKey } from '../site.config';

export interface ContactEntry {
  key: ContactKey;
  label: string;
  /** Empty when the value is still a placeholder in site.config.ts. */
  href: string;
  /** Text shown for the link, e.g. 'github.com/username'. */
  text: string;
}

const all: ContactEntry[] = (Object.keys(site.contact) as ContactKey[]).map((key) => {
  const href = site.contact[key].trim();
  return {
    key,
    label: contactLabels[key],
    href,
    text: href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
  };
});

/** Entries with a real value. */
export const contacts = all.filter((c) => c.href);

/** Entries still empty in site.config.ts. */
export const missingContacts = all.filter((c) => !c.href);

/**
 * What the Contact section renders: the real entries in production; in
 * `npm run dev` also the missing ones, as visible placeholders.
 */
export const contactsToRender = import.meta.env.DEV ? all : contacts;
