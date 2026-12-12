import { useNavigate } from 'react-router-dom';

export default function NavBar() {
  const navigate = useNavigate();

  return (
    <nav className="bg-[var(--bg)] sticky top-0 z-50 border-b border-[var(--border)] px-4 sm:px-8 h-14 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img src="/img/USAL_LOGO.png" alt="USAL" className="w-9 h-9 object-contain shrink-0" />
        <span className="hidden md:block text-lg font-semibold text-[var(--text1)] tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>USAL</span>
      </div>

      <button
        type="button"
        onClick={() => navigate('/admin/dashboard')}
        className="flex items-center gap-1.5 min-h-[36px] text-[var(--text2)] hover:text-[var(--text1)] border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] hover:bg-[var(--accent-lt)] px-3 sm:px-4 rounded-[var(--radius)] text-sm font-medium transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Dashboard
      </button>
    </nav>
  );
}
