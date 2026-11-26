export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-semibold tracking-tight">tempmail</p>
          <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-muted">
            Disposable email for sign-ups you don't need to keep.
          </p>
        </div>
        <nav className="flex gap-7 text-sm text-muted">
          <a href="#how" className="transition-colors hover:text-ink">How it works</a>
          <a href="#privacy" className="transition-colors hover:text-ink">Privacy</a>
          <a href="#faq" className="transition-colors hover:text-ink">FAQ</a>
        </nav>
      </div>
      <p className="pb-10 text-center text-xs text-muted">© {new Date().getFullYear()} tempmail</p>
    </footer>
  );
}
