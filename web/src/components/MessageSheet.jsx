import { useEffect } from "react";
import { X } from "lucide-react";

export default function MessageSheet({ openId, message, onClose }) {
  useEffect(() => {
    if (!openId) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, onClose]);

  if (!openId) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-4 sm:items-center"
      onClick={onClose}
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-labelledby="message-title"
        className="max-h-[80vh] w-full max-w-xl overflow-auto rounded-2xl bg-slip p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id="message-title" className="text-xl font-semibold">
              {message.data?.subject ?? "Loading…"}
            </h2>
            <p className="mt-1 truncate text-sm text-muted">{message.data?.from}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close message"
            className="rounded-full p-2 text-muted transition-colors hover:bg-paper hover:text-ink"
          >
            <X size={18} />
          </button>
        </div>
        {/* Plain text only, as text nodes, never as HTML */}
        <pre className="mt-6 whitespace-pre-wrap break-words font-sans text-[15px] leading-relaxed text-ink">
          {message.isError ? "This message has expired." : message.data?.text}
        </pre>
      </article>
    </div>
  );
}
