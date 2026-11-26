const steps = [
  ["Copy the address", "One click puts it on your clipboard. There is nothing to sign up for."],
  ["Use it anywhere", "Paste it into a sign-up form, a trial or a download page. Mail arrives within seconds."],
  ["It deletes itself", "When the timer runs out, the address and its messages are removed from our server."],
];

// Numbered on purpose: these three steps really are a sequence
export default function Steps() {
  return (
    <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <h2 className="font-display text-5xl leading-none tracking-[-0.02em] sm:text-6xl">How it works</h2>

      <ol className="mt-16 grid gap-14 md:grid-cols-3">
        {steps.map(([title, text], i) => (
          <li key={title}>
            <span className="font-display text-7xl leading-none text-accent">{i + 1}</span>
            <h3 className="mt-6 text-xl font-semibold">{title}</h3>
            <p className="mt-3 max-w-[30ch] leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
