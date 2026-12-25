import highlift from "../../public/images/logos/highlift.png";
import chehra from "../../public/images/logos/chehra.jpg";
import rutwa from "../../public/images/logos/rutwa.png";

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
  logo: ImageMetadata;
}

export const profile = {
  name: "Divyansh Jain",
  context: "IIT Mandi",
  title: "CEO, DocYard",
  degree: "First-year General Engineering student",
  location: "Mandi, India",
  email: "contact@divyansh.live",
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
      period: "Jun 2026 – Jul 2026",
      description: "Web development agency",
      status: "Closed",
      context: "We built fast-loading landing pages for phones and laptops. At the end of the summer, I decided to focus on my own software.",
      logo: highlift
    },
    {
      name: "chehra.ai",
      period: "2024",
      description: "AI photo tool",
      status: "Closed",
      context: "Aditya Saha and I built a tool that turned text into portraits. Keeping the same face across photos took too many costly retries.",
      logo: chehra
    },
    {
      name: "rutwa.in",
      period: "Before 2024",
      description: "Online T-shirt shop",
      status: "Closed",
      context: "I designed T-shirts and shipped them across India. After a few batches, I closed the shop to spend more time coding.",
      logo: rutwa
    }
  ] as Venture[],

  personalNote: "Though you'll mostly find me building or planning shi, but when my tokens are exhausted, I like to do some photography here and there, sing and play the harmonium or keyboard, write stuff (mostly hindi/urdu poems) and go on random solo walks in the mountains."
};
