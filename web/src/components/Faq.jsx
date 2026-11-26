const items = [
  ["Can I reply to a message?", "No. Addresses here only receive mail, so there is nothing to reply from."],
  ["What happens when the timer runs out?", "The address stops accepting mail, and its messages are deleted from our server."],
  ["Can I keep an address longer?", "Not yet. When the timer ends, create a new address. It takes one click."],
  ["Why does a site reject my address?", "Some sites block known disposable domains. Try a new address, or use your own email for that site."],
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-6 pb-28">
      <h2 className="font-display text-5xl leading-none tracking-[-0.02em] sm:text-6xl">Questions</h2>

      <div className="mt-12 divide-y divide-rule border-y border-rule">
        {items.map(([question, answer]) => (
          <details key={question} className="group py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
              {question}
              <span
                aria-hidden="true"
                className="text-2xl leading-none text-muted transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-4 max-w-[60ch] leading-relaxed text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
