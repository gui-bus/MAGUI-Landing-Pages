type Tone = "milk" | "ink" | "orange";

export function Divider({ from, to }: { from: Tone; to: Tone }) {
  if (from === "orange" || to === "orange") {
    return (
      <div className={from === "orange" ? "bt-cut bt-cut-bottom" : "bt-cut"} aria-hidden="true">
        <div className="bt-scallops" />
      </div>
    );
  }

  return (
    <div className="bt-cut" aria-hidden="true">
      <svg viewBox="0 0 1600 120" preserveAspectRatio="none" className="bt-sweep">
        <path fill={`var(--${from})`} d="M0 78 C400 164 960 -58 1600 35 V-8 H0Z" />
        <path fill={`var(--${to})`} d="M0 78 C460 184 960 -3 1600 35 V128 H0Z" />
        <path fill="var(--orange)" d="M0 78 C400 164 960 -58 1600 35 C960 -3 460 184 0 78Z" />
      </svg>
    </div>
  );
}
