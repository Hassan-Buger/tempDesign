import { useState } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// The one memorable object: a tear-off slip with the address, a countdown and the inbox
export default function AddressSlip({ state, onNew, onOpen, frozen = false, className = "" }) {
  const { current, remaining, total, expired, inbox } = state;
  const [copied, setCopied] = useState(false);
  const messages = inbox.data?.messages ?? [];
  const pct = current && !expired ? (remaining / total) * 100 : 0;

  async function copy() {
    await navigator.clipboard.writeText(current.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  const timer = !current ? "" : expired ? "Expired" : `Deletes in ${fmt(remaining)}`;

  let empty = null;
  if (!current) empty = "Creating your address…";
  else if (expired) empty = "This address expired. Get a new one to keep receiving mail.";
  else if (inbox.isError) empty = "Couldn't load the inbox. Get a new address and try again.";
  else if (messages.length === 0) empty = "Waiting for mail. Paste this address into any sign-up form.";

  return (
    <div
      aria-hidden={frozen || undefined}
      className={`${frozen ? "animate-tear pointer-events-none" : "animate-slip"} ${className} w-full max-w-md rounded-2xl bg-slip shadow-[0_1px_0_rgb(20_35_31/.06),0_30px_60px_-30px_rgb(20_35_31/.45)]`}
    >
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between text-sm text-muted">
          <span>Your address</span>
          <span className="tabular-nums">{timer}</span>
        </div>

        <p className="mt-3 break-all font-mono text-[17px] leading-snug text-ink">
          {current?.address ?? "…"}
        </p>

        <div
          className="mt-4 h-1 overflow-hidden rounded-full bg-rule"
          role="progressbar"
          aria-label="Time left"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={remaining}
        >
          <div
            className="h-full rounded-full bg-ink transition-[width] duration-1000 ease-linear"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={copy}
            disabled={!current || expired || frozen}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-slip transition-colors hover:bg-accent disabled:opacity-50"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy address"}
          </button>
          <button
            onClick={onNew}
            disabled={frozen}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-ink ring-1 ring-rule transition-shadow hover:ring-ink disabled:opacity-50"
          >
            <RefreshCw size={16} />
            New address
          </button>
        </div>
      </div>

      {/* Perforation: the notches sit on the paper colour so the slip reads as cut */}
      <div className="relative">
        <div className="mx-6 border-t-2 border-dashed border-rule" />
        <span aria-hidden="true" className="absolute -left-3 -top-3 size-6 rounded-full bg-paper" />
        <span aria-hidden="true" className="absolute -right-3 -top-3 size-6 rounded-full bg-paper" />
      </div>

      <div className="p-6 sm:p-7">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-medium">Inbox</span>
          <span className="text-muted">
            {messages.length} {messages.length === 1 ? "message" : "messages"}
          </span>
        </div>

        <div className="mt-4 min-h-44">
          {empty ? (
            <p className="flex min-h-44 items-center justify-center px-4 text-center text-sm leading-relaxed text-muted">
              {empty}
            </p>
          ) : (
            <ul>
              {messages.map((m, i) => (
                <li
                  key={m.id}
                  className="animate-land border-t border-rule first:border-t-0"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <button
                    onClick={() => onOpen(m.id)}
                    className="block w-full rounded-lg px-2 py-3.5 text-left transition-colors hover:bg-paper/70"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate font-medium">{m.subject}</span>
                      <time className="shrink-0 text-xs text-muted">
                        {new Date(m.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </time>
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-muted">{m.from}</span>
                    <span className="mt-1 block truncate text-sm text-ink/70">{m.preview}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
