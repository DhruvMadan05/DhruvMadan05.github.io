/* Project cards, and the dialog that opens when one is clicked. */

import { $, html, icon, render, tagRow } from "../html.js";
import { image } from "../image.js";

const projectCard = (project, index) => html`
  <button class="project-card" data-project="${index}" aria-haspopup="dialog">
    ${project.cover
      ? html`<div class="card-thumb card-cover">${image({ src: project.cover, sizes: "(max-width: 640px) 100vw, 400px" })}</div>`
      : html`<div class="card-thumb acc-${project.accent || "teal"}">${icon(project.icon || "folder")}</div>`}
    <div class="card-title">${project.title}</div>
    <div class="card-sub">${project.subtitle}</div>
    ${tagRow(project.tags)}
  </button>`;

const barChart = ({ title, unit = "", bars, note }) => {
  const max = Math.max(...bars.map(bar => bar.value));
  return html`
    <figure class="bar-chart">
      <figcaption>${title}</figcaption>
      ${bars.map(({ label, value }) => html`
        <div class="bar-row">
          <span class="bar-label">${label}</span>
          <span class="bar-track"><span class="bar-fill" style="width: ${max > 0 ? value / max * 100 : 0}%"></span></span>
          <span class="bar-value">${unit === "$" ? `$${value.toFixed(2)}` : `${value.toFixed(2)} ${unit}`}</span>
        </div>`)}
      ${note && html`<p class="chart-note">${note}</p>`}
    </figure>`;
};

const projectSection = ({ heading, text, bullets = [], stats = [], charts = [], images = [] }) => html`
  <section class="dialog-section">
    <h3>${heading}</h3>
    ${text && html`<p>${text}</p>`}
    ${bullets.length > 0 && html`<ul>${bullets.map(item => html`<li>${item}</li>`)}</ul>`}
    ${stats.length > 0 && html`
      <div class="stat-row">${stats.map(({ value, label }) => html`
        <div class="stat"><div class="stat-value">${value}</div><div class="stat-label">${label}</div></div>`)}
      </div>`}
    ${charts.map(barChart)}
    ${images.length > 0 && html`
      <div class="section-photos">${images.map(({ src, caption }) => html`
        <figure>
          ${image({ src, alt: caption, sizes: "(max-width: 680px) 100vw, 624px" })}
          <figcaption>${caption}</figcaption>
        </figure>`)}
      </div>`}
  </section>`;

const projectDetail = ({ title, subtitle, year, tags, description, sections = [], highlights = [], images = [], links = [] }) => html`
  <div class="dialog-top">
    <div>
      <h2>${title}</h2>
      <div class="dialog-year">${year}</div>
    </div>
    <button class="dialog-close" aria-label="Close">✕</button>
  </div>
  ${tagRow(tags)}
  <p class="dialog-desc">${description || subtitle}</p>
  ${sections.map(projectSection)}
  ${highlights.length > 0 && html`
    <ul class="dialog-highlights">${highlights.map(item => html`<li>${item}</li>`)}</ul>`}
  ${images.length > 0 && html`
    <div class="dialog-gallery">
      ${images.map(src => image({ src, alt: `${title} screenshot`, sizes: "(max-width: 480px) 100vw, 320px" }))}
    </div>`}
  ${links.length > 0 && html`
    <div class="btn-row">
      ${links.map(({ url, label }) => html`<a class="btn btn-ghost" href="${url}" target="_blank" rel="noopener">${label} ↗</a>`)}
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
    dialog.scrollTop = 0;
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog || event.target.closest(".dialog-close")) dialog.close();
  });
}
