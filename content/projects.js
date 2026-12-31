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
   cover        photo shown on the card instead of the icon (optional),
                e.g. "/images/projects/robot.jpg"
   description  paragraph shown when the card is opened
   highlights   bullet points (optional)
   links        buttons (optional). Put report PDFs in images/reports/
   images       paths to photos (optional), e.g. "/images/projects/robot.jpg"

   sections     longer write-up (optional), shown instead of a description,
                highlights and images. Each has a heading plus any of:
     text       a short paragraph
     bullets    ["point", "point"]
     stats      [{ value: "70%", label: "what it means" }]
     charts     [{ title, unit, bars: [{ label, value }], note }]
                (a unit of "$" goes before the number)
     images     [{ src: "/images/projects/robot.jpg", caption: "what it shows" }]
   ============================================================ */

export const PROJECTS = [
  {
    title: "Autonomous Rebar-Tying Robot",
    subtitle: "A tracked robot that lines itself up on a rebar grid and places a tying tool over each crossing.",
    year: "2026",
    tags: ["ROS 2", "Jetson", "Computer vision", "SAM3", "Teensy", "Mechanical design"],
    accent: "coral",
    icon: "robot",
    cover: "/images/projects/rebar-cover.jpg",
    sections: [
      {
        heading: "Intro",
        text: "Before concrete is poured, the steel rebar inside it has to be tied together where the bars cross. Most of that is still done by hand, bent over, for thousands of ties. We built a robot that sits on the rebar mat, lines itself up with the grid, and moves a tying tool from one crossing to the next. New England Infrastructure, a civil engineering contractor, sponsored the project, and a patent is pending.",
        images: [{ src: "/images/projects/rebar-robot.jpg", caption: "The finished robot on the outdoor test mat, with the tying tool on the front." }],
      },
      {
        heading: "The team",
        text: "This was my Major Qualifying Project, WPI's senior capstone, with Adam Buier and Brian Grande. All three of us shared the design, building, testing, and report. Warwick Barker of New England Infrastructure contributed to the close-range camera and gamepad code.",
      },
      {
        heading: "How it works",
        bullets: [
          "Line up: a depth camera measures how far the robot is turned and shifted from the nearest bar, and the tracks correct it",
          "Find the crossing: a second depth camera looks straight down under the tool",
          "Place the tool: a two-axis gantry moves it sideways and down over the crossing, so the base only has to be roughly in place",
          "Move on: the robot drives along the bar and repeats",
        ],
        images: [
          { src: "/images/projects/rebar-sequence.png", caption: "The planned sequence and the camera used at each step. In our tests, obstacle stopping ran separately." },
        ],
      },
      {
        heading: "Methods",
        bullets: [
          "Body: a custom aluminum chassis on two tracks, about 54 kg, carrying a commercial MAX TwinTier tying tool",
          "Software: ROS 2 on an NVIDIA Jetson Orin NX, with a Teensy microcontroller running the gantry",
          "Looking ahead: a third camera uses the SAM3 segmentation model, prompted with text, to map where the rebar continues and where it stops",
          "Power: a small backup battery keeps the robot on while the main battery is swapped",
        ],
        images: [
          { src: "/images/projects/rebar-align-before.png", caption: "Before lining up, the robot is turned 25.4 degrees from the grid." },
          { src: "/images/projects/rebar-align-after.png", caption: "After lining up, it is 1.6 degrees off." },
          { src: "/images/projects/rebar-camera.png", caption: "Rebar found by SAM3, outlined in yellow." },
          { src: "/images/projects/rebar-map.png", caption: "The map from above. Red is rebar, green is a gap or the edge of the grid." },
        ],
      },
      {
        heading: "Results",
        stats: [
          { value: "20 of 20", label: "crossings where the tool was placed correctly, over five runs of four in a row" },
          { value: "32 of 32", label: "trials lined up with the grid, starting up to 40 degrees off" },
          { value: "19 of 20", label: "gantry-only runs placed the tool correctly" },
          { value: "10 of 10", label: "stops at an obstacle or the edge of the grid, tested separately" },
        ],
        text: "The tool was not fired during these runs. They measure placement, with a one-second pause where each tie would happen. In a separate test, the robot pulled the tool's trigger 20 out of 20 times.",
        charts: [
          {
            title: "Crossings per minute, compared with our target",
            bars: [
              { label: "Target", value: 2 },
              { label: "Fastest run", value: 1.85 },
              { label: "Average", value: 1.54 },
              { label: "Slowest run", value: 1.31 },
            ],
            note: "Five runs of four crossings each. We tuned them for reliable placement, not speed.",
          },
        ],
      },
      {
        heading: "Limitations",
        bullets: [
          "It has not yet tied wire during a run, and it is slower than a person with a handheld tying tool.",
          "We tested one bar size (#5) and one grid spacing (6 inches), on one outdoor mat.",
          "The 3D-printed treads stretched and the drive rails bent. We designed a stronger drivetrain for the sponsor's next version, but did not test it.",
          "An operator holds two gamepad buttons the whole time as a safety measure.",
        ],
      },
      {
        heading: "Future work",
        bullets: [
          "Fire the tool during runs, then test longer lines",
          "Shorten each step to pass two ties per minute",
          "Stop for obstacles and grid edges during tying runs",
          "Raise the body so it can drive over stacked rebar mats",
        ],
      },
    ],
  },
  {
    title: "Forceps-Based Fine Manipulation",
    subtitle: "Planning for two simulated da Vinci surgical arms to thread three needle eyes.",
    year: "2026",
    tags: ["Python", "ROS 2", "AMBF", "dVRK", "Motion planning", "PDDL"],
    accent: "teal",
    icon: "needle-thread",
    cover: "/images/projects/forcep-threading.png",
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
      { label: "Read the report", url: "/images/reports/forceps-fine-manipulation.pdf" },
      { label: "View on GitHub", url: "https://github.com/DhruvMadan05/Fine-Forcep-Manipulation" },
    ],
  },
  {
    title: "Surgical Instrument Segmentation",
    subtitle: "A neural network that finds robotic surgical instruments in endoscope video.",
    year: "2026",
    tags: ["Python", "PyTorch", "U-Net", "Computer vision", "Medical imaging"],
    accent: "purple",
    icon: "scan",
    cover: "/images/projects/segmentation-cover.png",
    sections: [
      {
        heading: "Intro",
        text: "A surgical robot estimates where its tools are from its joints, and cable stretch and friction make that estimate drift. The camera could help correct it, but first software has to know which pixels are instruments. I trained a neural network to mark them in da Vinci video of pig surgeries from the EndoVis 2017 challenge, then compared it with a classical method and the 10 teams that entered. This was my individual project for RBE 544 at WPI.",
        images: [{ src: "/images/projects/segmentation-cover.png", caption: "Instruments the network found, in teal, in a video it never saw in training. The background is blurred and darkened." }],
      },
      {
        heading: "Methods",
        bullets: [
          "Data: 1,800 training frames from eight videos, and 1,200 test frames that include two videos kept out of training",
          "Baseline: Otsu thresholding, which separates gray metal from colorful tissue without any learning",
          "Model: a U-Net with a ResNet34 encoder pretrained on ImageNet, trained for 25 epochs with a Dice loss because instruments fill only a small part of most frames",
          "Scoring: intersection over union (IoU), the overlap between the predicted and true instrument areas, where 1 is a perfect match",
        ],
      },
      {
        heading: "Results",
        stats: [
          { value: "0.905", label: "average IoU on all 1,200 test frames" },
          { value: "0.910", label: "average IoU on the two unseen videos" },
          { value: "89.5%", label: "of test frames scored 0.85 or higher" },
          { value: "44 ms", label: "per frame on an Apple M2 GPU, about 23 frames per second" },
        ],
        images: [
          { src: "/images/projects/segmentation-input.png", caption: "Camera frame from an unseen video." },
          { src: "/images/projects/segmentation-truth.png", caption: "Hand-labeled instruments." },
          { src: "/images/projects/segmentation-otsu.png", caption: "Otsu baseline, IoU 0.26." },
          { src: "/images/projects/segmentation-unet.png", caption: "My U-Net, IoU 0.93." },
        ],
        charts: [
          {
            title: "Average IoU on the two unseen videos",
            bars: [
              { label: "My U-Net", value: 0.910 },
              { label: "Best challenge team", value: 0.893 },
              { label: "Average of 10 teams", value: 0.731 },
              { label: "Otsu baseline", value: 0.313 },
            ],
            note: "Only these two videos make a fair comparison. On the other eight, my model trained on earlier frames of the same videos, which the challenge teams could not do.",
          },
        ],
      },
      {
        heading: "What I learned",
        bullets: [
          "Check the labels first. My early masks counted an ultrasound probe as an instrument. Matching the official labels and retraining raised the average IoU from 0.875 to 0.903, and smoother upscaling of the output brought it to 0.905.",
          "Measure the noise. Retraining with a different random seed moved the score by up to 0.008, as much as any change to the loss or data augmentation that I tested.",
        ],
      },
      {
        heading: "Limitations",
        text: "About half of the wrong pixels are within 5 pixels of an instrument's edge. The larger mistakes come from a few short stretches of video. The worst is a bright white instrument shaft close to the camera, a look that was rare in the training frames. At about 23 frames per second, the full pipeline is also slower than the 30 frames per second of the video.",
        images: [
          { src: "/images/projects/segmentation-miss-input.png", caption: "The hardest test frame, IoU 0.30." },
          { src: "/images/projects/segmentation-miss-errors.png", caption: "Blue marks the parts of the instruments the model missed." },
        ],
      },
      {
        heading: "Future work",
        bullets: [
          "Train on more close-up, overexposed instruments",
          "Add training examples of dark edges and screen transitions that get mistaken for instruments",
          "Use higher-resolution input for sharper edges",
          "Speed up image loading and resizing, since the network alone already runs at about 51 frames per second",
        ],
      },
    ],
    links: [
      { label: "September 2026 report", url: "/images/reports/surgical-instrument-segmentation.pdf" },
      { label: "View on GitHub", url: "https://github.com/DhruvMadan05/Surgical-Intrument-Segmentation" },
      { label: "EndoVis 2017 challenge paper", url: "https://arxiv.org/abs/1902.06426" },
    ],
  },
  {
    title: "Undercooked",
    subtitle: "The co-op cooking game Overcooked, rebuilt with real stations, RFID ingredients, and a live scoreboard.",
    year: "2026",
    tags: ["ESP32", "C++", "RFID", "ESP-NOW", "Python", "FastAPI"],
    accent: "amber",
    icon: "chef-hat",
    cover: "/images/projects/undercooked-sink.jpg",
    sections: [
      {
        heading: "Intro",
        text: "Overcooked is a great team game, but it stays on a screen. We turned it into a physical kitchen for clubs, classes, and team events. Players chop, fry, and wash at real stations, pass food to each other, and race to finish orders before time runs out.",
        images: [{ src: "/images/projects/undercooked-sink.jpg", caption: "A plate being washed at the sink station. The lights turn green when it is clean." }],
      },
      {
        heading: "My role",
        text: "This was a three-person project with Ryan Ranjitkar and Luhai Tang for SASEhack 2026. I worked on the game server and scoreboard, the wireless link, the code all stations share, and the cutting board and plate stations.",
      },
      {
        heading: "How it plays",
        bullets: [
          "Each ingredient is a cutout with an RFID tag. Placing it on a station starts a task.",
          "Cutting board: press a switch to chop",
          "Frying pan: copy the joystick moves on the screen before the food burns",
          "Deep fryer: raise and lower your hand to follow a moving target",
          "Sink: scrub a joystick in circles to clean a dirty plate",
          "Plate the food, then tap the plate at the delivery station to score",
        ],
        images: [
          { src: "/images/projects/undercooked-pan.jpg", caption: "The frying pan station with a patty on its reader. The small screen shows the next move." },
          { src: "/images/projects/undercooked-plate.jpg", caption: "A potato on a plate. Each plate has its own reader, lights, and batteries." },
        ],
      },
      {
        heading: "Methods",
        bullets: [
          "Stations: each has an ESP32, an RFID reader, and a light strip, plus a control such as a joystick if it needs one",
          "Wireless link: stations talk over ESP-NOW to one ESP32 plugged into the laptop, and important messages are resent until they are confirmed",
          "Game server: a Python program on the laptop keeps all the rules, orders, and progress, so food can move between stations without losing its place",
          "Scoreboard: a web page that updates 10 times a second",
          "Simulator: virtual stations let us run the whole game without any hardware",
        ],
        images: [{ src: "/images/projects/undercooked-scoreboard.png", caption: "The scoreboard partway through a simulated round." }],
      },
      {
        heading: "Results",
        stats: [
          { value: "6", label: "kinds of station: cutting board, pan, deep fryer, sink, plate, and delivery" },
          { value: "~$130", label: "estimated parts cost for a full kitchen of 8 stations" },
          { value: "123", label: "automated tests passing on the game server" },
        ],
        text: "We built it over a hackathon weekend and demoed it on real hardware.",
        charts: [
          {
            title: "Estimated parts cost for 8 stations",
            unit: "$",
            bars: [
              { label: "ESP32 boards", value: 54 },
              { label: "Wiring and cases", value: 36 },
              { label: "RFID readers", value: 18 },
              { label: "Switches and joysticks", value: 9 },
              { label: "Light strips", value: 8 },
              { label: "RFID tags", value: 4.5 },
            ],
            note: "Rough unit prices, including the ESP32 and reader that connect to the laptop.",
          },
        ],
      },
      {
        heading: "Limitations",
        bullets: [
          "Each station reads one tag at a time.",
          "The stations are still breadboards, cardboard, and tape.",
          "The joystick and hand controls need more tuning with real players.",
        ],
      },
      {
        heading: "Future work",
        bullets: [
          "Add new kitchens and harder recipes",
          "3D print sturdy cases for the stations",
          "Add more kinds of station and support bigger teams",
        ],
      },
    ],
    links: [
      { label: "Watch the demo", url: "https://www.youtube.com/watch?v=f_-0I1AABN8" },
      { label: "View on GitHub", url: "https://github.com/DhruvMadan05/Undercooked_IRL" },
      { label: "Devpost", url: "https://devpost.com/software/undercooked-team-building-game" },
    ],
  },
  {
    title: "Autonomous Maze-Mapping Robot",
    subtitle: "A TurtleBot3 that explores an unknown maze, maps it with LiDAR, and drives itself back to the start.",
    year: "2025",
    tags: ["Python", "ROS", "SLAM", "OpenCV", "Path planning", "TurtleBot3"],
    accent: "blue",
    icon: "map-search",
    cover: "/images/projects/turtlebot-return.png",
    sections: [
      {
        heading: "Intro",
        text: "Robot vacuums and self-driving cars both have to map a place while working out where they are in it, a problem called SLAM (simultaneous localization and mapping). We programmed a TurtleBot3, a small wheeled robot with a LiDAR scanner, to do this in a maze it had never seen. The final challenge was the \"kidnapped robot\" problem: pick the robot up, put it down somewhere else, and have it work out where it is.",
        images: [{ src: "/images/projects/turtlebot-exploring.png", caption: "Partway through exploring. Green is what the LiDAR sees, red is the safety margin around walls, and yellow marks the edges of the unknown." }],
      },
      {
        heading: "My role",
        text: "This was a four-person project with Ryan Ranjitkar, Kerry Xiao and Luhai Tang for RBE 3002 (Unified Robotics IV) at WPI. I worked on the frontier finder and the path planner, including making them run faster and tuning how the robot picks its next goal and its route.",
      },
      {
        heading: "Methods",
        bullets: [
          "Mapping: the GMapping package turns LiDAR scans and wheel motion into a 2D map",
          "Exploring: our frontier finder looks for open space that borders the unknown, ignores spots the robot can't reach, and sends it to the closest one",
          "Path planning: our own A* planner keeps a margin around walls and favors routes with more clearance and fewer turns",
          "Driving: a pure pursuit controller steers toward a point a short way ahead on the path, and slows down or turns in place for sharp corners",
          "Finding itself again: the AMCL package spreads thousands of guesses across the saved map, then narrows them down by comparing each one with the LiDAR scan",
        ],
        images: [
          { src: "/images/projects/turtlebot-localize-start.png", caption: "Finding itself: each small arrow is a guess at where the robot could be." },
          { src: "/images/projects/turtlebot-localize-done.png", caption: "The guesses close in on one spot, and the scan in green lines up with the walls." },
        ],
      },
      {
        heading: "Results",
        stats: [
          { value: "101 s", label: "to explore the whole maze and return to the start" },
          { value: "All", label: "reachable frontiers visited, with minimal human help" },
          { value: "1 radius", label: "of the robot, at most, from its starting spot after returning" },
        ],
        text: "Mapping and returning to the start worked on the real robot. The kidnapped robot challenge did not: in the final demo the robot could not reliably find itself after being moved, and needed significant human help.",
        images: [
          { src: "/images/projects/turtlebot-return.png", caption: "Exploration done. The thin black line is the planned path back to the start." },
          { src: "/images/projects/turtlebot-map.png", caption: "One of the finished maps. Black is wall and white is open floor." },
        ],
      },
      {
        heading: "Limitations",
        bullets: [
          "Finding itself again worked in the run pictured above, but not in the final demo.",
          "The robot did not correct its map when it came back to a place it had already seen, so small position errors could build up.",
          "Always going to the closest frontier is simple, but it is not always the fastest way to cover a maze.",
        ],
      },
      {
        heading: "Future work",
        bullets: [
          "Correct the map when the robot revisits a place (loop closure)",
          "Recover its position more reliably after being moved",
          "Plan exploration across the whole map instead of one frontier at a time",
          "Smooth the paths and adjust how far ahead the robot looks, so it can drive faster",
        ],
      },
    ],
    links: [
      { label: "Read the report", url: "/images/reports/turtlebot-maze-mapping.pdf" },
      { label: "View on GitHub", url: "https://github.com/DhruvMadan05/TurtleBot_SLAM" },
    ],
  },
  {
    title: "4-DOF Robot Arm with Object Detection",
    subtitle: "Finds colored balls with a camera, picks them up and sorts them by color.",
    year: "2025",
    tags: ["MATLAB", "Kinematics", "Computer vision", "Trajectory planning"],
    accent: "coral",
    icon: "robot",
    cover: "/images/projects/arm-pickup.jpg",
    sections: [
      {
        heading: "Intro",
        text: "Pick-and-place is one of the most common jobs for a robot arm, and it needs vision and motion to agree on where things are. We programmed an OpenManipulator-X, a small arm with four joints and a gripper, to spot colored balls on a checkerboard, pick each one up and drop it in the spot for its color.",
        images: [{ src: "/images/projects/arm-setup.jpg", caption: "The arm drops off a green ball, with a red and a yellow one still to sort." }],
      },
      {
        heading: "Team",
        text: "This was a five-person project with Evan Kaba, Brian Grande, Luhai Tang and Warren Yun for RBE 3001 (Unified Robotics III) at WPI. We built the software over seven weeks, one lab at a time.",
      },
      {
        heading: "Methods: finding the balls",
        bullets: [
          "Calibration: photos of the checkerboard correct for lens distortion and link camera pixels to positions in front of the robot",
          "Detection: everything outside the board is masked out, then a color filter for each of the four colors finds the center of every ball",
          "Height correction: a ball sits above the board, so its center seems farther from the camera than it really is. We used the ball's size to shift the estimate back.",
        ],
        images: [{ src: "/images/projects/arm-ball-detection.png", caption: "The camera's view after masking, ready for the color filters." }],
      },
      {
        heading: "Methods: moving the arm",
        bullets: [
          "Inverse kinematics: equations we derived by hand turn a target position and gripper angle into four joint angles",
          "Trajectories: quintic curves start and end each move with zero speed and acceleration, so the arm does not jerk",
          "Live tracking: a second controller uses the arm's Jacobian to step toward a moving ball, re-reading the camera as it goes",
        ],
        images: [{ src: "/images/projects/arm-trajectories.png", caption: "A quintic path eases in and out more gently than a cubic one." }],
      },
      {
        heading: "Results",
        stats: [
          { value: "4 colors", label: "sorted, each to its own drop-off spot" },
          { value: "0.37 px", label: "average camera calibration error, under our 1 px limit" },
        ],
        text: "In the demo video, the arm clears balls from the board one after another. It also follows a ball moved around by hand.",
        images: [
          { src: "/images/projects/arm-tracking-1.jpg", caption: "Live tracking: the arm reaches out toward the ball." },
          { src: "/images/projects/arm-tracking-2.jpg", caption: "Two seconds later, it has turned to follow it." },
        ],
      },
      {
        heading: "Limitations",
        bullets: [
          "Changes in lighting threw off the color filters, which then had to be retuned by hand. Missed detections led to missed pickups.",
          "The Jacobian controller could not hold the gripper pointing straight down, so we used the hand-derived equations for picking.",
          "We did not measure how often pickups succeeded.",
        ],
      },
      {
        heading: "Future work",
        bullets: [
          "Make the camera calibration and color detection hold up under different lighting",
          "Smooth out the motion between pickups to sort faster",
          "Try trajectory optimization that accounts for the arm's dynamics",
        ],
      },
    ],
    links: [
      { label: "Watch the demo", url: "https://youtu.be/OrKT54cp0UI" },
      { label: "Read the report", url: "/images/reports/robot-arm-object-detection.pdf" },
      { label: "View on GitHub", url: "https://github.com/DhruvMadan05/4-dof_arm" },
    ],
  },
];
