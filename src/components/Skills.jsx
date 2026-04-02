import { DATA } from '../data/portfolio';
import BackButton from './BackButton';

export default function Skills({ setPage }) {
  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-4xl mx-auto px-6 md:px-8 py-14 page-enter">
        <BackButton setPage={setPage} />

        <p className="font-syne font-semibold text-xs text-[var(--accent)] uppercase tracking-widest mb-2">
          What I work with
        </p>
        <h2 className="font-syne font-extrabold text-4xl text-[var(--text)] mb-10 accent-line">
          My Skills
        </h2>

        {/*
          ── TO UPDATE SKILLS ──────────────────────────────────────
          Edit src/data/portfolio.js → skills array.
          • Add a skill string to an existing category's items array.
          • Add a new { category, items } object for a new section.
          No code changes needed here!
          ─────────────────────────────────────────────────────────
        */}
        <div className="flex flex-col gap-10">
          {DATA.skills.map((cat) => (
            <div key={cat.category}>
              {/* Category heading */}
              <p className="font-syne font-bold text-[0.8rem] text-[var(--accent)]
                             uppercase tracking-widest mb-4">
                {cat.category}
              </p>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-3">
                {cat.items.map((skill) => (
                  <div
                    key={skill}
                    className="skill-pill flex items-center gap-2
                               bg-[var(--bg-card)] border border-[#333]
                               text-[var(--text-dim)] text-sm font-medium
                               px-4 py-2.5 rounded-full
                               hover:border-[var(--accent)] hover:text-[var(--text)]
                               hover:bg-[var(--accent-dim)]
                               transition-all duration-200 cursor-default"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] opacity-70 shrink-0" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}