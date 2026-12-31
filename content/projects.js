/* ============================================================
   PROJECTS — cards appear in the order listed here, and the
   first 3 are also featured on the Home page.

   To add one, copy a block from `{` to `},` and fill it in.

   title        project name
   subtitle     one-line summary shown on the card
   year         when you built it
   tags         technologies / skills
   accent       "teal" | "purple" | "coral" | "blue" | "amber"
   icon         any icon name from https://tabler.io/icons
   description  paragraph shown when the card is opened
   highlights   bullet points (optional)
   links        buttons (optional)
   images       paths to photos (optional), e.g. "/images/projects/robot.jpg"

   sections     longer write-up (optional), shown instead of a description,
                highlights and images. Each has a heading plus any of:
     text       a short paragraph
     bullets    ["point", "point"]
     stats      [{ value: "70%", label: "what it means" }]
     charts     [{ title, unit, bars: [{ label, value }], note }]
     images     [{ src: "/images/projects/robot.jpg", caption: "what it shows" }]
   ============================================================ */

export const PROJECTS = [
  {
    title: "Forceps-Based Fine Manipulation",
    subtitle: "Planning for two simulated da Vinci surgical arms to thread three needle eyes.",
    year: "2026",
    tags: ["Python", "ROS 2", "AMBF", "dVRK", "Motion planning", "PDDL"],
    accent: "teal",
    icon: "needle-thread",
    sections: [
      {
        heading: "Intro",
        text: "Threading a needle takes tight tolerances and the right approach angle, two things that also make robotic surgery hard. We used the needle-threading task from the IROS 2026 Forceps-Based Fine Manipulation Challenge to run two simulated surgical robot arms with no human control. One arm brings the thread to a needle eye and the other takes it on the far side.",
        images: [{ src: "/images/projects/forcep-threading.png", caption: "Both grippers line up on either side of the green needle eye." }],
      },
      {
        heading: "My role",
        text: "This was a three-person project with Angelo Reade and Connor Zynda for RBE 580 (Biomedical Robotics) at WPI. I worked on arm placement, inverse kinematics, collision checking, connecting the planners to the simulator, and the evaluation.",
      },
      {
        heading: "Methods",
        bullets: [
          "Simulation: two da Vinci Research Kit (dVRK) arms and a bracket with three needles in AMBF",
          "Arm placement: a search for base positions that let both arms reach as many needle eyes as possible",
          "Task planning: a PDDL planner compares 16 needle orders and directions and picks the one with the least arm travel",
          "Motion planning: inverse kinematics and RRT-Connect find collision-free paths",
        ],
        images: [
          { src: "/images/projects/forcep-arm-placement.png", caption: "The arm placement chosen by the search." },
          { src: "/images/projects/forcep-handoff.png", caption: "A handoff through one needle eye." },
        ],
      },
      {
        heading: "Results",
        stats: [
          { value: "14 of 24", label: "trials threaded all three needles" },
          { value: "55 of 72", label: "needle eyes threaded" },
          { value: "0.16 mm", label: "average distance from the eye center with exact eye positions" },
          { value: "70%", label: "of 1,684 needle-eye cases reachable in the arm placement study" },
        ],
        text: "With exact needle positions, 5 of 8 trials succeeded. The other 16 trials added position or tilt errors to test how much the system could handle.",
        charts: [
          {
            title: "Average distance from the eye center, by error added to the eye position",
            unit: "mm",
            bars: [
              { label: "No error", value: 0.16 },
              { label: "0.5 mm", value: 0.40 },
              { label: "1 mm", value: 0.88 },
              { label: "1.5 mm", value: 1.23 },
              { label: "2 mm", value: 1.72 },
              { label: "2.5 mm", value: 1.64 },
            ],
            note: "Completed handoffs only, from 2 to 8 trials per row. All stayed inside the opening.",
          },
          {
            title: "Average planning time per move",
            unit: "s",
            bars: [
              { label: "Planner used in the trials", value: 4.47 },
              { label: "Lighter path cleanup", value: 0.94 },
              { label: "Straight line first", value: 0.45 },
            ],
            note: "Offline benchmark on 80 planning problems. The faster setups are not in the full system yet.",
          },
        ],
      },
      {
        heading: "Limitations",
        bullets: [
          "No thread was simulated. An eye counted as threaded when the line between the two gripper tips passed cleanly through it.",
          "The planner does not check the gripper jaws against the needle rings, and that contact jammed an arm in some trials.",
          "With its stricter approach angles, the motion planner could reach an estimated 35% of the 1,684 cases, half of what the placement study found.",
          "Tilting the needle eyes by 5 to 10 degrees often left no valid arm pose.",
        ],
      },
      {
        heading: "Future work",
        bullets: [
          "Check for contact around the needle eyes and rings more accurately",
          "Use smoother paths and speed profiles for the arms",
          "Move the faster planner into the full system",
          "Simulate a realistic thread, then test on physical dVRK hardware",
        ],
      },
    ],
    links: [
      { label: "View on GitHub", url: "https://github.com/DhruvMadan05/Fine-Forcep-Manipulation" },
      { label: "Watch a full run (8x speed)", url: "https://github.com/DhruvMadan05/Fine-Forcep-Manipulation/blob/e36ba95eb5017a601a8b0d06dab881b8a3dbd507/results/videos/full_threading_run_8x.mp4" },
    ],
  },
];
