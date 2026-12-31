/* Fills every page with the information in content/.
   All pages share this file; sections a page doesn't have are skipped. */

import { ABOUT, SKILLS } from "../content/about.js";
import { PHOTOS } from "../content/photos.js";
import { PROJECTS } from "../content/projects.js";
import { SITE } from "../content/site.js";
import { TIMELINE } from "../content/timeline.js";

import { html, render } from "./html.js";
import { renderLayout } from "./sections/layout.js";
import { renderPhotos } from "./sections/photos.js";
import { renderProjects } from "./sections/projects.js";
import { renderResume } from "./sections/resume.js";
import { renderTimeline, setUpTimelineFilters } from "./sections/timeline.js";

const FEATURED_COUNT = 3;

renderLayout(SITE);

// Home
renderProjects("#featured-grid", PROJECTS, { limit: FEATURED_COUNT });
renderTimeline("#timeline-preview", TIMELINE, { limit: FEATURED_COUNT });

// Other pages
render("#about-text", ABOUT.map(paragraph => html`<p>${paragraph}</p>`));
renderResume(SITE, TIMELINE, SKILLS);
renderTimeline("#timeline-full", TIMELINE);
setUpTimelineFilters("#timeline-filters", "#timeline-full", TIMELINE);
renderProjects("#project-grid", PROJECTS);
renderPhotos("#photo-masonry", PHOTOS);
