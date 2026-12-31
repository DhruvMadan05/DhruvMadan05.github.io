/* ============================================================
   SITE — who you are. Start here.
   ============================================================ */

export const SITE = {
  name: "Dhruv Madan",              // shown in the nav, footer and browser tab
  role: "Robotics Engineer",        // short label above your tagline
  location: "Greater Boston, MA",
  tagline: "Hi, I'm Dhruv. I build cool things with robotics and software.",
  intro: "I'm a Robotics engineer who wants to make the world a better place through thoughtful technology.",
  email: "Dmadan@wpi.edu",

  photo: "/images/square_headshot.jpg",          // square headshot, or "" to show your initials
  resumeFile: "/images/Dhruv_Madan_Resume.pdf",
  showResumeDetails: false,         // true = also list work / education / skills above the PDF

  /* Every link appears in the footer. Links with an `icon` also appear
     under your photo. Icons: any name from https://tabler.io/icons */
  links: [
    { label: "GitHub", url: "https://github.com/DhruvMadan05" },
    { label: "LinkedIn", url: "https://linkedin.com/in/madan-dhruv/", icon: "brand-linkedin" },
    { label: "Instagram", url: "https://www.instagram.com/dhruv.m_photos/", icon: "brand-instagram" },
  ],

  /* The top menu. Delete a line to hide a page, reorder to rearrange. */
  nav: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about/" },
    { label: "Resume", path: "/resume/" },
    { label: "Timeline", path: "/timeline/" },
    { label: "Projects", path: "/projects/" },
    { label: "Photography", path: "/photography/" },
  ],
};
