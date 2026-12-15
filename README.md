# Václav Stibor — personal research website

A small static site: a one-page introduction, a **Selected Research** list, and one page per paper with
the abstract, an inline PDF viewer (desktop), a permanent PDF link and a BibTeX entry.

Built with [Astro](https://astro.build) (static output, no client framework), deployed to GitHub Pages
by GitHub Actions. The home page ships no JavaScript. Paper pages use a few lines of JavaScript for the
inline viewer and the copy button, and work without it.

## Structure

```
public/
  papers/
    the-answer-was-already-there.pdf   ← the paper, served as-is at /papers/<file>.pdf
  favicon.svg, favicon.ico, apple-touch-icon.png, og.png
src/
  site.config.ts          ← name, tagline, bio, contact links, site URL
  data/publications.ts    ← publications (metadata + PDF path)
  pages/
    index.astro           ← home: About, Selected Research, Contact
    papers/[slug].astro   ← one page per publication, generated from the data
    sitemap.xml.ts, robots.txt.ts, 404.astro
  components/             ← Header, Footer, PublicationEntry, ActionLink
  layouts/Base.astro      ← <head>: SEO, Open Graph, icons, structured data
  lib/                    ← URL, publication and contact helpers
  styles/global.css       ← design tokens and shared styles
.github/workflows/deploy.yml
```

Every personal detail is defined once: in `src/site.config.ts` or `src/data/publications.ts`.

## Local development

Requires Node.js 22.23.4 or newer (CI uses the version in `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321, with live reload
npm run build     # production build into dist/
npm run preview   # serve dist/ locally
```

## Filling in the placeholders

`src/site.config.ts` contains empty strings where information was not available:

| Field              | What to put there                                                   |
| ------------------ | ------------------------------------------------------------------- |
| `contact.linkedin` | `https://www.linkedin.com/in/<username>`                            |
| `contact.scholar`  | Google Scholar profile URL. Leave empty if there is no profile.     |
| `url`              | Only needed for builds outside GitHub Actions (see Deployment)      |

`contact.github` is already set. The Contact section lists profile links only: by design the site
never shows an email address.

Empty entries are simply left out of the built site. The **Contact** section and its navigation
item appear once at least one contact entry is filled in. While `npm run dev` runs, missing entries
are shown as dashed placeholders, and `npm run build` ends with a warning listing them.

## Adding a contribution

Everything under **Contributions** comes from the `publications` list in
`src/data/publications.ts`. Write entries in any order: the home page sorts them newest first, and
every entry is shown in the same format (title, authors, venue, tags, collapsed abstract, links).
Anything left out is shown as "TBA".

```ts
{
  slug: 'fine-grained-user-control',            // optional: own page at /papers/fine-grained-user-control/
  kind: 'Bachelor thesis',                      // optional tag; leave out for a paper
  title: '…',
  subtitle: '…',                                // optional
  authors: ['…', 'Václav Stibor', '…'],         // exactly as on the work, in order
  date: '2027-03-01',                           // YYYY-MM-DD, YYYY-MM or YYYY; leave out while unknown
  abstract: '…',
  pdf: 'papers/fine-grained-user-control.pdf',  // PDF hosted here (file in public/papers/), or
  pdfUrl: 'https://…',                          // PDF hosted elsewhere
  pages: 12,                                    // optional
  venue: '…',                                   // conference, or university for a thesis
  location: 'Prague, Czech Republic',           // optional
  status: 'Accepted',                           // optional, only if real
  doi: '10.1145/…',                             // optional
  booktitle: '…', pageRange: '1--4', publisher: 'ACM',   // optional, for the BibTeX entry
  links: [{ label: 'Code', url: 'https://github.com/…' }],  // optional
},
```

An entry with a `slug` needs title, authors, date and abstract; it gets its own page with the
abstract, details, Google Scholar `citation_*` tags, schema.org data and a BibTeX entry, and appears
in the sitemap. Without a `slug` (e.g. accepted work that is not public yet) it is listed on the home
page only. An entry without a `date` stays directly below the entry written before it. If a `pdf`
file is missing, the build stops and names the expected path. All fields are documented in the
`Publication` interface at the top of the file.

## Deployment (GitHub Pages)

One-time setup:

1. Push this repository to GitHub. GitHub Pages on the **Free** plan only works for **public**
   repositories; a private repository needs GitHub Pro or higher. The published site is public
   either way.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` (or run the workflow manually under **Actions → Deploy to GitHub Pages**).

The workflow (`.github/workflows/deploy.yml`) installs dependencies with `npm ci`, builds the site,
checks that the paper PDFs are in the output and publishes `dist/`.

**Base path.** The workflow reads the site address from the repository's Pages settings and passes it
to the build, so links are correct whether the site is served at
`https://<user>.github.io/<repository>/`, at `https://<user>.github.io/` (repository named
`<user>.github.io`) or on a custom domain. Nothing needs to change in the code. Outside GitHub
Actions, set `url` in `src/site.config.ts`, or the `SITE_URL` and `BASE_PATH` environment variables.

**Custom domain (e.g. vaclavstibor.com).**

1. At the DNS provider, point the apex domain to GitHub Pages with four `A` records:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Optionally add a
   `CNAME` record `www → <user>.github.io`.
2. In **Settings → Pages → Custom domain**, enter the domain, wait for the DNS check, then tick
   **Enforce HTTPS**.
3. Re-run the deploy workflow. The base path becomes `/` and canonical URLs switch to the new domain
   automatically. No `CNAME` file is needed when deploying with GitHub Actions.

## Paper URLs

- PDFs are plain static files: `public/papers/<name>.pdf` is served at `/papers/<name>.pdf`. The
  paper's page lives next to it at `/papers/<slug>/`.
- **Never rename or move a published PDF.** Other people cite and link to it. GitHub Pages cannot
  issue server-side redirects, so if a new location is ever needed, keep a copy at the old path too.
- GitHub Pages serves `.pdf` files with `Content-Type: application/pdf`. Custom response headers
  (such as `Content-Disposition`) are not configurable there. The **Download PDF** links therefore
  use the HTML `download` attribute, which browsers honour for same-site files, and suggest a file
  name like `Stibor-2026-The-Answer-Was-Already-There.pdf`.
- For long-term archiving and a citable DOI that does not depend on this website, upload the PDF to
  [Zenodo](https://zenodo.org) and add the DOI to the publication's `doi` field. The page and BibTeX
  pick it up.

## Images

`public/og.png` (link preview, 1200×630) and the icons (`favicon.svg`, `favicon.ico`,
`apple-touch-icon.png`) are static files: an Inter "VS" monogram and the name with the tagline on the
site background. If the name or tagline changes, replace `og.png` with an updated image of the same
size.

## Notes

- No analytics, cookies, external fonts or third-party requests. Inter is self-hosted via
  `@fontsource-variable/inter`.
- Respects `prefers-reduced-motion` (no smooth scrolling or arrow nudges when reduced motion is
  requested).
- `.devcontainer/` (the local development container, including an SSH private key in
  `.devcontainer/ssh/`) and private working files (`.claude/`, `notes/`, `prompt.txt`) are excluded
  in `.gitignore`. Keep it that way: the repository is public.
