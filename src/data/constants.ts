/**
 * Shared site content
 * - Skills shown in the Skills section, grouped into rows (most to least confident within each row)
 * - Broad skills list their specific tools in `details` (always 2 or more, otherwise the chip is just the tool)
 * - Theme toggle jokes
 */




// ---------------------------------
// Types
// ---------------------------------

export type Skill = {
  label: string;
  details?: string;  // Specific tools, shown smaller after the label
  color: string;  // Brand hex (lettered fallback icon)
  icon: string;  // Logo URL, empty string shows the first letter instead
};

export type SkillCategory = {
  label: string;
  skills: Skill[];
};




// ---------------------------------
// Skills
// ---------------------------------

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";  // Free logo set

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    label: "Languages",
    skills: [
      { label: "JavaScript", color: "#f0db4f", icon: `${DEVICON}/javascript/javascript-original.svg` },
      { label: "Python", color: "#3776ab", icon: `${DEVICON}/python/python-original.svg` },
      { label: "C", color: "#a8b9cc", icon: `${DEVICON}/c/c-original.svg` },
      { label: "C++", color: "#00599c", icon: `${DEVICON}/cplusplus/cplusplus-original.svg` },
      { label: "Java", color: "#007396", icon: `${DEVICON}/java/java-original.svg` },
      { label: "Verilog", color: "#7f52ff", icon: "" }
    ]
  },
  {
    label: "Backend & Cloud",
    skills: [
      { label: "Node.js", details: "Koa, Express", color: "#6cc24a", icon: `${DEVICON}/nodejs/nodejs-original.svg` },
      { label: "FastAPI", color: "#009688", icon: `${DEVICON}/fastapi/fastapi-original.svg` },
      { label: "Databases", details: "MongoDB Atlas, PostgreSQL, Supabase", color: "#47a248", icon: `${DEVICON}/mongodb/mongodb-original.svg` },
      { label: "AWS", color: "#ff9900", icon: "" }
    ]
  },
  {
    label: "AI & Machine Learning",
    skills: [
      { label: "LLM APIs", details: "OpenAI, Gemini, Groq", color: "#8b5cf6", icon: "" },
      { label: "AI agents", details: "LangGraph, RAG, MCP", color: "#a78bfa", icon: "" },
      { label: "Edge AI", details: "NVIDIA Jetson, local LLMs", color: "#76b900", icon: "" },
      { label: "PyTorch", color: "#ee4c2c", icon: `${DEVICON}/pytorch/pytorch-original.svg` },
      { label: "Scikit-learn", color: "#f7931e", icon: `${DEVICON}/scikitlearn/scikitlearn-original.svg` }
    ]
  },
  {
    label: "Hardware & Embedded",
    skills: [
      { label: "Microcontrollers", details: "Raspberry Pi, Arduino, TI Tiva C", color: "#c51a4a", icon: `${DEVICON}/raspberrypi/raspberrypi-original.svg` },
      { label: "CAD", details: "SolidWorks (CSWA certified), Fusion 360", color: "#e2001a", icon: "" },
      { label: "FPGAs", color: "#7c3aed", icon: "" },
      { label: "Test equipment", details: "oscilloscopes, DC power supplies, multimeters", color: "#22c55e", icon: "" },
      { label: "Circuit prototyping", details: "breadboards, perfboards, soldering", color: "#94a3b8", icon: "" },
      { label: "3D printing", color: "#f97316", icon: "" }
    ]
  },
  {
    label: "Dev Tools & Testing",
    skills: [
      { label: "Version control", details: "Git, GitHub, GitLab, Bitbucket", color: "#f1502f", icon: `${DEVICON}/git/git-original.svg` },
      { label: "GitLab CI/CD", color: "#fc6d26", icon: `${DEVICON}/gitlab/gitlab-original.svg` },
      { label: "Docker", color: "#2496ed", icon: `${DEVICON}/docker/docker-original.svg` },
      { label: "Command line", details: "Linux, Bash", color: "#fcc624", icon: `${DEVICON}/linux/linux-original.svg` },
      { label: "Testing", details: "Cypress, Postman, Bruno", color: "#69d3a7", icon: `${DEVICON}/cypressio/cypressio-original.svg` },
      { label: "Project tools", details: "Jira, Confluence", color: "#0052cc", icon: `${DEVICON}/jira/jira-original.svg` }
    ]
  }
];




// ---------------------------------
// Theme disclaimers
// ---------------------------------

// Shown when the theme toggle is clicked (cycled in order)
export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?"
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thank you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication."
  ]
};