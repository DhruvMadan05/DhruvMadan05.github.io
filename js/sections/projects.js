/* Project cards, and the dialog that opens when one is clicked. */

import { $, html, icon, linkAttrs, render, tagRow } from "../html.js";
import { image } from "../image.js";

const projectCard = (project, index) => html`
  <button class="project-card" data-project="${index}" aria-haspopup="dialog">
    <div class="card-thumb acc-${project.accent || "teal"}">${icon(project.icon || "folder")}</div>
    <div class="card-title">${project.title}</div>
    <div class="card-sub">${project.subtitle}</div>
    ${tagRow(project.tags)}
  </button>`;

const projectDetail = ({ title, subtitle, year, tags, description, highlights = [], images = [], links = [] }) => html`
  <div class="dialog-top">
    <div>
      <h2>${title}</h2>
      <div class="dialog-year">${year}</div>
    </div>
    <button class="dialog-close" aria-label="Close">✕</button>
  </div>
  ${tagRow(tags)}
  <p class="dialog-desc">${description || subtitle}</p>
  ${highlights.length > 0 && html`
    <ul class="dialog-highlights">${highlights.map(item => html`<li>${item}</li>`)}</ul>`}
  ${images.length > 0 && html`
    <div class="dialog-gallery">
      ${images.map(src => image({ src, alt: `${title} screenshot`, sizes: "(max-width: 480px) 100vw, 320px" }))}
    </div>`}
  ${links.length > 0 && html`
    <div class="btn-row">
      ${links.map(({ url, label }) => html`<a class="btn btn-ghost" ${linkAttrs(url)}>${label} ↗</a>`)}
    </div>`}`;

/* Draws a grid of cards into `selector`. `limit` shows only the first few. */
export function renderProjects(selector, projects, { limit } = {}) {
  const grid = render(selector, projects.slice(0, limit).map(projectCard));
  const dialog = $("#project-dialog");
  if (!grid || !dialog) return;

  grid.addEventListener("click", event => {
    const card = event.target.closest("[data-project]");
    if (!card) return;
    render("#project-dialog .dialog-inner", projectDetail(projects[card.dataset.project]));
    dialog.showModal();
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog || event.target.closest(".dialog-close")) dialog.close();
  });
}
