// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Upeja Perera",
  role: "Full Stack Developer and Senior PR Tech Lead",
  location: "Colombo, Sri Lanka",
  tagline:
    "I build web platforms for PR and media teams, and the forecasting models that sit behind them.",
  email: "upeja2002perera@gmail.com",
  linkedin: "https://www.linkedin.com/in/upeja-perera-7528a7260/",
  github: "https://github.com/Upeja",
  // TODO: replace with your number in international format without the plus sign
  whatsapp: "https://wa.me/94772696838",
  cv: "/Upeja_Perera_CV.pdf",
  photo: "/upeja.jpg" as string | null,
  about: [
    "I lead the technology side of PR at HardTalk, a Colombo agency. I joined as a web solutions executive building campaign sites and kiosks, moved up to PR Tech Lead, and now set technical direction for every digital platform we ship as Senior PR Tech Lead.",
    "I hold a BSc (Hons) in Software Engineering from Cardiff Metropolitan University (Second Class Upper Division, 2026), an AI/ML Engineer certificate from SLIIT, and a Foundations of Project Management certificate from the University of Moratuwa.",
    "Alongside client work I build machine learning systems, including MarketPredict, a GRU-based sales forecaster for a retail client, and a used car price predictor, plus full stack apps such as the Pahana billing system.",
    "Going forward, I want to keep building and leading AI-assisted web products, and deepen my applied AI and software engineering skills through postgraduate study.",
  ],
};

export type Role = {
  title: string;
  period: string;
  note?: string;
  points: string[];
};

export const experience: Role[] = [
  {
    title: "Senior PR Tech Lead",
    period: "April 2026 to present",
    note: "Promoted from PR Tech Lead after ten months.",
    points: [
      "Set PR technology strategy and own technical delivery across every digital platform.",
      "Make architecture decisions, hold the team to code quality standards and coordinate delivery across teams.",
    ],
  },
  {
    title: "PR Tech Lead",
    period: "July 2025 to April 2026",
    points: [
      "Led the engineering team that designs, builds and maintains web apps and PR technology systems.",
      "Built responsive sites and web apps in React, TypeScript and CSS for client campaigns and media operations.",
      "Added automation to PR and media workflows to cut manual work.",
    ],
  },
  {
    title: "Web Solutions Executive",
    period: "November 2024 to July 2025",
    points: [
      "Designed and maintained WordPress and React sites for campaigns and public platforms.",
      "Built interactive kiosks and information displays for public spaces.",
      "Automated internal PR processes, which shortened turnaround time.",
      "Produced video and social media assets with designers and the editorial team.",
    ],
  },
];

export type Project = {
  name: string;
  summary: string;
  points: string[];
  stack: string[];
  /** GitHub repo link */
  href?: string;
  /** Optional: live demo URL. Adds a "Live demo" button in the details panel. */
  demo?: string;
  /** Optional: one-line outcome, e.g. "92% accuracy" or "Used daily by 5 staff". */
  result?: string;
  /** Optional: screenshots. Put files in public/projects/ and use "/projects/name.png". */
  images?: { src: string; alt: string }[];
};

export const featured: Project = {
  name: "MarketPredict",
  summary:
    "A sales forecasting dashboard for Lanka Leather Leader, a leather goods retailer in Makola.",
  points: [
    "A GRU neural network learns from historical monthly sales and forecasts the months ahead.",
    "A seasonal decomposition view separates each product's trend from seasonal peaks such as the Sinhala and Tamil New Year in April and the December holidays.",
    "Built and tested against a synthetic dataset of 2,272 sales records from June 2023 to February 2026.",
  ],
  stack: ["Python", "TensorFlow", "Pandas", "NumPy"],
  href: "https://github.com/Upeja/MarketPredict",
};

export const projects: Project[] = [
  {
    name: "Used Car Price Predictor",
    summary:
      "Estimates a used car's market value from its attributes and historical listings.",
    points: [
      "A LightGBM regression model trained on Kaggle used car data. Prices are log-transformed to reduce the effect of skew and outliers, then converted back for display.",
      "A Streamlit app gives a single estimate from a form with searchable dropdowns, or batch estimates from an uploaded CSV with a downloadable result.",
    ],
    stack: ["Python", "LightGBM", "Streamlit"],
    href: "https://github.com/Upeja/car_price_app",
  },
  {
    name: "Pahana Billing System",
    summary:
      "A billing and inventory web application for managing customers, items and bills.",
    points: [
      "Full create, read, update and delete for customers and items, plus bill generation and PDF export.",
      "DAO pattern separates business logic from data access. Unit tests in JUnit 5, builds with Maven.",
    ],
    stack: ["Java EE", "Jakarta EE", "JSP", "MySQL", "JUnit 5", "Maven"],
    href: "https://github.com/Upeja/PahanaBilling",
  },
  {
    name: "Glory",
    summary:
      "A multi-page responsive business website with service showcases and a PHP contact handler.",
    points: [
      "Structured multi-page layout covering Home, About, Services and Contact views.",
      "Built with custom CSS, client-side JavaScript interactions and a PHP contact form endpoint.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "PHP"],
    href: "https://github.com/Upeja/Glory",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "Python", "PHP", "SQL", "Java"] },
  { group: "Frontend", items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"] },
  { group: "Backend", items: ["Node.js", "Express.js", "Laravel", "REST APIs"] },
  { group: "Databases", items: ["MySQL", "MongoDB", "PostgreSQL"] },
  { group: "AI and ML", items: ["TensorFlow", "Scikit-learn", "Pandas", "NumPy", "Time-series forecasting"] },
  { group: "Tools", items: ["Git", "GitHub", "WordPress", "Figma", "Docker (basic)", "Adobe Suite"] },
  { group: "Ways of working", items: ["Technical leadership", "Code review", "Agile and Scrum", "Web performance"] },
];

export const education = [
  {
    title: "BSc (Hons) Software Engineering",
    where: "Cardiff Metropolitan University, ICBT Campus, Colombo",
    period: "2023 to 2026",
    note: "Second Class Upper Division. Modules included software architecture, data structures and algorithms, database systems, AI and machine learning, and web technologies.",
  },
  {
    title: "AI/ML Engineer Certificate",
    where: "SLIIT",
    period: "2024 to 2025",
    note: "Practical projects in stock market prediction and used car price prediction.",
  },
  {
    title: "Foundations of Project Management",
    where: "University of Moratuwa, Faculty of Engineering",
    period: "June 2026",
    note: "Planning, scope, risk and stakeholder management.",
  },
];

export const beyond = [
  { title: "Director, Leo Club of Thurstan College", period: "2020/21", note: "Ran club operations, events and community service projects." },
  { title: "Editor, Media Unit, Thurstan College", period: "2019/20", note: "Oversaw media content production and publication." },
  { title: "Member, Leo Club of Colombo Griffins", period: "Ongoing", note: "Community and leadership programmes." },
];

export const languages = "Sinhala (native), English (professional), German (basic), Tamil (basic)";
