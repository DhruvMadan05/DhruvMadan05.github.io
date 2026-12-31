/* Everything shared by all pages: header, footer, tab title, and the
   data-site-* placeholders used in the HTML files. */

import { html, icon, linkAttrs, render } from "../html.js";
import { image } from "../image.js";

function currentPath() {
  const path = location.pathname.replace(/index\.html$/, "");
  return path.endsWith("/") ? path : path + "/";
}

function renderHeader(site) {
  const current = currentPath();
  render("#site-header", html`
    <div class="wrap nav">
      <a class="nav-name" href="/">${site.name}</a>
      <nav class="nav-links" aria-label="Main">
        ${site.nav.map(({ path, label }) => html`
          <a href="${path}"${path === current && html` aria-current="page"`}>${label}</a>`)}
      </nav>
    </div>`);
}

function renderFooter(site) {
  render("#site-footer", html`
    <div class="wrap footer-inner">
      <p>© ${new Date().getFullYear()} ${site.name}</p>
      <div class="footer-links">
        ${site.email && html`<a href="mailto:${site.email}">Email</a>`}
        ${site.links.map(({ url, label }) => html`<a ${linkAttrs(url)}>${label}</a>`)}
      </div>
    </div>`);
}

function renderSocialIcons(site) {
  const links = [
    site.email && { label: "Email", url: `mailto:${site.email}`, icon: "mail" },
    ...site.links,
  ].filter(link => link && link.icon);

  render("[data-site-social]", links.map(link =>
    html`<a ${linkAttrs(link.url)} aria-label="${link.label}">${icon(link.icon)}</a>`));
}

const initials = name =>
  name.split(/\s+/).map(word => word[0]).join("").slice(0, 2).toUpperCase();

/* Shows the headshot, or initials when no photo is set. */
function renderPortrait(site) {
  render("[data-site-photo]", site.photo
    ? image({ src: site.photo, alt: `Photo of ${site.name}`, sizes: "220px", priority: true })
    : html`<span aria-hidden="true">${initials(site.name)}</span>`);
}

/* Tab title, search description, and an initials favicon. */
function renderHead(site) {
  document.title = document.title.replace("Portfolio", site.name);

  const favicon = html`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="14" fill="#0f6e56"/>
      <text x="32" y="42" text-anchor="middle" font-family="sans-serif" font-size="28"
        font-weight="600" fill="#fff">${initials(site.name)}</text>
    </svg>`;
  document.head.insertAdjacentHTML("beforeend", html`
    <meta name="description" content="${site.intro}">
    <link rel="icon" href="data:image/svg+xml,${encodeURIComponent(String(favicon).trim())}">`);
}

/* Lets supporting browsers fetch a page when its link is hovered,
   so it opens almost instantly. Others ignore this. */
function prefetchLinks() {
  const script = document.createElement("script");
  script.type = "speculationrules";
  script.textContent = JSON.stringify({
    prefetch: [{ where: { href_matches: "/*/" }, eagerness: "moderate" }],
  });
  document.head.append(script);
}

export function renderLayout(site) {
  renderHead(site);
  prefetchLinks();
  renderHeader(site);
  renderFooter(site);
  renderSocialIcons(site);
  renderPortrait(site);
  render("[data-site-role]", [site.role, site.location].filter(Boolean).join(" · "));
  render("[data-site-tagline]", site.tagline);
  render("[data-site-intro]", site.intro);
  document.querySelectorAll("[data-resume-link]").forEach(link => { link.href = site.resumeFile; });
}
