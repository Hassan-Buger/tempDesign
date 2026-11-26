export default function Header({ onNew, busy }) {
  return (
    <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#top" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
          <span aria-hidden="true" className="inline-block h-5 w-4 rounded-[3px] bg-accent" />
          tempmail
        </a>

        <nav className="hidden gap-8 text-sm text-muted md:flex">
          <a href="#how" className="transition-colors hover:text-ink">How it works</a>
          <a href="#privacy" className="transition-colors hover:text-ink">Privacy</a>
          <a href="#faq" className="transition-colors hover:text-ink">FAQ</a>
        </nav>

        <button
          onClick={onNew}
          disabled={busy}
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-slip transition-colors hover:bg-accent disabled:opacity-60"
        >
          New address
        </button>
      </div>
    </header>
  );
}
