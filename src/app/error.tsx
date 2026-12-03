"use client";

// Instead of the browser's blank "Application error" page: a way back in, and the error's own words
// small at the bottom, so a screenshot of it tells the organisers what went wrong.
export default function Oops({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-4 bg-[#0b2328] p-6 text-center">
      <div className="eyebrow tracking-[0.5em]">WESCOSA</div>
      <div className="title text-3xl text-[var(--cream)]">Something slipped</div>
      <p className="max-w-sm text-sm text-white/75">Your phone hit a snag loading the resort. Reload to carry on: everything you chose is saved.</p>
      <div className="flex gap-3">
        <button className="btn px-7 py-3" onClick={() => location.reload()}>
          Reload
        </button>
        <button className="rounded-full border border-white/25 px-5 py-3 text-sm text-white/80" onClick={() => reset()}>
          Try again
        </button>
      </div>
      <p className="mt-6 max-w-sm break-words font-mono text-[10px] text-white/35">
        {error.message || "Unknown error"}
        {error.digest ? ` · ${error.digest}` : ""}
      </p>
    </div>
  );
}
