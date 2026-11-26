const rows = [
  ["Arrives in seconds", "The inbox checks for new mail every few seconds, so a code or a link shows up while you're still on the page."],
  ["Expires on a timer", "Every address has a countdown. At zero, the server stops accepting mail and deletes what's inside."],
  ["Plain text only", "HTML is never rendered, so a message can't run scripts or load tracking images in your browser."],
  ["No account", "No sign-up, no password, no personal details. Open the page and you already have an address."],
];

export default function Ledger() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="font-display text-5xl leading-none tracking-[-0.02em] sm:text-6xl">Built to disappear.</h2>

        <dl className="divide-y divide-rule border-y border-rule">
          {rows.map(([title, text]) => (
            <div key={title} className="grid gap-2 py-7 sm:grid-cols-[13rem_1fr] sm:gap-10">
              <dt className="font-semibold">{title}</dt>
              <dd className="leading-relaxed text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
