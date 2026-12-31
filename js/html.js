/* Tiny helpers for building HTML from content. */

export const $ = (selector, root = document) => root.querySelector(selector);

class SafeHTML {
  constructor(value) { this.value = value; }
  toString() { return this.value; }
}

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function toHTML(value) {
  if (value == null || value === false) return "";
  if (Array.isArray(value)) return value.map(toHTML).join("");
  if (value instanceof SafeHTML) return value.value;
  return String(value).replace(/[&<>"']/g, char => ESCAPES[char]);
}

/* Template tag: html`<p>${text}</p>`
   Inserted values are escaped automatically, except for nested html`...`
   results. Arrays are joined; null, undefined and false are skipped. */
export function html(strings, ...values) {
  return new SafeHTML(strings.reduce((out, part, i) => out + toHTML(values[i - 1]) + part));
}

/* Fill an element if it exists on this page. Returns the element or null. */
export function render(selector, content) {
  const el = $(selector);
  if (el) el.innerHTML = toHTML(content);
  return el;
}

/* ---------- Small pieces shared by several sections ---------- */

const ICONS_URL = "https://cdn.jsdelivr.net/npm/@tabler/icons@3.30.0/icons/outline";

/* name: any icon from https://tabler.io/icons. Only the icons in use are downloaded. */
export const icon = name =>
  html`<span class="icon" style="--icon: url('${ICONS_URL}/${name}.svg')" aria-hidden="true"></span>`;

export const tagRow = (tags = []) =>
  html`<div class="tag-row">${tags.map(tag => html`<span class="tag">${tag}</span>`)}</div>`;

/* Attributes that open web links in a new tab, leaving mailto: links alone. */
export const linkAttrs = url =>
  html`href="${url}"${/^https?:/.test(url) && html` target="_blank" rel="noopener"`}`;
