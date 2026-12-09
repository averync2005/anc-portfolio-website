/**
 * Work section content
 * - One card per organization or project, newest first within each group
 * - Several roles at the same organization share one card (newest role first)
 * - Photos and videos come from public/assets/work/<id>/ automatically (add or remove files, no code changes)
 * - A photo's filename doubles as its alt text, so name photos descriptively
 */




// ---------------------------------
// Types
// ---------------------------------

export type WorkMedia =
  | { type: "photo"; src: string; alt?: string; caption?: string }
  | { type: "youtube"; videoId: string; caption?: string; timestamp?: number }
  | { type: "google-slides"; slideId: string; caption?: string }
  | { type: "link"; label: string; url: string };

export type WorkGroup = "experience" | "project";

// Card tag (one fixed set, so every card is labeled the same way)
export type WorkCategory =
  | "Internship"
  | "Student Organization"
  | "Research Fellowship"
  | "Work Study"
  | "Senior Capstone"
  | "Course Project"
  | "Hackathon";

export type WorkRole = {
  title?: string;  // Left out for projects (the card name already says it)
  date: string;
  story: string[];  // One string per paragraph
  media?: WorkMedia[];  // Shown at the end of this role's section
};

export type WorkItem = {
  id: string;  // Also the photo folder name (public/assets/work/<id>)
  group: WorkGroup;
  name: string;  // Organization or project name
  subtitle: string;
  date: string;  // Full span across every role
  category: WorkCategory;
  oneliner: string;  // One quote per card, even with several roles
  roles: WorkRole[];  // Newest first
  media?: WorkMedia[];  // Card-level links, shown after every role
};




// ---------------------------------
// Experience
// ---------------------------------

