const points = [
  "No account, password or personal details.",
  "Mail is deleted from our server when the timer runs out, not only from the page.",
  "The server accepts mail only for addresses it created. It can't forward or relay mail anywhere else.",
  "Messages are shown as plain text. Scripts and tracking images are never loaded.",
];

export default function Privacy() {
  return (
    <section id="privacy" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-display text-5xl leading-none tracking-[-0.02em] sm:text-6xl">Privacy, in plain terms.</h2>
          <p className="mt-6 max-w-[30ch] leading-relaxed text-muted">Here is exactly what happens to your mail.</p>
        </div>

        <ul className="space-y-6 text-lg leading-relaxed">
          {points.map((point) => (
            <li key={point} className="flex gap-4">
              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
