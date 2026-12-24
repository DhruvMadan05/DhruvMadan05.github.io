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

/* Shows the headshot, or initials when no photo is set. */
function renderPortrait(site) {
  const initials = site.name.split(/\s+/).map(word => word[0]).join("").slice(0, 2).toUpperCase();
  render("[data-site-photo]", site.photo
    ? image({ src: site.photo, alt: `Photo of ${site.name}`, sizes: "220px", priority: true })
    : html`<span aria-hidden="true">${initials}</span>`);
}

export function renderLayout(site) {
  document.title = document.title.replace("Portfolio", site.name);
  renderHeader(site);
  renderFooter(site);
  renderSocialIcons(site);
  renderPortrait(site);
  render("[data-site-role]", [site.role, site.location].filter(Boolean).join(" · "));
  render("[data-site-tagline]", site.tagline);
  render("[data-site-intro]", site.intro);
  document.querySelectorAll("[data-resume-link]").forEach(link => { link.href = site.resumeFile; });
}
