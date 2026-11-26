import AddressSlip from "./AddressSlip.jsx";

export default function Hero({ address, onNew }) {
  return (
    <section id="top" className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-16 px-6 pb-28 pt-14 lg:grid-cols-[1.15fr_1fr] lg:pt-24">
      <div className="min-w-0">
        <h1 className="font-display text-[clamp(3.2rem,6.2vw,5.6rem)] leading-[0.94] tracking-[-0.025em] text-ink">
          Use a throwaway address. Keep your real inbox clean.
        </h1>

        <p className="mt-8 max-w-[36ch] text-lg leading-relaxed text-muted">
          Get a working address in one click. Mail lands on your slip for a short time, then the address and
          everything in it is deleted.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            onClick={onNew}
            className="rounded-full bg-accent px-6 py-3.5 font-medium text-slip transition-colors hover:bg-accent-deep"
          >
            Get an address
          </button>
          <a
            href="#how"
            className="px-2 py-3.5 font-medium text-ink underline decoration-rule underline-offset-[6px] transition-colors hover:decoration-ink"
          >
            How it works
          </a>
        </div>
      </div>

      <div className="flex min-w-0 justify-center lg:justify-end">
        <div className="relative w-full max-w-md">
          {/* Keyed by address so each new slip plays its own entrance */}
          <AddressSlip
            key={address.current?.address ?? "none"}
            state={address}
            onNew={onNew}
            onOpen={address.setOpenId}
          />
          {address.retiring && (
            <AddressSlip
              state={address.retiring}
              frozen
              onNew={() => {}}
              onOpen={() => {}}
              className="absolute inset-x-0 top-0"
            />
          )}
        </div>
      </div>
    </section>
  );
}
