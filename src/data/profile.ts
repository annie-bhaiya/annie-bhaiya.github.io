export interface SocialLink {
  label: string;
  url: string;
  hero: boolean;
}

export type LogoSurface = "clear" | "bleed" | "light";

export interface Venture {
  name: string;
  period: string;
  description: string;
  status: "Closed" | "Active";
  context: string;
  detailRoute: string;
  logo: string;
  logoSurface: LogoSurface;
}

export interface Project {
  name: string;
  summary: string;
  tech: string;
  period: string;
  repo: string;
  detailRoute: string;
}

export const profile = {
  name: "Divyansh Jain",
  context: "IIT Mandi",
  title: "CEO, DocYard",
  degree: "First-year General Engineering student",
  location: "Mandi, India",
  email: "divyansh@docyard.live",
  website: "https://divyansh.live",
  docyardUrl: "https://docyard.live",
  heroHeading: "Building simpler ways to manage sensitive documents.",
  heroBio: "I'm a first-year General Engineering student at IIT Mandi and CEO of DocYard. I build full-stack software, with a focus on practical AI and privacy-first tools.",
  
  socials: [
    { label: "GitHub", url: "https://github.com/annie-bhaiya", hero: true },
    { label: "LinkedIn", url: "https://linkedin.com/in/annie-bhaiya", hero: true },
    { label: "X", url: "https://x.com/anniebhaiya", hero: true },
    { label: "Instagram", url: "https://instagram.com/annie.bhaiya", hero: false },
    { label: "YouTube", url: "https://youtube.com/@annie-bhaiya", hero: false },
    { label: "Telegram", url: "https://t.me/anniebhaiya", hero: false },
  ] as SocialLink[],

  docyard: {
    heading: "Currently building DocYard",
    role: "CEO · 2026–present",
    status: "In development",
    summary: "Managing sensitive documents often means juggling files, fixing formats, and checking that details match. DocYard brings an encrypted personal document vault and document utilities into one place, with local storage and offline tools at its core.",
    userFocus: "Students preparing for competitive examinations (JEE Main, NEET UG, CUET UG) and individuals managing identity and application documents in India.",
    capabilities: [
      {
        title: "Store and work locally",
        desc: "an AES-256 encrypted vault, offline OCR, and on-device PDF/image editing."
      },
      {
        title: "Check consistency",
        desc: "Document Health Check detects name, date-of-birth, and identifier discrepancies across records."
      },
      {
        title: "Prepare submissions",
        desc: "exam cycle-specific checklists (JEE Main, NEET UG, CUET UG) with automated compression, resizing, and watermark workflows."
      }
    ],
    tech: "Python · Flet · OpenCV · Google ML Kit · Windows OCR · AES-256",
    logo: "/images/logos/docyard.png",
    logoSurface: "clear" as LogoSurface,
    screenshot: "/images/docyard/02-documents.png",
    screenshotWidth: 1920,
    screenshotHeight: 1080,
    screenshotAlt: "DocYard's encrypted local document vault, showing Passport, PAN card, Driving licence, and Degree certificate entries",
    detailRoute: "/work/docyard"
  },

  ventures: [
    {
      name: "HighLift Pages",
      period: "Jun 2026 – Aug 2026",
      description: "Web development agency",
      status: "Closed",
      context: "Shut down due to founder non-alignment; planned as short-term.",
      detailRoute: "/ventures/highlift-pages",
      logo: "/images/logos/highlift.png",
      logoSurface: "light"
    },
    {
      name: "chehra.ai",
      period: "2024",
      description: "AI virtual influencer platform",
      status: "Closed",
      context: "Prompt-based virtual influencer generation and marketplace. Co-founded with Aditya Saha.",
      detailRoute: "/ventures/chehra",
      logo: "/images/logos/chehra.jpg",
      logoSurface: "bleed"
    },
    {
      name: "rutwa.in",
      period: "Prior",
      description: "Apparel & T-shirt brand",
      status: "Closed",
      context: "Direct-to-consumer apparel and custom T-shirt venture.",
      detailRoute: "/ventures/rutwa",
      logo: "/images/logos/rutwa.png",
      logoSurface: "light"
    }
  ] as Venture[],

  projects: [
    {
      name: "ResolvePay Rescue",
      summary: "An e-commerce dispute-resolution platform that models deterministic policy remedies and reconciles funds in an append-only double-entry subledger.",
      tech: "TypeScript, Next.js 15, NestJS, PostgreSQL 16 (Drizzle ORM), Zod",
      period: "November 2026",
      repo: "https://github.com/annie-bhaiya/rp",
      detailRoute: "/work/resolvepay"
    },
    {
      name: "AgentKey",
      summary: "A non-custodial session-key policy vault exploring on-chain spending limits for autonomous AI agents using account abstraction and ephemeral session keys.",
      tech: "Solidity, ERC-4337, Hardhat, Next.js, Sepolia",
      period: "November 2026",
      repo: "https://github.com/annie-bhaiya/agentkey-policy-proxy",
      detailRoute: "/work/agentkey"
    },
    {
      name: "Aegis-9",
      summary: "A root-cause triage system ('The Midnight Ghost in Cluster 9') combining DuckDB recursive CTEs, causal discovery, and a budget-constrained LangGraph agent.",
      tech: "Python, DuckDB, causal-learn, LangGraph, Azure",
      period: "September 2026",
      repo: "https://github.com/annie-bhaiya/midnight-ghost",
      detailRoute: "/work/aegis-9"
    }
  ] as Project[],

  photos: {
    portrait: {
      src: "/images/me/main.png",
      alt: "Divyansh Jain, CEO of DocYard and engineering student at IIT Mandi",
      caption: "Divyansh Jain · CEO, DocYard · IIT Mandi",
      width: 1254,
      height: 1254,
    },
    photography: {
      src: "/images/me/photography.jpg",
      alt: "Divyansh Jain outdoors with a camera in Himachal Pradesh",
      caption: "Behind the lens · Exploring mountain light and landscape geometry around Mandi",
      width: 1174,
      height: 2087,
    },
  },

  personalNote: "I'm studying B.Tech General Engineering at IIT Mandi, with graduation expected in 2030. Away from code, I spend time doing photography across Himachal Pradesh, write Hindi-Urdu poetry, play the harmonium, and enjoy Hindustani classical music. Mathematics and physics shape how I approach problems."
};
