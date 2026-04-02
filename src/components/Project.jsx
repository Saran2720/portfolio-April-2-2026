import { DATA } from '../data/portfolio';
import BackButton from './BackButton';
import { IconExternal, IconGithub } from './Icons';

export default function Project({ setPage }) {
  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-4xl mx-auto px-6 md:px-8 py-14 page-enter">
        <BackButton setPage={setPage} />

        <p className="font-syne font-semibold text-xs text-[var(--accent)] uppercase tracking-widest mb-2">
          What I've built
        </p>
        <h2 className="font-syne font-extrabold text-4xl text-[var(--text)] mb-10 accent-line">
          My Projects
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 card-stagger">
          {DATA.projects.map((p) => (
            <div
              key={p.title}
              className="group bg-[var(--bg-card)] border border-[#333] rounded-2xl p-6
                         flex flex-col gap-3
                         hover:border-[var(--accent)] hover:-translate-y-1
                         transition-all duration-200"
            >
              {/* Icon */}
              <div className="w-11 h-11 bg-[var(--accent-dim)] rounded-xl
                              flex items-center justify-center text-xl">
                {p.icon}
              </div>

              {/* Title */}
              <h3 className="font-syne font-bold text-[1rem] text-[var(--text)]">
                {p.title}
              </h3>

              {/* Description */}
              <p className="text-[0.85rem] text-[var(--text-muted)] leading-relaxed flex-1">
                {p.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-1">
                {p.tags.map(t => (
                  <span
                    key={t}
                    className="bg-white/5 border border-[#333] text-[var(--text-dim)]
                               text-[0.72rem] font-medium px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-2 mt-auto pt-2">
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 border border-[#333] text-[var(--text-dim)]
                             font-syne font-semibold text-[0.76rem] px-3.5 py-1.5 rounded-md
                             hover:border-[var(--accent)] hover:text-[var(--accent)]
                             transition-all duration-200"
                >
                  <IconExternal /> Live
                </a>
                <a
                  href={p.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 border border-[#333] text-[var(--text-dim)]
                             font-syne font-semibold text-[0.76rem] px-3.5 py-1.5 rounded-md
                             hover:border-[var(--accent)] hover:text-[var(--accent)]
                             transition-all duration-200"
                >
                  <IconGithub /> Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}