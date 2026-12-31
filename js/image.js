/* Responsive images. Uses the small copies made by
   scripts/optimize_images.py, or the original file if there are none. */

import { html } from "./html.js";
import { OPTIMIZED_IMAGES } from "./image-manifest.js";

const DEFAULT_WIDTH = 960;

/* sizes     how wide the image is displayed, e.g. "220px" or "50vw"
   priority  true for images visible as soon as the page opens */
export function image({ src, alt = "", sizes = "100vw", priority = false }) {
  const loading = priority ? html`fetchpriority="high"` : html`loading="lazy" decoding="async"`;
  const optimized = OPTIMIZED_IMAGES[src];
  if (!optimized) return html`<img src="${src}" alt="${alt}" ${loading}>`;

  const { base, widths, width, height } = optimized;
  const file = w => `${base}-${w}.webp`;
  const defaultWidth = widths.find(w => w >= DEFAULT_WIDTH) ?? widths.at(-1);
  return html`<img alt="${alt}" ${loading} width="${width}" height="${height}" sizes="${sizes}"
    srcset="${widths.map(w => `${encodeURI(file(w))} ${w}w`).join(", ")}" src="${file(defaultWidth)}">`;
}
