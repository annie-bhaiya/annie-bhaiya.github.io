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

  personalNote: "Though you'll mostly find me building or planning shi, but when my tokens are exhausted, I like to do some photography here and there, sing and play the harmonium or keyboard, write stuff (mostly hindi/urdu poems) and go on random solo walks in the mountains."
};
