import { profile } from "@/content/profile";

/**
 * /links, the page behind the link in every bio. Top to bottom, as on the page.
 */
export type LinkIcon = "website" | "linkedin" | "github" | "instagram" | "snapchat" | "tiktok";
export type BioLink = { label: string; href: string } & ({ icon: LinkIcon } | { logo: { src: string; width: number; height: number } });

export const bioLinks: BioLink[] = [
  { label: "Website", href: "/", icon: "website" },
  { label: "LinkedIn", href: profile.links.linkedin, icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/chanitha-abey", icon: "github" },
  { label: "Instagram", href: "https://www.instagram.com/chanitha.abey/", icon: "instagram" },
  { label: "Snapchat", href: "https://www.snapchat.com/add/chanitha.abey", icon: "snapchat" },
  { label: "TikTok", href: "https://www.tiktok.com/@chanitha.abey", icon: "tiktok" },
  { label: "Opti5 Labs", href: profile.links.opti5, logo: { src: "/images/logos/opti5-light.webp", width: 176, height: 192 } },
  { label: "YarnOS", href: "https://yarn-os.com", logo: { src: "/images/logos/yarnos.webp", width: 205, height: 192 } },
  { label: "OptiLearn", href: "https://opti-learn.com", logo: { src: "/images/logos/optilearn.webp", width: 110, height: 128 } },
];

/** The icon row under the name. */
export const iconRow: LinkIcon[] = ["website", "instagram", "linkedin", "tiktok", "snapchat"];
