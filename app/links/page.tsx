import type { Metadata, Viewport } from "next";
import Image from "next/image";
import "./links.css";
import { bioLinks, iconRow, type BioLink, type LinkIcon } from "@/content/links";
import { profile } from "@/content/profile";
import { MeanderBorder } from "@/components/meander/Meander";
import { GitHubIcon, GlobeIcon, InstagramIcon, LinkedInIcon, SnapchatIcon, TikTokIcon } from "@/components/ui/icons";
import { pageMetadata } from "@/lib/seo";

/** Reached from a bio, not from search: the home page is the one that should rank for the name. */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Links",
    description: "Chanitha Abeygunawardena's website, social profiles and projects, in one place.",
    path: "/links",
  }),
  robots: { index: false, follow: true },
};

export const viewport: Viewport = { themeColor: "#060A18" };

const ICONS: Record<LinkIcon, typeof GlobeIcon> = {
  website: GlobeIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  instagram: InstagramIcon,
  snapchat: SnapchatIcon,
  tiktok: TikTokIcon,
};

/** The site's own page opens here, with its opening animation; everything else in a new tab. */
const target = (href: string) => (href.startsWith("/") ? {} : { target: "_blank", rel: "me noopener" });
const NewTab = ({ href }: { href: string }) => (href.startsWith("/") ? null : <span className="sr-only"> (opens in a new tab)</span>);

function Mark({ link }: { link: BioLink }) {
  if ("logo" in link) {
    return (
      <span className="lk-logo">
        <Image src={link.logo.src} alt="" width={link.logo.width} height={link.logo.height} sizes="40px" />
      </span>
    );
  }
  const Icon = ICONS[link.icon];
  return <Icon className="lk-icon" />;
}

export default function LinksPage() {
  const row = iconRow.flatMap((icon) => bioLinks.filter((l) => "icon" in l && l.icon === icon).map((l) => ({ ...l, Icon: ICONS[icon] })));
  return (
    <main id="main" className="lk">
      <div className="lk-card">
        <header className="lk-head">
          <span className="lk-avatar">
            <Image src="/images/generated/photos/portrait.jpg" alt="" width={828} height={816} sizes="128px" preload />
          </span>
          <h1 className="lk-name">{profile.name}</h1>
          <ul className="lk-row" aria-label="Profiles">
            {row.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} {...target(href)}>
                  <Icon className="lk-row-icon" />
                  <span className="sr-only">{label}</span>
                  <NewTab href={href} />
                </a>
              </li>
            ))}
          </ul>
        </header>

        <nav aria-label="Links">
          <ul className="lk-list">
            {bioLinks.map((link) => (
              <li key={link.label}>
                <a className="lk-btn" href={link.href} {...target(link.href)}>
                  <Mark link={link} />
                  <span>{link.label}</span>
                  <NewTab href={link.href} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <MeanderBorder periods={9} still className="lk-key" />
      </div>
    </main>
  );
}
