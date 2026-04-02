import { DATA } from '../data/portfolio';

export default function Nav({ setPage }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-center
                    bg-[#1a1a1a]/85 backdrop-blur-xl border-b border-[#333]">
      <button
        onClick={() => setPage('home')}
        className="font-syne font-extrabold text-[1.1rem] tracking-tight text-[var(--text)]
                   hover:text-[var(--accent)] transition-colors duration-200"
      >
        {DATA.logo}
      </button>
    </nav>
  );
}