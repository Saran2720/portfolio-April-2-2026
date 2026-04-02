import { DATA } from '../data/portfolio';
import BackButton from './BackButton';

export default function About({ setPage }) {
  const { about } = DATA;

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-4xl mx-auto px-6 md:px-8 py-14 page-enter">
        <BackButton setPage={setPage} />

        <p className="font-syne font-semibold text-xs text-[var(--accent)] uppercase tracking-widest mb-2">
          Who I am
        </p>
        <h2 className="font-syne font-extrabold text-4xl text-[var(--text)] mb-10 accent-line">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* Paragraphs */}
          <div className="flex flex-col gap-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-[var(--text-dim)] text-[0.95rem] leading-[1.8]">{p}</p>
            ))}
          </div>

          {/* Info card */}
          <div className="bg-[var(--bg-card)] border border-[#333] rounded-2xl p-7 flex flex-col gap-5">
            {about.info.map((row, i) => (
              <div key={row.label}>
                <div className="flex flex-col gap-1">
                  <span className="text-[0.72rem] font-medium text-[var(--text-muted)] uppercase tracking-widest">
                    {row.label}
                  </span>
                  <span className="font-syne font-semibold text-[0.95rem] text-[var(--text)]">
                    {row.value}
                  </span>
                </div>
                {i < about.info.length - 1 && (
                  <div className="h-px bg-[#333] mt-5" />
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}