const experience: WorkItem[] = [
  {
    id: "dnv",
    group: "experience",
    name: "DNV",
    subtitle: "MLOps team · Houston, TX",
    date: "Jun 2026 – Aug 2026",
    category: "Internship",
    oneliner: "A summer building the backend behind AI features in a real product.",
    roles: [
      {
        title: "Software Engineer Intern, MLOps & LLM Systems",
        date: "Jun 2026 – Aug 2026",
        story: [
          "DNV is a global company focused on energy, risk management, and quality assurance. One of the products it builds is eTRACK+, a workflow management platform for electric and gas utilities. Utilities use it to run their energy programs. For example, a utility might use it to process rebates for energy-efficient equipment or to approve new solar installations. Staff, contractors, and program administrators all move each application through its steps in the same system.",
          "I spent ten weeks on the MLOps team, which runs the machine learning and AI systems behind the platform. Most of my work was on AMC, an extension of eTRACK+ that brings AI tools into the workflows people already use there. That includes customers as well as developers and admins. All of my work was backend. I wrote services in Node.js (with the Koa framework) and in Python (with FastAPI). I worked with data in MongoDB Atlas. I also set up cron jobs on AWS to monitor our services. A cron job is a task that runs automatically on a set schedule.",
          "The project I'm proudest of was a cost visibility system. The platform calls large language models (LLMs) from four different AI providers. The goal was to give the team one place to see what all of it costs. I built it end to end. The backend collects usage from each provider and totals it against budgets. Alerts go out when spending crosses set thresholds. Then an admin dashboard tracks spending in real time.",
          "I also worked on the platform's help chatbot. It answers questions by first searching a library of help articles, an approach called retrieval-augmented generation (RAG). I checked all 572 pages of that library and found 28 the chatbot couldn't see. The step that prepares pages for search was failing without showing any errors. So I fixed it and built a scheduled check that watches coverage. That way the next gap gets caught right away. Separately, I added request tracing and failure alerts to the platform's AI engine. By my estimate, that brought the time it took to notice a problem down from hours to minutes.",
          "Every change went through the same review process. First I tested it on my own machine, and it had to pass the automated tests in GitLab. Then my manager reviewed it, and a second manager gave the final approval. Early on, I got into a habit of calling a feature ready before I had fully tested it myself. After it happened a couple of times, my manager talked with me about how it was slowing down reviews for the whole team. So I started running a checklist before every handoff. I also began reviewing my own changes much more carefully. After that my features moved through review faster, and I've kept the habit since."
        ]
      }
    ]
  },
  {
    id: "lusi",
    group: "experience",
    name: "Lehigh University Space Initiative (LUSI)",
    subtitle: "Campus engineering, space, and robotics club",
    date: "Apr 2024 – Present",
    category: "Student Organization",
    oneliner: "LUSI had never qualified for the rover competition finals, so I spent the summer working on why.",
    roles: [
      {
        title: "President & Head of URC",
        date: "Apr 2026 – Present",
        story: [
          "LUSI's biggest project is a Mars rover built for the University Rover Challenge (URC). URC is an international competition for student-built Mars rover prototypes. Before teams can compete in person, they have to pass the System Acceptance Review (SAR). It's the qualifying round that decides who goes on to the finals. When I became President in April 2026, LUSI had never made it past SAR. The club had plenty of talented people. I believed the bigger gaps were organization and recruiting.",
          "So over the summer I spent more than 30 hours meeting with the club's leads. I also reorganized club materials and replanned how we recruit. Nearly 55 people came to the first meeting of the fall, which was more new members than any year before. We opened with an interactive scavenger hunt. Then around 45 people came to the team workshops that followed. That filled out the subteams and brought in some new leads.",
          "Today I guide engineering progress on the rover through five subteam leads, the students who run each part of the build. I also manage a roughly $10,000 operating budget and run recruiting and fundraising. A lot of it builds on what worked for me as Science Team Lead. Clear documentation and regular design reviews still go a long way. So does setting a concrete goal for every meeting."
        ]
      },
      {
        title: "Science Team Lead",
        date: "Apr 2024 – Apr 2026",
        story: [
          "The science module is the part of the rover that digs into a test site and collects a soil sample. Then it analyzes the sample on the spot. It measures humidity and temperature. It also uses spectroscopy (reading how the soil reflects light) to learn what the sample is made of. As Science Team Lead I led a team of eight students designing and building it.",
          "Leading volunteers meant I had no formal authority. Everyone was busy with classes, so the project couldn't always come first. I learned that my job was to give clear direction and set concrete goals. That way each meeting ended with something finished instead of just discussed.",
          "I made mistakes early on, especially with setting expectations and following up. I learned from them. What worked best was leading by example. I kept thorough documentation in Confluence, a shared team wiki. I held regular design reviews and ran whiteboarding sessions so we could work through the design together. And when something needed to get done, I did the work myself.",
          "Most of my own hands-on work was mechanical design in SolidWorks, a 3D modeling program for designing parts. In my second year I spent winter break finishing the module's design. I also set up the module's Raspberry Pi (a small single-board computer) with an Ethernet connection for testing. That made it much easier for the team to work with. Using the module's software, I tested its cameras and motors. I also tested the custom spectrometer the previous team had built. The finished module was half the size of the year before. I handed it off to the next Science Team Lead when I became President."
        ],
        media: [
          { type: "youtube", videoId: "Eyu1dI5hLIE", timestamp: 222, caption: "LUSI's 2026 SAR video (the science module section starts here)" }
        ]
      }
    ]
  },
  {
    id: "bridgeusa",
    group: "experience",
    name: "BridgeUSA at Lehigh",
    subtitle: "Campus chapter of a national nonpartisan student organization",
    date: "Jan 2026 – Present",
    category: "Student Organization",
    oneliner: "A politically neutral, moderated space to talk honestly and respectfully with people who disagree with you.",
    roles: [
      {
        title: "Founder & President",
        date: "Jan 2026 – Present",
        story: [
          "BridgeUSA is a youth-led nonprofit with chapters on high school and college campuses. Each chapter creates a space for students to talk openly about political issues. I started founding a Lehigh chapter at the beginning of spring 2026. Students didn't have a place to talk honestly about political and social issues with people who see them differently. The events are discussions, not debates.",
          "A typical discussion runs about 90 minutes. It starts with a short background presentation and then moves into small-group rounds with prompts. At the end the full room comes back together. This fall the chapter covered the midterms and voting rights. It also covered Flock cameras (automated license plate readers) and AI surveillance. On election night we hosted a watch party that paired muted live coverage with structured discussion. Every discussion ends with a short survey. The chapter has also worked with groups like the Society for Engineering Ethics, Lehigh Votes, and the Lehigh AI Club.",
          "A lot of the work has been the unglamorous kind. The chapter missed the spring registration deadline. As a trial club it couldn't table or reserve rooms through the usual system. It couldn't request university funding either, which made marketing hard. The first discussion drew 8 people because it was early on a Friday and the flyers went up late. I've also worked to keep the club nonpartisan in practice. That meant building a politically mixed board and reaching out to groups across the spectrum. The best-attended discussion so far drew 12. Since then the chapter has earned official recognition from Lehigh's Student Senate."
        ]
      }
    ]
  },
  {
    id: "auto-ninjas",
    group: "experience",
    name: "Auto Ninjas",
    subtitle: "Car-leasing startup · New York, NY",
    date: "Jan 2025 – Aug 2025",
    category: "Internship",
    oneliner: "I came in already knowing the codebase and left having built an AI backend from scratch.",
    roles: [
      {
        title: "Software Development Engineer Intern",
        date: "May 2025 – Aug 2025",
        story: [
          "This full-time summer role came out of my spring internship with the same startup. I had already spent a semester in the codebase, so I could start contributing right away. I expanded the automated test suite to cover full user workflows. The tests logged in as a customer, an admin, and a salesperson and ran through the entire car-leasing process. I also did manual testing where I tried to break things on purpose. That ranged from character limits and malicious inputs to pasting all of Hamlet into a single text field.",
          "My biggest project was the backend for a new AI feature. It was a chatbot plus a tool that summarizes lease contracts, and another intern built the frontend. I taught myself Node.js and Express (a JavaScript runtime and a web framework) through a YouTube tutorial. Then I figured out the rest as I went. The backend called OpenAI's API and included safeguards against prompt injection, where users try to trick the AI with hidden instructions. It also cached lease summaries so they didn't have to be regenerated. I integrated it into the production codebase with a clear folder and utility structure.",
          "I worked hybrid that summer. When I was in the office, I worked directly with the company's leaders and the rest of the team. The flexibility worked because I kept delivering."
        ],
        media: [
          { type: "google-slides", slideId: "1qbKqDJMgkqa3WsV2nxYDEJRpUyHu9XppsLYCts3WoV8" }
        ]
      },
      {
        title: "Software Development Engineer in Test Intern",
        date: "Jan 2025 – May 2025",
        story: [
          "A Software Development Engineer in Test (SDET) writes code that tests a product automatically. This internship came through Lehigh West, a Lehigh program that matches students with startups for remote internships. It was 10 hours a week and fully remote. It was also unpaid, and I did it alongside a full course load. Two weeks before I started, I found a YouTube tutorial on Cypress, a tool for automated browser testing. I taught myself the framework over winter break so I could contribute from day one.",
          "I worked directly with the CTO and checked in at the start and end of every shift. Over the semester I rebuilt an outdated test suite. By the end of spring the CTO offered me a paid full-time position for the summer. I'm proud that the offer came from the work itself and from staying in close communication."
        ],
        media: [
          { type: "google-slides", slideId: "1sw7uIZcv4lRHXKLAADc9GEtHPrrb2kpG" }
        ]
      }
    ]
  },
  {
    id: "global-social-impact",
    group: "experience",
    name: "Lehigh University Office of Creative Inquiry",
    subtitle: "PlasTech Ventures",
    date: "Jan 2024 – Dec 2024",
    category: "Research Fellowship",
    oneliner: "A year of research gave me clarity about where I can do the most good.",
    roles: [
      {
        title: "Global Social Impact Fellow",
        date: "Jan 2024 – Dec 2024",
        story: [
          "The Global Social Impact Fellowship is a Lehigh program where student teams take on long-term projects with local partners around the world. Each project tackles a sustainable development challenge. I applied as a first-year student, and my top choice was PlasTech Ventures. PlasTech works on recycling plastic waste in the Philippines, especially sachets. Those are small single-use packets that are common there and very hard to recycle. I cared about climate change, and it felt like a worthwhile cause.",
          "Over the year I took a weekly night class on business models and startup design. I tested the strength of mixed plastic samples and analyzed the results in Python. I also spent a summer doing full-time research at Lehigh. Past teams had left years of files behind, so I dug through them and organized everything that had been lost to turnover. My own focus was the business side, meaning whether the project could actually work financially in the Philippines. During the year we pitched to industry judges, and I later came back as a judge myself. We also spent two weeks doing fieldwork in the Philippines.",
          "I coauthored a literature review on the life and afterlife of sachets in the Philippines. It was published and presented at IEEE GHTC 2024 (the IEEE Global Humanitarian Technology Conference) at Villanova. I also did some of the material testing for a separate paper on the team. I'm glad I did the fellowship because it showed me where my strengths are. I'm most effective when I'm building and implementing something concrete. That has shaped what I've chosen to do since."
        ]
      }
    ],
    media: [
      { type: "link", label: "IEEE GHTC 2024: Published Paper", url: "https://ieeexplore.ieee.org/document/10771525" },
      { type: "link", label: "Tensile Tests Data Analysis on GitHub", url: "https://github.com/PlasTech-Ventures/Tensile-Tests-Data-Analysis" },
      { type: "link", label: "PlasTech Ventures: Journey So Far", url: "https://wordpress.lehigh.edu/plastech/journey-so-far/" }
    ]
  },
  {
    id: "wilbur-powerhouse",
    group: "experience",
    name: "Wilbur Powerhouse Design Labs",
    subtitle: "Lehigh University",
    date: "Oct 2023 – Present",
    category: "Work Study",
    oneliner: "My home base on campus for building things.",
    roles: [
      {
        title: "Design Labs Tech Fellow",
        date: "Oct 2023 – Present",
        story: [
          "Wilbur Powerhouse is home to Lehigh's Design Labs. The building has a makerspace and an electronics lab with tools like 3D printers, laser cutters, and a PCB mill (a machine that cuts custom circuit boards). It also has the Freed Family Robotics Design Studio, a newer lab that serves as a hub for robotics clubs. I've worked there as a Tech Fellow through work study since my first year.",
          "I've used the space for my own projects and for club work. Through staff trainings I worked hands-on with microcontrollers like the Raspberry Pi and Arduino. We wired up motors and LCD screens in small projects. I've built circuits on powered breadboards, solderless breadboards, and perfboards. Then I tested them with Keysight equipment like DC power supplies, oscilloscopes, and multimeters. I've also been trained on the laser cutter and the PCB mill.",
          "I've worked in both the electronics lab and the robotics studio. These days I'm mostly in the robotics studio, which is also where LUSI keeps its rover and materials."
        ]
      }
    ]
  }
];




