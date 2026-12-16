export const PROFILE = {
  name: "Yosef Tanu",
  shortBrand: "YT",
  role: "Front-End Web Developer",
  rotatingRoles: [
    "Front-End Web Developer",
    "React & Redux Builder",
    "Responsive UI Craftsman",
    "Interactive Web Designer",
  ],
  tagline:
    "I turn ideas into fast, responsive, and engaging React websites that look sharp on every screen and feel effortless to use.",
  availability: "Available for freelance & full-time roles",
  location: "Ethiopia • Open to Remote",
  email: "yoseftanu994@gmail.com",
  phone: "+251 985175239",
  phoneHref: "tel:+251985175239",
  socials: [
    {
      label: "Telegram",
      handle: "@y1o2s3e4",
      href: "https://t.me/y1o2s3e4",
    },
    {
      label: "GitHub",
      handle: "GitHub",
      // Replace with your GitHub profile URL (e.g. https://github.com/yoseftanu)
      href: "https://github.com",
    },
    {
      label: "LinkedIn",
      handle: "LinkedIn",
      href: "https://www.linkedin.com",
    },
    {
      label: "Instagram",
      handle: "Instagram",
      href: "https://www.instagram.com",
    },
  ],
};

export const VALUE_PILLARS = [
  {
    id: "responsive",
    metric: "100%",
    label: "Mobile-First UI",
    description:
      "Fluid layouts built with modern CSS Grid and Flexbox that adapt seamlessly across phones, tablets, and desktops.",
  },
  {
    id: "react",
    metric: "React",
    label: "Component Architecture",
    description:
      "Clean, modular React components paired with predictable Redux state management and smooth client-side routing.",
  },
  {
    id: "ux",
    metric: "UX",
    label: "Interactive Motion",
    description:
      "Thoughtful Framer Motion micro-interactions and accessible controls that keep visitors engaged.",
  },
];

export const SKILLS = [
  {
    category: "Core Front-End",
    items: [
      { name: "HTML5", level: "Semantic & Accessible", tag: "Core" },
      { name: "CSS3", level: "Grid, Flexbox & Animations", tag: "Core" },
      { name: "JavaScript (ES6+)", level: "DOM, Async & Logic", tag: "Core" },
      { name: "React", level: "Hooks & Component Systems", tag: "Primary" },
    ],
  },
  {
    category: "State, Routing & Motion",
    items: [
      { name: "Redux", level: "Predictable App State", tag: "State" },
      { name: "React Router", level: "Multi-View Navigation", tag: "Routing" },
      { name: "Framer Motion", level: "Fluid UI Transitions", tag: "Motion" },
      { name: "Responsive Design", level: "Cross-Device Polish", tag: "UI/UX" },
    ],
  },
];

export const SERVICES = [
  {
    id: "interfaces",
    title: "Responsive Landing Pages",
    summary:
      "High-converting personal sites, product showcases, and business landing pages engineered to load fast and look crisp on any device.",
    deliverables: ["Mobile-first layout", "Modern typography & hierarchy", "SEO-ready structure"],
  },
  {
    id: "webapps",
    title: "Interactive React Web Apps",
    summary:
      "Scalable single-page applications built with reusable React components, clean JavaScript logic, and Redux state management.",
    deliverables: ["Modular React architecture", "Redux state slices", "Clean maintainable code"],
  },
  {
    id: "polish",
    title: "UI Redesign & Motion Polish",
    summary:
      "Transforming outdated static pages into engaging experiences with smooth Framer Motion animations, dark/light themes, and clear CTAs.",
    deliverables: ["Visual hierarchy upgrade", "Framer Motion transitions", "Interactive feedback"],
  },
];

export const PROJECTS = [
  {
    id: "redux-calculator",
    title: "Advanced Redux Calculator",
    category: "React",
    badge: "State Management",
    summary:
      "An advanced calculator application powered by React and Redux, featuring structured state slices, chained operations, and an intuitive keypad layout.",
    problem:
      "Managing multi-step arithmetic expressions, operator precedence, and display formatting without tangled component state.",
    solution:
      "Architected centralized calculator state using Redux slices with modular Display, Keypad, and Button components for predictable updates.",
    stack: ["React", "Redux", "JavaScript", "CSS3"],
    highlights: [
      "Centralized Redux store and slice actions for every calculation state",
      "Clean component separation between display, keypad, and individual keys",
      "Responsive layout designed for quick desktop and touch interaction",
    ],
  },
  {
    id: "task-manager",
    title: "TaskFlow — Task Manager App",
    category: "JavaScript",
    badge: "Productivity",
    summary:
      "A streamlined task management web app built with React and JavaScript to organize daily priorities, track completion, and keep workflows focused.",
    problem:
      "Overly complex productivity tools often slow down everyday task tracking with clutter and too many clicks.",
    solution:
      "Designed a distraction-free interface with instant task creation, completion toggles, and clean visual status grouping.",
    stack: ["React", "JavaScript", "HTML5", "CSS3"],
    highlights: [
      "Fast, intuitive workflow for adding, completing, and organizing tasks",
      "Clear visual feedback for active vs. completed items",
      "Responsive card-based layout adaptable to mobile screens",
    ],
  },
  {
    id: "developer-portfolio",
    title: "Interactive Developer Portfolio",
    category: "React",
    badge: "UI / UX Design",
    summary:
      "A modern personal brand and portfolio platform crafted with React Router, Framer Motion, and a responsive dark/light design system.",
    problem:
      "First-impression portfolios need clear value positioning, scannable project proof, and frictionless ways for clients to get in touch.",
    solution:
      "Built a multi-page, theme-aware React experience with animated hero framing, filterable project case studies, and one-click contact actions.",
    stack: ["React", "React Router", "Framer Motion", "CSS3"],
    highlights: [
      "Adaptive Dark & Light themes tailored to studio portrait branding",
      "Interactive project filtering and detailed case-study modal previews",
      "One-click email copy and direct inquiry builder",
    ],
  },
];
