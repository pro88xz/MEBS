"use client";

import { LiveShell } from "@/components/LiveShell";

/** Not reaching Nalipo is said as that. It must never look as if the host were gone. */
export default function CouldNotLoad() {
  return (
    <LiveShell>
      <div className="live-link-words">
        <h1>Couldn’t load this live</h1>
        <p className="live-link-when">Nalipo didn’t answer. Try again in a moment.</p>
        <button type="button" className="live-link-open" onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    </LiveShell>
  );
}
