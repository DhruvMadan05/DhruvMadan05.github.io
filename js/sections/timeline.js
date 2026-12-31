/* Jobs and education: the timeline, and the matching resume lists. */

import { $, html, render } from "../html.js";

const PRESENT = "Present";
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/* Accepts "Jun" or "June"; unknown or missing months count as 0. */
const monthNumber = month => MONTHS.indexOf(String(month).slice(0, 3).toLowerCase()) + 1;

/* An entry with no end hasn't started yet, so it sorts with the current ones. */
const endValue = entry =>
  !entry.end || entry.end === PRESENT ? Infinity : entry.end * 12 + monthNumber(entry.endMonth);
const startValue = entry =>
  entry.start ? entry.start * 12 + monthNumber(entry.startMonth) : Number.MAX_SAFE_INTEGER;

/* Newest first: latest end date, then latest start date. */
function sortNewestFirst(entries) {
  return [...entries].sort((a, b) =>
    endValue(a) === endValue(b) ? startValue(b) - startValue(a) : endValue(b) - endValue(a));
}

function dateRange({ start, startMonth, end, endMonth }) {
  const format = (month, year) => [month, year].filter(Boolean).join(" ");
  if (!start) return "Upcoming";
  if (!startMonth && start === end) return format(endMonth, end);
  if (!end) return `Starting ${format(startMonth, start)}`;
  return `${format(startMonth, start)} — ${end === PRESENT ? PRESENT : format(endMonth, end)}`;
}

const timelineHeading = entry => html`
  <span class="timeline-dates">${dateRange(entry)}</span>
  <span class="timeline-title">${entry.title}<span class="type-badge ${entry.type}">${entry.type}</span></span>
  <span class="timeline-org">${entry.org}</span>
  ${entry.description && html`<span class="timeline-desc">${entry.description}</span>`}`;

/* Entries with `details` open on click; the rest are plain. */
const timelineItem = entry => html`
  <div class="timeline-item ${entry.type}">
    <span class="timeline-dot" aria-hidden="true"></span>
    ${entry.details?.length ? html`
      <details class="timeline-details">
        <summary>${timelineHeading(entry)}<span class="timeline-toggle">Details</span></summary>
        <ul>${entry.details.map(point => html`<li>${point}</li>`)}</ul>
      </details>` : timelineHeading(entry)}
  </div>`;

const resumeEntry = entry => html`
  <div class="resume-entry">
    <div class="resume-line">
      <span class="resume-role">${entry.title}</span>
      <span class="resume-dates">${dateRange(entry)}</span>
    </div>
    <div class="resume-org">${entry.org}</div>
    ${entry.description && html`<div class="resume-desc">${entry.description}</div>`}
  </div>`;

/* Draws the timeline into `selector`. `limit` shows only the newest few. */
export function renderTimeline(selector, entries, { limit } = {}) {
  render(selector, sortNewestFirst(entries).slice(0, limit).map(timelineItem));
}

/* Makes the All / Work / Education buttons redraw the timeline. */
export function setUpTimelineFilters(filtersSelector, timelineSelector, entries) {
  const filters = $(filtersSelector);
  if (!filters) return;

  filters.addEventListener("click", event => {
    const clicked = event.target.closest("[data-filter]");
    if (!clicked) return;
    const type = clicked.dataset.filter;
    filters.querySelectorAll("[data-filter]").forEach(button =>
      button.setAttribute("aria-pressed", button === clicked));
    renderTimeline(timelineSelector, entries.filter(entry => type === "all" || entry.type === type));
  });
}

export function renderResumeEntries(selector, entries, type) {
  render(selector, sortNewestFirst(entries).filter(entry => entry.type === type).map(resumeEntry));
}
