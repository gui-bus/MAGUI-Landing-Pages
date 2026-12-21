export function StepMarqueeSection() {
  return <div className="st-tape" aria-hidden>
    {[0,1,2,3].map(n => <div key={n}>
      {["Limpeza profunda", "Restauração", "Conservação", "Higienização"].map(s => <span key={s}>{s}</span>)}
    </div>)}
  </div>;
}
