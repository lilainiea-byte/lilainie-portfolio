export type ToolGroup = "ai" | "research" | "design" | "workspace" | "social";

export type Tool = {
  name: string;
  group: ToolGroup;
  logo?: string; // path under /public/images/toolkit/
  blurb?: string; // optional one-liner shown next to the logo
  url?: string; // optional link, e.g. tool's website
};

export type Certification = {
  name: string;
  issuer: string;
  year?: string;
  url?: string; // optional verification link
};

// Groups render in this order as collapsible sections. `open` sets the default state.
export const toolGroups: { id: ToolGroup; label: string; open?: boolean }[] = [
  { id: "ai", label: "Applied AI & Experimentation", open: true },
  { id: "research", label: "Research and data" },
  { id: "design", label: "Design and media" },
  { id: "workspace", label: "Workspace" },
  { id: "social", label: "Social" },
];

// Add tools as you go: logo is optional, items without one render with an initial.
export const tools: Tool[] = [
  {
    name: "Claude",
    group: "ai",
    logo: "/images/toolkit/claude.svg",
    blurb:
      "My go-to for agentic development. I use Claude Code directly in my terminal to build websites, navigate codebases, execute commands and troubleshoot. Beyond development, I’ve built AI agents and experimented with agentic workflows. This very portfolio was built through my collaboration with Claude.",
  },
  {
    name: "ChatGPT",
    group: "ai",
    logo: "/images/toolkit/chatgpt.svg",
    blurb:
      "An extension of my creative brain. I use ChatGPT across deep research, data analysis, coding, rapid prototyping, image generation and product experimentation. It’s where I explore ambitious ideas, challenge my thinking and turn concepts into something tangible. I also use it as a dedicated workspace for ongoing projects and knowledge building.",
  },
  {
    name: "Gemini",
    group: "ai",
    logo: "/images/toolkit/gemini.svg",
    blurb:
      "Another perspective in my AI ecosystem. I use Gemini for multimodal exploration, research and creative problem-solving. It’s also part of how I cross-check ideas, explore alternative approaches and experiment with AI capabilities across the Google ecosystem.",
  },
  {
    name: "Perplexity",
    group: "ai",
    logo: "/images/toolkit/perplexity.svg",
    blurb:
      "My starting point for source-driven discovery. I use Perplexity to explore unfamiliar topics, investigate emerging technologies and find credible sources. It’s particularly useful for understanding what’s happening in a space before diving into deeper research or building something new.",
  },
  {
    name: "GitHub Copilot",
    group: "ai",
    logo: "/images/toolkit/github-copilot.svg",
    blurb:
      "My in-editor coding companion. I use Copilot for real-time code suggestions, quick refactoring and troubleshooting, making the smaller, everyday moments of development more efficient.",
  },
  {
    name: "Microsoft Copilot",
    group: "ai",
    logo: "/images/toolkit/microsoft-copilot.svg",
    blurb:
      "My core driver for operational efficiency and project governance. I use it to synthesize multi-stakeholder data and instantly transform unstructured notes into clean, auditable documentation architectures.",
  },

  {
    name: "Agentic AI & Context Engineering",
    group: "ai",
    logo: "/images/toolkit/agentic.svg",
    blurb:
      "I explore how AI can move beyond individual conversations into more structured, goal-driven systems. From building custom agents to designing instructions, providing context and experimenting with multi-step workflows, I’m interested in making AI work more intentionally.",
  },
  { name: "SurveyMonkey", group: "research", logo: "/images/toolkit/surveymonkey.svg" },
  { name: "RedCap", group: "research", logo: "/images/toolkit/redcap.png" },
  { name: "NVivo", group: "research", logo: "/images/toolkit/nvivo.png" },
  { name: "Tableau", group: "research", logo: "/images/toolkit/tableau.svg" },
  { name: "Excel", group: "research", logo: "/images/toolkit/excel.svg" },
  { name: "Power BI", group: "research", logo: "/images/toolkit/power-bi.svg" },
  { name: "Power Automate", group: "research", logo: "/images/toolkit/power-automate.svg" },

  { name: "Canva", group: "design", logo: "/images/toolkit/canva.svg" },
  { name: "Adobe Suite", group: "design", logo: "/images/toolkit/adobe.svg" },
  { name: "Affinity Pro", group: "design", logo: "/images/toolkit/affinity.svg" },
  { name: "DaVinci Resolve", group: "design", logo: "/images/toolkit/davinci-resolve.svg" },

  { name: "Microsoft Suite", group: "workspace", logo: "/images/toolkit/microsoft-office.svg" },
  { name: "Google Suite", group: "workspace", logo: "/images/toolkit/google.svg" },
  { name: "Notion", group: "workspace", logo: "/images/toolkit/notion.svg" },
  { name: "Asana", group: "workspace", logo: "/images/toolkit/asana.svg" },
  { name: "Slack", group: "workspace", logo: "/images/toolkit/slack.svg" },
  { name: "Calendly", group: "workspace", logo: "/images/toolkit/calendly.svg" },
  { name: "WordPress", group: "workspace", logo: "/images/toolkit/wordpress.svg" },

  { name: "Instagram", group: "social", logo: "/images/toolkit/instagram.svg" },
  { name: "X", group: "social", logo: "/images/toolkit/x.svg" },
  { name: "Snapchat", group: "social", logo: "/images/toolkit/snapchat.svg" },
  { name: "TikTok", group: "social", logo: "/images/toolkit/tiktok.svg" },
  { name: "Hootsuite", group: "social", logo: "/images/toolkit/hootsuite.svg" },
];

export const certifications: Certification[] = [];
