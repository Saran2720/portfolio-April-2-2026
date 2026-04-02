import { IconArrowLeft } from './Icons';

export default function BackButton({ setPage }) {
  return (
    <button
      onClick={() => setPage('home')}
      className="flex items-center gap-2 mb-10 px-4 py-2 rounded-lg border border-[#333]
                 text-[var(--text-dim)] font-syne font-semibold text-sm
                 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200
                 w-fit"
    >
      <IconArrowLeft />
      Back
    </button>
  );
}