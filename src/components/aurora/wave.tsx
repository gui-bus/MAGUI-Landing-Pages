export function AuroraWave() {
  return <div className="au-wave" aria-hidden="true">
    {[0, 1, 2].map(layer => (
      <svg key={layer} viewBox="0 0 1600 100" preserveAspectRatio="none">
        <path d="M0 48 Q200 -12 400 48 T800 48 T1200 48 T1600 48 V100 H0Z" />
      </svg>
    ))}
  </div>;
}
