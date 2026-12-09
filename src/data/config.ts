/**
 * Site-wide settings
 * - Page title and descriptions (search results and link previews)
 * - Hero text, resume link, contact email, social links
 */




// ---------------------------------
// Config
// ---------------------------------

const config = {
  // Text
  author: "Avery Nudell-Cook",
  title: "Avery Nudell-Cook | Computer Engineer in Embodied AI, Robotics & IoT",
  tagline: "Engineer · Builder · Leader",  // Hero subtitle and share-preview image
  focus: "Working toward embodied AI, deployment and automation engineering, and IoT",  // Line under the hero tagline
  description: {
    // Search result snippet (kept near 160 characters)
    long: "Avery Nudell-Cook is a Computer Engineering and IDEAS honors student at Lehigh University working toward embodied AI, deployment and automation engineering, and IoT.",
    // Link preview text (LinkedIn, Slack, iMessage)
    short: "CompE & IDEAS Honors @ Lehigh '27 | Prev Software Engineer Intern @ DNV | President of LUSI, a campus robotics club | Embodied AI, automation, IoT"
  },
  keywords: [
    "Avery Nudell-Cook",
    "portfolio",
    "computer engineering",
    "Lehigh University",
    "embodied AI",
    "robotics",
    "deployment engineering",
    "automation engineering",
    "forward deployed engineer",
    "IoT",
    "embedded systems",
    "MLOps",
    "LLM",
    "DNV",
    "LUSI",
    "University Rover Challenge"
  ],

  // Links
  site: "https://anc-portfolio-website.vercel.app",  // Change here if a custom domain is added
  resumeUrl: "https://drive.google.com/file/d/1GnqQg_6pOVjH0Ba5eAazJ7OJZ_v0-FsD/view?usp=sharing",
  email: "avery.nudellcook@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/averynudellcook/",
    github: "https://github.com/averync2005",
    twitter: "",  // Empty = hidden in the footer
    instagram: ""
  }
};




// ---------------------------------
// Export
// ---------------------------------

export { config };