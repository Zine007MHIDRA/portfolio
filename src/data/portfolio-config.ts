export interface ProjectOverride {
  displayTitle?: string;
  summary?: string;
  liveUrl?: string;
  category?: string;
}

export interface PortfolioAbout {
  headline: string;
  paragraphs: string[];
  education: {
    period: string;
    institution: string;
    detail: string;
  }[];
  honorsAndCerts: string[];
  seeking: string;
}

export interface PortfolioConfig {
  githubUsername: string;
  displayName: string;
  heroTitleLines: string[];
  heroOutlineLine: string;
  navNameLines: string[];
  role: string;
  stackLabel: string;
  tagline: string;
  collaborationNote: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  cvFrUrl: string;
  cvEnUrl: string;
  heroVideo: string | null;
  heroPoster: string | null;
  restrictToConfigured: boolean;
  featuredOrder: string[];
  secondaryOrder: string[];
  hiddenRepos: string[];
  projectOverrides: Record<string, ProjectOverride>;
  about: PortfolioAbout;
}

export const portfolioConfig: PortfolioConfig = {
  githubUsername: "Zine007MHIDRA",
  displayName: "Zine El Abidine MHIDRA",
  heroTitleLines: ["ZINE EL", "ABIDINE", "MHIDRA"],
  heroOutlineLine: "BUILDS SYSTEMS.",
  navNameLines: ["ZINE", "EL", "ABIDINE", "MHIDRA"],
  role: "Simulation, Systems & Full-Stack Developer",
  stackLabel: "SIMULATION, SYSTEMS & FULL-STACK DEVELOPER",
  tagline:
    "Building physics simulations, security systems, and full-stack web & desktop apps in Python and TypeScript.",
  collaborationNote:
    "Seeking a technical internship in software engineering, full-stack development, physics simulation, or AI systems. Reach out directly by email or LinkedIn.",
  email: "zine.mhidra@gmail.com",
  githubUrl: "https://github.com/Zine007MHIDRA",
  linkedinUrl: "https://www.linkedin.com/in/zine-el-abidine-mhidra-bbb805374/",
  cvFrUrl: "/cv/CV_ZineElAbidine_Mhidra_FR.pdf",
  cvEnUrl: "/cv/CV_ZineElAbidine_Mhidra_EN.pdf",
  heroVideo: "/media/hero.mp4",
  heroPoster: "/media/hero-poster.jpg",
  restrictToConfigured: true,
  featuredOrder: ["F1LapStratSim", "HoneyGrid", "aether-audiophile"],
  secondaryOrder: [],
  hiddenRepos: ["portfolio"],
  projectOverrides: {
    F1LapStratSim: {
      category: "Simulation / Python & Web",
      liveUrl: "https://f1-lap-strat-sim.vercel.app/",
    },
    HoneyGrid: {
      category: "Web App / Python",
    },
    "aether-audiophile": {
      category: "Web App / TypeScript",
    },
  },
  about: {
    headline: "First-principles engineering from mathematical modeling to production web and desktop software.",
    paragraphs: [
      "I am a Semester 3 Applied Computer Science undergraduate at Mohammed V University in Rabat (FSR), with a Baccalauréat in Sciences Mathématiques A and a freshman academic year completed in Montgomery, Alabama.",
      "My work focuses on building complete systems from the ground up: numerical vehicle-dynamics solvers in Python, serverless cyber-deception platforms, and cross-platform TypeScript and Electron applications. Alongside my core systems and web work, I hold IBM SkillsBuild AI Fundamentals certification and follow motorsport telemetry, aerospace flight operations (Marrakech Air Show 2026), and edge AI.",
    ],
    education: [
      {
        period: "2025 - 2028",
        institution: "Mohammed V University in Rabat (FSR)",
        detail: "B.Sc. in Applied Computer Science (Semester 3): Algorithms, Data Structures, Linear Algebra, Probability, Databases, UML/OOP, Linux.",
      },
      {
        period: "2024 - 2025",
        institution: "Les Écoles d'Arganier",
        detail: "Baccalauréat Sciences Mathématiques A.",
      },
      {
        period: "2022 - 2024",
        institution: "Les Écoles Illou",
        detail: "Tronc Commun & 1ère Bac SM: Mathematics Olympiad School Representative (Top 3 Selected, Jan 2023).",
      },
      {
        period: "2021 - 2022",
        institution: "Park Crossing High School (Montgomery, AL, USA)",
        detail: "9th Grade: 2022 Invited Scholar, NYLF National Security; School Soccer Team Vice-Captain.",
      },
    ],
    honorsAndCerts: [
      "IBM SkillsBuild: AI Fundamentals (Foundations for Understanding AI)",
      "2022 Invited Scholar, National Youth Leadership Forum (NYLF): National Security",
      "Mathematics Olympiad School Representative (Top 3 Selected, Jan 2023)",
      "American Language Center (ALC): All English proficiency levels completed",
    ],
    seeking:
      "Technical internship in software engineering, full-stack web development, physics simulation, or applied AI/data systems.",
  },
};
