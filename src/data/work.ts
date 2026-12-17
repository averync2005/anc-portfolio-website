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
          "DNV is a global company focused on energy, risk management, and quality assurance. One of the products it builds is eTRACK+, a workflow management platform that electric and gas utilities use to run their energy programs. A utility might use it to process rebates for energy-efficient equipment or to approve new solar installations. Staff, contractors, and program administrators all move each application through its steps in the same system.",
          "I spent ten weeks on the MLOps team, which runs the machine learning and AI systems behind the platform. Most of my work was on AMC (the Acumen Management Console), an extension of eTRACK+ that brings AI tools into the workflows that customers, developers, and admins already use. All of it was backend work. I wrote services in Node.js with the Koa framework and in Python with FastAPI, worked with data in MongoDB Atlas, and set up cron jobs on AWS (tasks that run automatically on a set schedule) to monitor our services.",
          "Every change went through the same review process. I tested it on my own machine and made sure it passed the automated tests in GitLab, and then my manager reviewed it before a second manager gave the final approval. Early on, I got into the habit of calling a feature ready before I had fully tested it myself. After it happened a couple of times, my manager talked with me about how it was slowing down reviews for the whole team. From then on I ran a checklist before every handoff and reviewed my own changes much more carefully, and my features started moving through review faster. I've kept that habit since.",
          "The project I'm proudest of was a cost visibility system. The platform calls large language models (LLMs) from four different AI providers, and the team needed one place to see what all of it costs. I started by working with my managers to define the scope and figure out how the system should fit into the platform. Then I built it end to end, from a backend that collects usage from each provider and totals it against budgets to alerts at set spending thresholds and an admin dashboard that tracks spending in real time.",
          "I also worked on the platform's help chatbot, which answers questions by first searching a library of help articles (an approach called retrieval-augmented generation, or RAG). After checking all 572 pages of that library, I found 28 the chatbot couldn't see because the step that prepares pages for search was failing without showing any errors. I fixed it and built a scheduled check that watches coverage so the next gap gets caught right away. I also added request tracing and failure alerts to the platform's AI engine. By my estimate, that cut the time it took to notice a problem from hours to minutes."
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
          "LUSI's biggest project is a Mars rover built for the University Rover Challenge (URC), an international competition for student-built Mars rover prototypes. Before teams can compete in person, they have to pass the System Acceptance Review (SAR), the qualifying round that decides who goes on to the finals. When I became President in April 2026, LUSI had never made it past SAR. The club had talented members, but it lacked organization, consistent recruiting, member retention, and training for new members.",
          "Over the summer I met remotely with the club's leads every two weeks. Most of my 30-plus hours went into the work outside those meetings: reorganizing club materials, rethinking how we recruit, and planning how new members would get trained.",
          "I wanted new members to see what LUSI actually does and get their hands on real work early, instead of waiting weeks to find a place on a team. So the fall opened with an interactive scavenger hunt through Wilbur Powerhouse. New members visited stations where each subteam's lead explained their work, then told us which subteams interested them and how much experience they had. The leads used those answers to plan hands-on workshops for each subteam. Nearly 55 people came to that first meeting, more new members than any year before, and around 45 came to the workshops that followed. About 40 members now come to each meeting, and new members started hands-on work much faster than in past years.",
          "This semester we submitted our preliminary design review (PDR) report for URC 2027 and made a lot of progress on the rover. We've also done much more outreach and gotten more members involved in it. Today I guide engineering progress through five subteam leads, manage a roughly $10,000 operating budget, and run recruiting and fundraising. Leads also open each meeting with a progress slideshow for the whole club, something LUSI had never done before."
        ]
      },
      {
        title: "Science Team Lead",
        date: "Apr 2024 – Apr 2026",
        story: [
          "In URC's science mission, the rover searches a site for evidence of current or past life. The science module is the part of the rover built for that mission. It drills at least 10 cm down for a soil sample, measures humidity and temperature, and tests the sample on the spot for signs of life using a custom spectrophotometer (an instrument that measures color changes in a chemical test). As Science Team Lead I led a team of eight students designing and building it.",
          "Everyone on the team was balancing the project with classes, so it couldn't always come first. I made mistakes early on, especially with setting expectations and following up, and learning from them showed me that my job was to give clear direction and set concrete goals. That way each meeting ended with something finished instead of just discussed. I also learned how much regular progress check-ins matter, which is a lesson I've carried into my role as President.",
          "What worked best was leading by example. I kept thorough documentation in Confluence (a shared team wiki), held regular design reviews, and ran whiteboarding sessions so we could work through the design together. When something needed to get done, I did the work myself.",
          "Most of my own hands-on work was mechanical design in SolidWorks, a 3D modeling program for designing parts, and I spent the winter break of my second year finishing the module's design. I also set up the module's Raspberry Pi (a small single-board computer) with an Ethernet connection for testing, which made it much easier for the team to work with. Using the module's software, I tested its cameras, its motors, and the custom spectrophotometer the previous team had built. By the time I handed the module off to the next Science Team Lead, it was half the size of the year before. Science was also one of our strongest SAR sections, scoring 14.5 out of 16 in 2025, and our 2026 science plan scored 13 out of 15."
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
          "BridgeUSA is a national nonprofit with chapters on high school and college campuses that host structured discussions between students across the political spectrum. I founded Lehigh's chapter in spring 2026 because students didn't have a place to talk honestly about political and social issues with people who see them differently. The events are discussions, not debates.",
          "The chapter held two gatherings that first semester, with 35 attendees in total. We had missed the deadline to register with Lehigh's Student Senate, so we couldn't table, book rooms through the usual system, or request university funding. That made getting the word out a lot harder.",
          "This fall we went through the Student Senate's recognition process, which included a preliminary interview, a six-week trial period with goals for meetings, partnerships, and attendance, and a final interview. The chapter is now officially recognized. Over the semester we also ran five gatherings. Our first discussion, on the midterms, drew 8 people because it was held during the day on a Friday. Later we covered voting rights with Lehigh Votes and Flock cameras (AI-powered license plate readers) with the Lehigh AI Club, which drew 12. We also hosted an election watch party and a joint social with Lehigh's Bridge (the card game) and Steel Bridge clubs, which drew 16.",
          "A typical discussion runs about 90 minutes. It opens with a short background presentation, moves into small-group rounds with prompts, and ends with the full room back together and a short survey. I've worked to keep the club nonpartisan in practice by building a politically mixed five-person board and reaching out to groups across the spectrum. My focus now is growing regular attendance and preparing the next leaders to take over when I graduate."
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
          "This full-time summer role grew out of my spring internship with the same startup, so I already knew the codebase and could start contributing right away. I expanded the automated test suite to cover full user workflows. The tests logged in as a customer, an admin, and a salesperson and ran through the entire car-leasing process. I also did manual testing where I tried to break things on purpose, from character limits and malicious inputs to pasting all of Hamlet into a single text field.",
          "My biggest project was the backend for a new AI feature: a chatbot plus a tool that summarizes lease contracts. Another intern built the frontend. I taught myself Node.js and Express (a JavaScript runtime and a web framework) from a YouTube tutorial and figured out the rest as I went. The backend called OpenAI's API, guarded against prompt injection (users trying to trick the AI with hidden instructions), and cached lease summaries so they didn't have to be regenerated. I integrated it into the production codebase with a clear folder and utility structure.",
          "I worked hybrid that summer and spent my office days working directly with the company's leaders and the rest of the team. They trusted me with that flexibility because I consistently delivered my work on time."
        ],
        media: [
          { type: "google-slides", slideId: "1qbKqDJMgkqa3WsV2nxYDEJRpUyHu9XppsLYCts3WoV8" }
        ]
      },
      {
        title: "Software Development Engineer in Test Intern",
        date: "Jan 2025 – May 2025",
        story: [
          "A Software Development Engineer in Test (SDET) writes code that tests a product automatically. This internship came through Lehigh West, a Lehigh program that matches students with startups for remote internships. It was an unpaid, fully remote role at 10 hours a week, which I balanced with a full course load.",
          "Two weeks before I started, I taught myself Cypress (a tool for automated browser testing) from a YouTube tutorial so I could contribute from day one. During the semester I worked directly with the CTO, checked in at the start and end of every shift, and rebuilt an outdated test suite. By the end of spring the CTO offered me a paid full-time position for the summer. I'm proud that the offer came from the work itself and from staying in close communication."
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
          "The Global Social Impact Fellowship is a Lehigh program where student teams work with local partners on long-term projects tackling sustainable development challenges around the world. I applied as a first-year student, and my top choice was PlasTech Ventures. The project works on recycling plastic waste in the Philippines, especially sachets, which are small single-use packets that are common there and very hard to recycle. I cared about climate change, and it felt like a worthwhile cause.",
          "In the spring I got up to speed on the project, did some early business work, and started testing the strength of mixed plastic samples with my group. I also took a weekly night class on business models and startup design that continued through the fall. We pitched our progress twice that semester to panels of industry judges, Lehigh professors, and others from around the university.",
          "Over the summer our team did full-time research through Lehigh's Mountaintop Summer Experience, a 10-week program built around interdisciplinary, impact-focused projects. I kept up the material testing with my group and analyzed the results in Python. My main focus, though, was the business side, meaning whether the project could actually work financially in the Philippines. Past teams had left years of files behind, so I also dug through them and organized everything that had been lost to turnover. That summer I coauthored a literature review on the life and afterlife of sachets in the Philippines and did some of the material testing for a separate paper on the team.",
          "We then spent two weeks doing fieldwork in the Philippines. We met with local contacts in industry and local government to learn how plastic waste is handled there and where our project could actually contribute.",
          "In the fall we pitched twice more, and our literature review was published and presented at IEEE GHTC 2024 (the IEEE Global Humanitarian Technology Conference) at Villanova. Since the program ended, I've kept coming back to judge the pitches.",
          "I'm glad I did the fellowship because it showed me what it takes to build a project from the ground up and where my strengths are. I'm most effective when I'm building and implementing something concrete, and that has shaped what I've chosen to do since."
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
          "Wilbur Powerhouse is home to Lehigh's Design Labs. They include a makerspace, an electronics lab, and the Freed Family Robotics Design Studio, a newer space that serves as a hub for campus robotics clubs and senior capstone projects. I've worked there as a Tech Fellow through work study since my first year.",
          "The staff trainings were where I first got hands-on with a lot of the electronics and fabrication equipment. I worked with microcontrollers like the Raspberry Pi and Arduino, wiring up motors and LCD screens in small projects, and I was trained on the laser cutter and the PCB mill (a machine that cuts custom circuit boards). Since then I've built circuits on solderless and powered breadboards as well as perfboards. I test them with Keysight lab equipment like DC power supplies, oscilloscopes, and multimeters.",
          "I've used the space for my own projects and for club work in both the electronics lab and the robotics studio. These days I'm mostly in the robotics studio, which is also where LUSI keeps its rover and materials."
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
    subtitle: "ECE 257/258 Senior Capstone and IDEAS Final Artifact",
    date: "Aug 2026 – Present",
    category: "Senior Capstone",
    oneliner: "Building a robot that stays safe when it loses its connection to the cloud.",
    roles: [
      {
        date: "Aug 2026 – Present",
        story: [
          "For my senior capstone, a partner and I are building a robot that splits its thinking between the cloud and the device itself. A cloud agent built on Google's Gemini handles the big-picture reasoning and sends tasks to an edge agent, which runs Google's Gemma model locally on an NVIDIA Jetson Orin Nano (a small computer built for running AI on devices). The edge agent then drives a Hiwonder xArm, a tabletop robot arm with six servo motors that we borrowed from Lehigh's First-Year Rossin Engineering (FYRE) program.",
          "One application we have in mind is a robot arm that physically operates industrial control panels, which can be complex and expensive to replace. What we're adding is a plan for when the connection drops. Existing systems can handle a slow connection or a single failed server, but not a full disconnection. Ours should stop the arm safely within a set time, hold on to actions that can wait, and pick back up correctly once the connection returns.",
          "The project is also my IDEAS final artifact, which looks at the same system through the lens of AI safety and ethics. The capstone side focuses on the technical build. The IDEAS side focuses on designing the system to be safe and deciding which features it needs. Those include a heartbeat signal that catches a lost connection, limits on every joint angle, and the steps the edge agent takes on its own when the cloud connection drops. It also looks at where a system like this could be used around people and includes an ethical analysis of how it could be dangerous, fail to work, or cause losses.",
          "I lead the software and the project management, and I've done a lot of hands-on hardware work alongside my partner, who leads the hardware. I built the system one layer at a time, starting with the cloud agent in LangGraph with a web chat interface. Only one configuration file knows which AI model it uses, so we can swap models without touching the rest of the code. Getting Gemma running on the Jetson took some debugging. It started at 2 to 3 tokens per second (a measure of how fast a model writes) because its container was built for a newer version of NVIDIA's CUDA platform than the board runs, and matching the versions brought it to 20 to 24. I also set the Jetson to boot without a desktop to free up memory for the model. Then I connected the two agents over A2A (Agent2Agent, an open standard for AI agents to talk to each other) through an encrypted link over a USB-C cable.",
          "I also built safety checks directly into the arm code. Every move is checked against each servo's limits before anything is sent, and Gemma never outputs raw angles. It can only name one of the poses we taught the arm or a button to press, and our own code rejects anything that isn't on the list. In November the full chain worked live, from a request typed to the cloud agent all the way to the arm pressing a button on a control panel. The code now has about 140 automated tests that run against a simulated arm.",
          "We finished the first semester with a successful final presentation and hardware demo. Next semester we'll test the system against injected faults, build the logic for queuing and reconnecting, add a custom control panel board, and run our final verification trials."
        ]
      }
    ],
    media: [
      { type: "link", label: "Project Code on GitHub", url: "https://github.com/averync2005/resilient-agentic-robot" }
    ]
  },
  {
    id: "smm2-clear-rate",
    group: "project",
    name: "Super Mario Maker 2 Clear Rate Predictor",
    subtitle: "CSE 330 Deep Learning",
    date: "Sep 2026 – Dec 2026",
    category: "Course Project",
    oneliner: "Can a neural network tell how hard a level is before anyone plays it?",
    roles: [
      {
        date: "Sep 2026 – Dec 2026",
        story: [
          "Super Mario Maker 2 is a game where players build their own Mario levels and publish them for others to try. Some levels are simple, and some almost no one can beat. For our deep learning final project, a team of four of us set out to predict how hard a level is from its design alone, before anyone has attempted it. We measured difficulty with clear rate (the share of attempts that end in a win). We trained on 8,121 levels from a public Super Mario Maker 2 dataset, keeping only levels with at least 500 attempts so their clear rates were reliable.",
          "Every level has two areas. The overworld is the main course and always runs horizontally. The subworld is a second area that can run horizontally or vertically, and a level without one still stores it as an empty area. Each area is saved as lists of terrain tiles and objects with their positions and sizes. The level also has settings like the theme, the timer, rising water or lava, and an optional clear condition (an extra rule like defeating five Goombas).",
          "I helped build the shared data pipeline that turns those files into something a network can read. It decompresses and parses each level, then draws every area as a grid of tiles with 12 channels (like 12 transparent maps stacked on top of each other). Each channel marks one category: solid, semisolid, conditional, movement, hazard, enemy, helper, collectible, interactive, airborne, liquid, and in bounds. A tile gets a 1 in every channel that applies, so a Bullet Bill launcher counts as both solid and a hazard. A ? Block holding a mushroom also gets the helper channel. We sorted all 133 object types into these categories and handled special cases like frozen coins and winged enemies. The in-bounds channel separates real tiles from empty padding, and everything else about the level (like the timer, game style, theme, and clear condition) becomes 150 numbers that skip the grids entirely.",
          "Each of us then designed one network. Mine was a padded convolutional neural network (CNN), a type of network that scans an image-like grid for patterns. Levels come in different sizes, so every area is padded to the largest possible size: 27 by 240 tiles for horizontal areas and 168 by 48 for vertical ones. That gives the network three inputs, shown as the three rows in the diagram below: the overworld, a horizontal subworld, and a vertical subworld. Whichever subworld a level doesn't use stays all zeros.",
          "Each input runs through its own branch based on ResNet-18, a well-known image recognition network. I changed the first layer to work tile by tile so small details like a one-tile gap survive. I also flattened each branch's output instead of averaging it, so the network keeps track of where things are in the level. The three branches and the 150 level numbers then join into one list of 1,638 values, and two fully connected layers turn that list into a single number between 0 and 1: the predicted clear rate.",
          "A lot of this built directly on what we learned in class. The residual blocks follow the version we implemented in a homework assignment, and every network shared the same training setup: the Adam optimizer, binary cross-entropy loss, batches of 32, and an 80/10/10 split into training, validation, and test levels. We tuned the learning rate and the number of epochs (full passes through the training data), and we kept the weights from whichever epoch had the lowest validation loss. I compared a learning rate of 0.001 over 25 epochs with 0.0001 over 50, and the faster rate did better. On 799 levels it had never seen, my network reached an R² of 0.478, meaning it explained about 48% of the variation in clear rate. The best network on the team was a CNN that averages each area down to a fixed set of features, which reached 0.562.",
          "My network started overfitting after about 10 epochs, and the biggest limit was data. Levels are complex, with thousands of tiles and over a hundred object types. About 6,500 training levels isn't much for a network with 2.5 million weights. We likely could have trained on many more levels, but our computing resources limited how many we could encode and train on. Other next steps include keeping the 8% of levels our parser couldn't read, scaling the level features to a common range, and adding regularization to slow overfitting.",
          "I also created the document that visualized the level data and organized the project's materials for the team. We closed with a group presentation and a final report."
        ]
      }
    ],
    media: [
      { type: "link", label: "Project Code on GitHub", url: "https://github.com/ShinyHydropi/SMM2-difficulty-predictor" },
      { type: "link", label: "Super Mario Maker 2 Dataset on Hugging Face", url: "https://huggingface.co/datasets/TheGreatRambler/mm2_level" }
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
          "This was the final project for my microcontrollers class, written in C for a TM4C123 microcontroller (a small, low-power computer chip on a development board). The lab instructions could be hard to follow at times, so we often learned how a part behaved by testing it ourselves with oscilloscopes and power supplies.",
          "My group of three met regularly at Wilbur Powerhouse, which had the electronics tools we needed. We chose the joystick and the LED grid on purpose because they were the most interesting parts available, then designed a Simon-style memory game around them. The game shows a pattern on the LED grid, and players repeat it by moving a cursor with the joystick. An infrared sensor registers each guess, and a servo motor points to the difficulty level.",
          "Most of the software was mine. I set up the project and our development environment, then designed the state machine that runs the game (a structure where the game moves through fixed stages, like showing the pattern or waiting for a guess). I also built the timing on the chip's SysTick timer so the game could keep reading input while it waited instead of freezing during each delay. Throughout, I documented the code so all three of us could follow how everything fit together.",
          "I also learned how to keep a group moving, mostly by being proactive about where and when we met. We finished with a full live hardware demo, a group report, and an individual reflection. The most valuable part was getting comfortable figuring things out through hands-on testing."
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
          "The Buzz was a semester-long project in my software engineering class, where a team of four built a mock messaging platform for employees. Each phase we rotated through four roles (frontend, backend, admin, and project manager). Some roles were much harder in certain phases and weren't always popular, so I made a point of taking them.",
          "Backend was the hardest role in the Google sign-in phase, so I volunteered since I had the most relevant experience. I designed the API contract (the agreed list of requests the frontend can make) and the database layout, then built the tables in Supabase, a hosted database service. I also wrote the Google sign-in check by hand in Java instead of using a library. It verifies that each login token really came from Google before creating or finding the user's account. I also built a command-line admin tool in Java for managing posts and comments.",
          "I kept communication consistent and stayed organized throughout the semester. At the end, two of my teammates vouched for me when asked who deserved an A, and I got one."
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
          "This was a two-day hackathon with a health and wellness theme. After brainstorming with my team, we landed on a web app that helps students make better choices in the dining halls. I took ownership of the backend and spent most of the night setting up Amazon Web Services (AWS) tools I had never used before. That included a cloud server, a hosted PostgreSQL database, and the web server and security certificate that put the app online. The sponsors had provided free AWS credits and encouraged teams to use them, so I figured it out in real time under a deadline.",
          "While my teammates built the frontend, I connected an open-source large language model (LLaMA 3.1, run through Groq) to suggest meals based on each user's data. By morning we had a working app online.",
          "Those two days were a fast, hands-on crash course in setting up cloud infrastructure."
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