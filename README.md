# Portfolio website

A clean, fast, static portfolio. Everything personal lives in **`content/`** and
**`images/`**. There is no build step: edit a file, push, done.

## Make it yours

1. Copy this repo (fork it, or "Use this template"). Name it
   `your-username.github.io` so it is served from the root of a domain.
2. **Delete `CNAME`**, or replace its contents with your own domain.
3. Edit the files in `content/`:

   | File | What it controls |
   | --- | --- |
   | `site.js` | Name, tagline, email, social links, headshot, resume, menu |
   | `about.js` | About page text, and skills for the Resume page |
   | `projects.js` | Project cards (the first 3 are featured on Home) |
   | `timeline.js` | Jobs and education, sorted for you |
   | `photos.js` | Photography gallery |

   Each file starts with a short explanation of its fields.
4. Replace the files in `images/` with your own headshot, resume PDF and
   photos, and update their paths in `content/`.
5. Optimize your photos (see below).
6. Push, then turn on **Settings → Pages → Deploy from a branch → main**.

## Preview on your computer

```sh
python3 -m http.server
```

Then visit http://localhost:8000. Opening `index.html` by double-clicking won't
work, because browsers block JavaScript modules on `file://` pages.

## Optimize photos

After adding or replacing a `.jpg` or `.png`, run:

```sh
pip install Pillow pikepdf           # first time only
python3 scripts/strip_metadata.py    # removes GPS location etc. from photos and PDFs in images/
python3 scripts/optimize_images.py   # makes small, fast-loading copies
```

Run the strip script **before you commit**: once a photo is pushed, its
location stays in the repo's history even if you clean it later. Files that are
already clean are not touched. If you skip `optimize_images.py`, new photos
still work but load slowly.

## Privacy and security

- Every push and pull request runs `scripts/check_metadata.py`, which fails if a
  photo or PDF still has private metadata. It is a safety net, not a
  replacement for the strip script, because by then the file is already public.
- Each page has a Content-Security-Policy tag listing where scripts, images and
  fonts may load from. To embed something from another site (a video, analytics),
  add that site to the tag in every page's HTML file.

## Common changes

- **Colors and fonts:** the variables at the top of `css/style.css`
- **Hide a page:** delete its line from `nav` in `content/site.js`. For
  Projects and Timeline, also remove their section and links from `index.html`.
- **Page headings:** in each page's `index.html`, e.g. `photography/index.html`
- **Icons:** use any name from https://tabler.io/icons

## How it's organized

```
content/        your information (start here)
images/         your headshot, resume, project images and photos
  optimized/    generated copies, don't edit
css/style.css   all styling, theme variables at the top
js/
  main.js       connects content/ to the pages
  sections/     one file per part of the site
  html.js       small helpers for building HTML safely
  image.js      picks the right image size for each screen
fonts/          self-hosted fonts (SIL Open Font License)
scripts/        photo and privacy tools
*/index.html    one folder per page, which gives clean URLs like /about/
*.html          redirects from old URLs such as /about.html
```
