import {NavBar} from './index'
export default function ErrorState({ message, onRetry }) {
  return (
    <div className="bg-[var(--bg)] min-h-screen font-['Inter',sans-serif]">
      <NavBar />
      <div role="alert" className="flex flex-col items-center justify-center min-h-[16rem] gap-3 px-4 text-center">
        <p className="text-[var(--red)] font-medium text-sm">{message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="bg-[var(--accent)] text-white px-5 min-h-[38px] rounded-[var(--radius)] font-medium text-sm hover:bg-[var(--accent-mid)] transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
