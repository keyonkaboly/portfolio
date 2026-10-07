export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  resume: string;
}

export interface Profile {
  name: string;
  initials: string;
  title: string;
  school: string;
  degree: string;
  location: string;
  availability: string;
  bioHighlights: string[];
  bio: string;
  social: SocialLinks;
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  metrics: ProjectMetric[];
  overview: string;
  tags: string[];
  links: { live?: string; github?: string; video?: string; codeUnavailable?: boolean };
  accent: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const profile: Profile = {
  name: "Keyon Kaboly",
  initials: "KK",
  title: "Computer engineering student & product builder",
  school: "University of British Columbia",
  degree: "BASc. Computer Engineering, expected 2028",
  location: "Vancouver, BC, Canada / open to relocate",
  availability: "Available for Summer 2027 roles",
  bioHighlights: ["Embedded systems", "Full-stack software", "Computer vision"],
  bio: "I am fascinated by the crossroads of hardware and software, and specifically how the world progresses through groundbreaking high-tech solutions.",
  social: {
    github: "https://www.github.com/keyonkaboly",
    linkedin: "https://www.linkedin.com/in/keyonkaboly/",
    email: "mailto:keyonkaboly@gmail.com",
    resume: "/keyon-kaboly-resume.pdf",
  },
};

export const experience: Experience[] = [
  {
    company: "Semtech",
    role: "Embedded SW Engineer, Co-op",
    location: "Richmond, BC, Canada",
    startDate: "Spring 2025",
    endDate: "Winter 2025",
    bullets: [
      "Built and shipped cellular software improvements for 5G enterprise gateways, delivering radio-layer and OS-level updates that supported customer-critical deployments while working within Agile and Waterfall delivery workflows.",
      "Used Linux, C++, JavaScript, Yocto, and team-based engineering practices to turn requirements into robust, production-ready features for embedded networking systems.",
    ],
    tags: ["C++", "Embedded Linux", "Yocto", "BitBake", "GitHub"],
  },
  {
    company: "Abomis Innovations",
    role: "Software Engineer, Intern",
    location: "Vancouver, BC, Canada",
    startDate: "Summer 2024",
    endDate: "Summer 2024",
    bullets: [
      "Developed a vision-based baggage scanning system that improved throughput and detection accuracy using C++, OpenCV, and point-cloud processing.",
      "Contributed to camera integration and validation for a real-world industrial workflow, helping move the prototype toward deployable performance.",
    ],
    tags: ["C++", "OpenCV", "Open3D", "CMake", "Point clouds"],
  },
];

export const projects: Project[] = [
    {
      id: "01",
      title: "Windowshop",
      category: "Full-stack web app",
      year: "2026",
      summary: "A Canadian shopping site to browse and search 40+ curated clothing and shoe stores at once, built because Google Shopping kept getting prices and products wrong.",
      metrics: [
        { label: "Stores searched at once", value: "42" },
        { label: "Search queries tested", value: "100M+" },
      ],
      overview: "I came up with Windowshop to find shoes at the best price without opening a dozen websites. It only searches a hand-picked list of stores that ship to Canada, so the fake products and wrong prices that plague broader sites don't show up. You can browse each store's newest arrivals, search by keyword, link or photo, and compare the same item across stores. A query reader built on a word bank was checked against over 100 million generated searches. I designed it and directed the build with Claude Code.",
      tags: ["Next.js", "TypeScript", "Claude Code", "Vercel", "AI"],
      links: { live: "https://windowshop.vercel.app" },
      accent: "lime",
    },
    {
    id: "02",
    title: "Mock Food Delivery App",
    category: "Full-stack software",
    year: "2026",
    summary: "A full-stack food delivery prototype for browsing restaurants, choosing meals, and completing an order through a focused web experience.",
    metrics: [
      { label: "Focus", value: "Ordering" },
      { label: "Type", value: "Full-stack" },
    ],
    overview: "This project explores the core flow of a food delivery product: discovering restaurants, selecting items, managing an order, and presenting the experience clearly from end to end.",
    tags: ["Web application", "Ordering", "Product design", "Full-stack"],
    links: { github: "https://github.com/keyonkaboly/munchmate" },
    accent: "coral",
  },
  {
    id: "03",
    title: "FPGA Research @ UBC",
    category: "FPGA / digital signal processing",
    year: "2025",
    summary: "Was an undergraduate researcher at the University of British Columbia, focusing on Delta-Sigma Modulation, ADCs, and FPGA/Verilog integration. The work involved designing and optimizing 1st/2nd order modulation models in Python and Verilog for FPGA implementation.",
    metrics: [
      { label: "Focus", value: "DSP" },
      { label: "Platform", value: "FPGA" },
    ],
    overview: "This research work focuses on implementing and evaluating digital signal-processing concepts on FPGA hardware, connecting algorithmic ideas with low-level digital design.",
    tags: ["FPGA", "Verilog", "DSP", "Digital logic"],
    links: { codeUnavailable: true },
    accent: "blue",
  },
  {
    id: "04",
    title: "Spotify Statistics Website",
    category: "Web application",
    year: "2025",
    summary: "A web application that turns Spotify listening history into clear statistics, helping listeners explore their habits and favorite artists. Unforunately since recently not working as Spotify changed API rules and stopped allowing websites like mine to portray this data.",
    metrics: [
      { label: "Focus", value: "Listening" },
      { label: "Type", value: "Web app" },
    ],
    overview: "This web application presents Spotify listening data as an approachable set of statistics, making it easier to spot patterns across artists, songs, and listening habits.",
    tags: ["Spotify API", "JavaScript", "Data visualization", "Web app"],
    links: { codeUnavailable: true },
    accent: "lime",
  },
  {
    id: "05",
    title: "Wildfire Detection System",
    category: "Embedded hardware",
    year: "2024",
    summary: "A multi-sensor device for earlier wildfire monitoring and detection. Led a group of six classmates in this design project and finished in the top 25% of the class.",
    metrics: [
      { label: "Early wildfire detection", value: "+28%" },
      { label: "Platform", value: "Arduino" },
    ],
    overview: "This embedded sensing project combines environmental inputs and Arduino-based control to support earlier wildfire monitoring and detection.",
    tags: ["Arduino", "C/C++", "Sensors", "Embedded systems"],
    links: { video: "https://www.youtube.com/watch?v=UbENMBEv9Ig" },
    accent: "coral",
  },
];

export const skillGroups: SkillGroup[] = [
  { category: "Languages", skills: ["C++", "Java", "JavaScript", "Python", "Verilog"] },
  { category: "Software & libraries", skills: ["ReactJS", "FastAPI", "OpenCV", "Open3D", "MATLAB", "CMake"] },
  { category: "Embedded & systems", skills: ["Embedded Linux", "Yocto", "BitBake", "Linux", "FPGA", "Computer architecture"] },
  { category: "Hardware & tools", skills: ["Digital logic", "Git", "Jira", "Confluence"] },
];

export const metrics = [
  { value: "3+", label: "years making" },
  { value: "5+", label: "proof of concepts shipped" },
  { value: "12", label: "systems tested" },
];
