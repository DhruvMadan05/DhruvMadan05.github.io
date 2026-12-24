/* The Photography page gallery. */

import { html, render } from "../html.js";

const COLUMNS = 3;

const sortByOrder = photos =>
  [...photos].sort((a, b) => (a.order ?? Number.MAX_VALUE) - (b.order ?? Number.MAX_VALUE));

const photoImage = ({ src, alt }) => html`<img src="${src}" alt="${alt}" loading="lazy">`;

/* Deals photos out to columns left to right, so `order` reads across the page. */
export function renderPhotos(selector, photos) {
  const sorted = sortByOrder(photos);
  const columns = Array.from({ length: COLUMNS }, (_, column) =>
    sorted.filter((_, i) => i % COLUMNS === column));

  render(selector, columns.map(column =>
    html`<div class="photo-col">${column.map(photoImage)}</div>`));
}
