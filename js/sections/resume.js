/* The Resume page: embedded PDF, plus optional details above it. */

import { $, html, render, tagRow } from "../html.js";
import { renderResumeEntries } from "./timeline.js";

const skillGroup = ({ group, items }) => html`
  <div class="skill-group">
    <h3>${group}</h3>
    ${tagRow(items)}
  </div>`;

export function renderResume(site, timeline, skills) {
  const embed = $("#resume-embed");
  if (!embed) return;
  embed.src = site.resumeFile;

  if (!site.showResumeDetails) return;
  renderResumeEntries("#resume-work", timeline, "work");
  renderResumeEntries("#resume-education", timeline, "education");
  render("#resume-skills", skills.map(skillGroup));
  $("#resume-details").hidden = false;
}
