/* The Photography page: the gallery, and the full-screen viewer. */

import { $, html, render } from "../html.js";
import { image } from "../image.js";

const PRIORITY_COUNT = 3; // the first row loads right away, the rest while scrolling

const smallScreen = matchMedia("(max-width: 600px)");
const tinyScreen = matchMedia("(max-width: 380px)");
const columnCount = () => (tinyScreen.matches ? 1 : smallScreen.matches ? 2 : 3);

const sortByOrder = photos =>
  [...photos].sort((a, b) => (a.order ?? Number.MAX_VALUE) - (b.order ?? Number.MAX_VALUE));

const thumbnail = ({ src, alt }, index) => html`
  <button class="photo" data-photo="${index}" aria-haspopup="dialog">
    ${image({
      src, alt,
      sizes: "(max-width: 380px) 100vw, (max-width: 600px) 50vw, 290px",
      priority: index < PRIORITY_COUNT,
    })}
  </button>`;

/* Deals photos out to columns left to right, so `order` reads across the page. */
function drawGallery(selector, photos) {
  const thumbnails = photos.map(thumbnail);
  const count = columnCount();
  const columns = Array.from({ length: count }, (_, column) =>
    thumbnails.filter((_, i) => i % count === column));
  return render(selector, columns.map(column => html`<div class="photo-col">${column}</div>`));
}

/* Full-screen viewer. Returns a function that opens it at a given photo. */
function createViewer(photos) {
  const viewer = document.createElement("dialog");
  viewer.className = "photo-viewer";
  viewer.setAttribute("aria-label", "Photo viewer");
  viewer.innerHTML = html`
    <figure></figure>
    <button class="viewer-btn viewer-prev" data-step="-1" aria-label="Previous photo">‹</button>
    <button class="viewer-btn viewer-next" data-step="1" aria-label="Next photo">›</button>
    <button class="viewer-btn viewer-close" aria-label="Close">✕</button>`;
  document.body.append(viewer);

  let current = 0;
  function show(index) {
    current = (index + photos.length) % photos.length;
    const { src, alt } = photos[current];
    $("figure", viewer).innerHTML = html`
      ${image({ src, alt, priority: true })}
      <figcaption aria-live="polite">${alt}</figcaption>`;
  }

  viewer.addEventListener("click", event => {
    const step = event.target.closest("[data-step]");
    if (step) show(current + Number(step.dataset.step));
    else if (!event.target.closest("img")) viewer.close();
  });
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  return index => {
    show(index);
    viewer.showModal();
  };
}

export function renderPhotos(selector, photos) {
  const sorted = sortByOrder(photos);
  const gallery = drawGallery(selector, sorted);
  if (!gallery) return;

  for (const query of [smallScreen, tinyScreen]) {
    query.addEventListener("change", () => drawGallery(selector, sorted));
  }

  const openViewer = createViewer(sorted);
  gallery.addEventListener("click", event => {
    const photo = event.target.closest("[data-photo]");
    if (photo) openViewer(Number(photo.dataset.photo));
  });
}
