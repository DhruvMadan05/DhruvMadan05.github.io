/* ============================================================
   PHOTOS — the Photography page gallery.

   To add one, put the file in images/photos/ and copy a line.
   Then run `python3 scripts/optimize_images.py` (optional, but
   it makes the page load many times faster).

   src    path to the image
   alt    short description, used as the caption and by screen readers
   order  optional number, lower appears first. Photos without
          an order come last, in the order listed here.
   ============================================================ */

export const PHOTOS = [
  { src: "/images/photos/90A3949.jpg", alt: "Denmark Flag", order: 5 },
  { src: "/images/photos/90A4145-HDR.jpg", alt: "Cherry Blossom trees", order: 1 },
  { src: "/images/photos/90A4378.jpg", alt: "Highland Cow", order: 2 },
  { src: "/images/photos/MG_5531.jpg", alt: "Solar Eclipse", order: 3 },
  { src: "/images/photos/63DBC541823EEF4145581F2763646120.jpg", alt: "Humayun’s Tomb", order: 1 },
  { src: "/images/photos/390A0459.jpg", alt: "Lyn Lapid", order: 1 },
  { src: "/images/photos/390A3052.jpg", alt: "Pyramids", order: 2 },
  { src: "/images/photos/IMG_0578.jpg", alt: "Sunset", order: 10 },
  { src: "/images/photos/IMG_2527.jpg", alt: "Moon", order: 10 },
  { src: "/images/photos/IMG_2315_Original.jpg", alt: "Snowflake" },
  { src: "/images/photos/IMG_5255.jpg", alt: "fall colors" },
  { src: "/images/photos/IMG_9876.jpg", alt: "Snow" },
];