// ---------------------------------
// Projects
// ---------------------------------

const projects: WorkItem[] = [
  {
    id: "capstone",
    group: "project",
    name: "Resilient Cloud-to-Edge Agentic Robotic System",
    subtitle: "ECE 257/258 Senior Capstone",
    date: "Aug 2026 – Present",
    category: "Senior Capstone",
    oneliner: "Building a robot that stays safe when it loses its connection to the cloud.",
    roles: [
      {
        date: "Aug 2026 – Present",
        story: [
          "For my senior capstone, a partner and I are building an open-source system where two AI agents share control of a robot arm. A larger agent in the cloud handles the big-picture reasoning. A smaller agent runs on the robot itself, on an NVIDIA Jetson Orin Nano (a small computer built for running AI on devices). That local agent controls a Hiwonder tabletop robot arm.",
          "The main idea we're testing is graceful degradation. If the robot loses its connection to the cloud, it should stop safely within a set amount of time. It also holds on to what it was asked to do and picks back up once the connection returns. The two agents talk through A2A (Agent2Agent), an open standard for AI agents to communicate. The local agent reaches the hardware through MCP (Model Context Protocol), a standard way to give AI models tools to use. Underneath that is ROS 2 (Robot Operating System 2), a widely used robotics software framework.",
          "Two design choices matter most to me. First, the safety checks live in the code that runs each action instead of in the AI's reasoning. Second, the AI can only pick from a fixed set of named arm positions. That way regular code stays in charge of precise movement. For the first build, the arm works a benchtop control panel of switches and buttons.",
          "I lead the software and the project management, and I've done a lot of the hardware work too. At the end of the first semester our final presentation went well, including with a new ECE professor who works on edge AI. Our hardware demo for our capstone professor went smoothly too. I'll add more here as the second semester gets going."
        ]
      }
    ]
  },
  {
    id: "simon-game",
    group: "project",
    name: "Simon-Style Memory Game",
    subtitle: "ECE 132 Microcontroller Laboratory",
    date: "Apr 2026",
    category: "Course Project",
    oneliner: "Thin instructions, interesting hardware, and a working demo at the end.",
    roles: [
      {
        date: "Apr 2026",
        story: [
          "This was the final project for my microcontrollers class. We wrote it in C for a TM4C123 microcontroller, a small low-power computer chip on a development board. The course was challenging in a specific way. The instructions often didn't explain how a part actually behaved. So understanding a part meant testing it with oscilloscopes and power supplies instead of relying on documentation.",
          "My group of three met regularly at Wilbur Powerhouse, which had the electronics tools we needed. We picked our parts on purpose because the joystick and the LED grid were the most interesting options available. Then we designed a Simon-style memory game around them. The game shows a pattern on the LED grid, and the joystick moves a cursor to repeat it. An infrared sensor registers each guess, and a servo motor points to the difficulty level.",
          "Most of the software was mine. I set up the project and our development environment. I also designed the state machine that runs the game. That's a structure where the game moves through fixed stages, like showing the pattern or waiting for a guess. Then I built the timing on the chip's SysTick timer so the game could keep reading input while it waited. Without that, the game would freeze during each delay. I documented the code thoroughly so all three of us could follow how everything fit together.",
          "I also learned how to keep a group moving, mostly by being proactive about where and when we met. We finished with a full live hardware demo, a group report, and an individual reflection. The most valuable part was learning how to figure things out when the instructions don't give you what you need."
        ]
      }
    ]
  },
  {
    id: "the-buzz",
    group: "project",
    name: "The Buzz",
    subtitle: "CSE 216 Software Engineering",
    date: "Aug 2025 – Dec 2025",
    category: "Course Project",
    oneliner: "I made a point of volunteering for the hardest role in each phase.",
    roles: [
      {
        date: "Aug 2025 – Dec 2025",
        story: [
          "The Buzz was a semester-long project in my software engineering class. A team of four of us built a mock messaging platform for employees. Each phase we rotated through four roles. They were frontend, backend, admin, and project manager. Some roles were much harder in certain phases, so they weren't always popular. I made a point of taking them.",
          "When the Google sign-in phase came around, backend was the hardest role. I volunteered because I had the most relevant experience. On the backend I designed the API contract, the agreed list of requests the frontend can make. I also designed the database layout and built the tables in Supabase, a hosted database service. Then I wrote the Google sign-in check by hand in Java instead of using a library. It verifies that each login token really came from Google before creating or finding the user's account. I also built a command-line admin tool in Java for managing posts and comments.",
          "I kept communication consistent across the team and stayed organized throughout. At the end of the semester, two of my teammates vouched for me when asked who deserved an A. I got one."
        ]
      }
    ],
    media: [
      { type: "link", label: "The Buzz API Contract", url: "https://docs.google.com/spreadsheets/d/1MPgqW0V23wUhav8eVYHLCTgdTvvQs1MmeJqfyd5lToc/edit?usp=sharing" }
    ]
  },
  {
    id: "nourishlu",
    group: "project",
    name: "NourishLU",
    subtitle: "Lehigh Valley Hackathon 2025",
    date: "Oct 2025",
    category: "Hackathon",
    oneliner: "I stayed up all night building something I'd never built before, and it worked.",
    roles: [
      {
        date: "Oct 2025",
        story: [
          "This was a two-day hackathon with a health and wellness theme. After brainstorming with my team, we landed on a web app that helps students make better choices in the dining halls. I took ownership of the backend. I spent most of the night setting up Amazon Web Services (AWS) tools I had never used before. That included a cloud server and a hosted PostgreSQL database. It also included the web server and security certificate that put the app online. The sponsors provided free AWS credits and encouraged teams to use them. So I figured it out in real time under a deadline.",
          "I also connected an open-source large language model to suggest meals based on each user's data. We used LLaMA 3.1, run through Groq. Meanwhile my teammates built the frontend. By morning we had a working app online.",
          "I learned more about setting up infrastructure in those two days than in any semester-long class."
        ]
      }
    ],
    media: [
      { type: "link", label: "NourishLU on Devpost", url: "https://devpost.com/software/nourishlu" }
    ]
  }
];




// ---------------------------------
// Export
// ---------------------------------

const work: WorkItem[] = [...experience, ...projects];

export default work;