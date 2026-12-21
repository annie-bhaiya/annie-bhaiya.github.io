export interface SocialLink {
  label: string;
  url: string;
  hero: boolean;
}

export interface Venture {
  name: string;
  period: string;
  description: string;
  status: "Closed" | "Active";
  context: string;
  detailRoute: string;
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
    summary: "An encrypted vault that checks identity records for mismatched details and prepares files for exam applications. Documents stay on your device.",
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
    detailRoute: "/work/docyard"
  },

  experience: [
    {
      name: "HighLift Pages",
      period: "Jun 2026 – Aug 2026",
      description: "Web development agency",
      status: "Closed",
      context: "A short-term agency building landing pages for early-stage founders.",
      detailRoute: "/experience/highlift-pages"
    },
    {
      name: "chehra.ai",
      period: "2024",
      description: "AI virtual influencer platform",
      status: "Closed",
      context: "Prompt-based virtual influencer generation and marketplace. Co-founded with Aditya Saha.",
      detailRoute: "/experience/chehra"
    },
    {
      name: "rutwa.in",
      period: "Before 2024",
      description: "Apparel & T-shirt brand",
      status: "Closed",
      context: "Direct-to-consumer apparel and custom T-shirt venture.",
      detailRoute: "/experience/rutwa"
    }
  ] as Venture[],

  projects: [
    {
      name: "ResolvePay Rescue",
      summary: "A dispute system that applies refund policies and records each change to an order in a double-entry ledger.",
      tech: "TypeScript, Next.js 15, NestJS, PostgreSQL 16 (Drizzle ORM), Zod",
      period: "November 2026",
      repo: "https://github.com/annie-bhaiya/rp",
      detailRoute: "/work/resolvepay"
    },
    {
      name: "AgentKey",
      summary: "A vault that lets AI agents spend within a set budget using temporary keys and on-chain rules.",
      tech: "Solidity, ERC-4337, Hardhat, Next.js, Sepolia",
      period: "November 2026",
      repo: "https://github.com/annie-bhaiya/agentkey-policy-proxy",
      detailRoute: "/work/agentkey"
    },
    {
      name: "Aegis-9",
      summary: "An incident triage tool that traces an outage across services to find where the first failure happened.",
      tech: "Python, DuckDB, causal-learn, LangGraph, Azure",
      period: "September 2026",
      repo: "https://github.com/annie-bhaiya/midnight-ghost",
      detailRoute: "/work/aegis-9"
    }
  ] as Project[],

  personalNote: "I'm studying B.Tech General Engineering at IIT Mandi, with graduation expected in 2030. Away from code, I spend time doing photography across Himachal Pradesh, write Hindi-Urdu poetry, play the harmonium, and enjoy Hindustani classical music. Mathematics and physics shape how I approach problems."
};
