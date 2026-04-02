import { DATA } from "../data/portfolio";
import { IconFolder, IconUser, IconStar, IconMail } from "./Icons";
import { toggleFullScreen } from "../utils/toggleFullScreen";
import {
  IconBrandGithub,
  IconBrandLeetcode,
  IconBrandLinkedin,
} from "@tabler/icons-react";
const NAV_CARDS = [
  { key: "projects", label: "My Projects", Icon: IconFolder },
  { key: "about", label: "About me", Icon: IconUser },
  { key: "skills", label: "My Skills", Icon: IconStar },
  { key: "contact", label: "Contact me", Icon: IconMail },
];

const iconMap = {
  linkedin: <IconBrandLinkedin size={25} />,
  github: <IconBrandGithub size={25} />,
  leetcode: <IconBrandLeetcode size={25} />,
};

export default function Home({ setPage }) {
  return (
    <div className="min-h-screen flex flex-col pt-16 noise-bg">
      {/* Ambient orbs */}
      <div
        className="hero-orb w-96 h-96 bg-[var(--accent)]/5 top-20 -right-32 hidden md:block"
        style={{ position: "absolute" }}
      />
      <div
        className="hero-orb w-64 h-64 bg-[var(--accent)]/4 bottom-32 -left-20 hidden md:block"
        style={{ position: "absolute", animationDelay: "4s" }}
      />

      {/* Main hero grid */}
      <div className="relative flex-1 grid md:grid-cols-2 items-center max-w-5xl mx-auto w-full px-6 md:px-8 py-16 gap-12 page-enter">
        {/* LEFT — Hero text */}
        <div className="flex flex-col gap-5">
          <span className="font-syne font-semibold text-sm text-[var(--accent)] flex items-center gap-2">
            {DATA.greeting}
          </span>

          <h1 className="font-syne font-extrabold text-4xl md:text-5xl leading-[1.1] text-[var(--text)]">
            {DATA.tagline}
          </h1>

          <p className="text-[var(--text-dim)] text-[0.95rem] leading-relaxed max-w-md">
            {DATA.bio}
          </p>

          <a
            href={DATA.resumeUrl}
            download
            className="inline-block bg-[var(--accent)] text-[#1a1a1a] font-syne font-bold
                       text-sm px-7 py-3 rounded-lg w-fit
                       hover:opacity-85 hover:-translate-y-0.5 transition-all duration-200
                       shadow-lg shadow-[var(--accent)]/10"
          >
            Download Resume ↓
          </a>
        </div>

        {/* RIGHT — Navigation cards */}
        <div className="grid grid-cols-2 gap-4 card-stagger">
          {NAV_CARDS.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => {
                setPage(key);
                toggleFullScreen();
              }}
              className="group bg-[var(--bg-card)] border border-[#333] rounded-2xl
                         p-8 flex flex-col items-center justify-center gap-4 min-h-[130px]
                         hover:bg-[var(--bg-card-hover)] hover:border-[var(--accent)]
                         hover:-translate-y-1 transition-all duration-200 cursor-pointer"
            >
              <span className="text-[var(--text-dim)] group-hover:text-[var(--accent)] transition-colors duration-200">
                <Icon />
              </span>
              <span
                className="font-syne font-semibold text-sm text-[var(--text-dim)]
                               group-hover:text-[var(--text)] transition-colors duration-200"
              >
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer socials */}
      <footer className="border-t border-[#333] py-5 flex justify-center gap-6">
        {DATA.socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200
                       font-syne font-bold text-sm"
          >
            {iconMap[s.icon]}
          </a>
        ))}
      </footer>
    </div>
  );
}
