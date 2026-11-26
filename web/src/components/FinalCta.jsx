export default function FinalCta({ onNew, busy }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-28">
      <div className="rounded-3xl bg-ink px-8 py-20 text-slip sm:px-16">
        <h2 className="max-w-[16ch] font-display text-5xl leading-[0.98] tracking-[-0.02em] sm:text-7xl">
          Need an address right now?
        </h2>
        <button
          onClick={onNew}
          disabled={busy}
          className="mt-12 rounded-full bg-slip px-6 py-3.5 font-medium text-ink transition-colors hover:bg-accent hover:text-slip disabled:opacity-60"
        >
          Get an address
        </button>
      </div>
    </section>
  );
}
