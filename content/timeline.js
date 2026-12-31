/* ============================================================
   TIMELINE — jobs and education. Sorted newest-first for you,
   and reused on the Home and Resume pages.

   To add one, copy a block from `{` to `},` and fill it in.

   type         "work" or "education"
   title        your role or degree
   org          company or school
   start        year, e.g. 2025. Leave out to show "Upcoming"
   end          year, or "Present". Leave out for a job that hasn't started yet
   startMonth   month name (optional), e.g. "May"
   endMonth     month name (optional), e.g. "Aug"
   description  one or two sentences (optional)
   details      list of bullet points (optional). Adds a "Details" toggle
                that opens them when the entry is clicked
   ============================================================ */

export const TIMELINE = [
  {
    type: "work",
    title: "Robotics Integration Engineer",
    org: "Johnson & Johnson MedTech",
    start: 2027,
    startMonth: "Aug",
    description: "Full-time position.",
  },
  {
    type: "work",
    title: "Teaching Assistant",
    org: "Worcester Polytechnic Institute (WPI) - RBE 2020: Embedded Systems for Robotics",
    start: 2025,
    end: "Present",
    startMonth: "Jan",
    endMonth: "Present",
    description: "",
    details: [
      "Guided 50+ students in programming microcontrollers, developing electronic circuits, and debugging hardware/software integration while fostering a collaborative learning environment.",
      "Developed technical documentation and troubleshooting guides for lab equipment used by 300+ students, enhancing accessibility and streamlining lab workflows.",
    ],
  },
  {
    type: "work",
    title: "Robot Technician",
    org: "Starship Technologies",
    start: 2024,
    end: 2026,
    startMonth: "Feb",
    endMonth: "Jun",
    description: "",
    details: [
      "Maintained fleet operational efficiency through rigorous troubleshooting and repairs. Increased fleet uptime by 50%.",
      "Enhanced fleet performance by monitoring systems, conducting rigorous testing, and performing preventive maintenance, maintaining fleet health above 90%.",
    ],
  },
  {
    type: "work",
    title: "System Integration Intern",
    org: "Johnson & Johnson MedTech",
    start: 2026,
    startMonth: "May",
    end: 2026,
    endMonth: "Aug",
    description: "",
    details: [
      "Built a full-stack calibration and characterization system (custom hardware, firmware, software) for a new sensor platform, reducing integration risk ahead of production.",
      "Adapted a physics- and ML-based sensing algorithm to new hardware by developing custom signal filtering and preprocessing pipelines, validated through simulation and testing tools.",
      "Delivered reusable automation and testing infrastructure across two engineering workstreams, accelerating iteration and de-risking integration for future development.",
    ],
  },
  {
    type: "work",
    title: "Software Engineering Intern",
    org: "Brooks Automation",
    start: 2025,
    end: 2026,
    startMonth: "May",
    endMonth: "Mar",
    description: "",
    details: [
      "Architected a PostgreSQL database to centralize experiment data, reducing data retrieval time by ~40% and eliminating 100+ fragmented local log files used previously.",
      "Built data-pipeline tools for uploading, parsing, and auto-generating performance reports, cutting manual analysis time by 60–70% and enabling same-day insights on robot experiments.",
      "Deployed backend services to AWS (EC2 & RDS), improving system uptime, scalability, & accessibility for engineers.",
      "Engineered an integrated hardware–software interface for safety light curtains, ensured seamless robot integration, and improved operator safety by ensuring 100% fail-safe detection during robot operation.",
    ],
  },
  {
    type: "work",
    title: "Process Engineering Intern",
    org: "Titleist Golf",
    start: 2024,
    end: 2024,
    startMonth: "May",
    endMonth: "Aug",
    description: "",
    details: [
      "Developed software to analyze 100+ data sets and suggest improvements to reduce manufacturing defects.",
      "Implemented hardware solutions to reduce molding damage, saving ~$150,000 annually due to a 90% reduction in damages.",
      "Automated pre-testing procedures with a validated mechanical system, increasing consistency and efficiency. Reduced pre-testing procedure times by 70%.",
      "Researched automated vision inspection systems to cut inspection times by 90%.",
    ],
  },
  {
    type: "education",
    title: "B.S. Robotics Engineering",
    org: "Worcester Polytechnic Institute (WPI)",
    start: 2023,
    startMonth: "Aug",
    end: 2027,
    endMonth: "May",
    description: "Focus on robotics and automation.",
  },
  {
    type: "education",
    title: "M.S. Robotics Engineering",
    org: "Worcester Polytechnic Institute (WPI)",
    start: 2027,
    end: 2027,
    endMonth: "May",
    description: "Focus on robotics and automation.",
  },
];
