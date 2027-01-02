import { LiveShell } from "@/components/LiveShell";

/** One page for every reason, so it never gives one away. */
export default function NobodyHere() {
  return (
    <LiveShell>
      <div className="live-link-words">
        <h1>Nobody to show here</h1>
        <p className="live-link-when">This link may be misspelled, or its host doesn’t share a page. Ask them for a new one.</p>
      </div>
    </LiveShell>
  );
}
