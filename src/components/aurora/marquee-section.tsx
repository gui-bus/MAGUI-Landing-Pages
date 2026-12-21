const facts = [
  ["Aurora", "Camburi"],
  ["128 a 218 m²", "Área privativa"],
  ["2 a 4 suítes", "Por residência"],
  ["Garden", "Jardim privativo"],
  ["Terraço", "Varanda ampla"],
  ["Horizonte", "Vista panorâmica"],
  ["São Sebastião", "Litoral Norte de SP"],
];

export function AuroraMarquee() {
  return <div className="au-ribbon" aria-hidden="true">
    <div>
      {[0, 1].map(copy => <ul key={copy}>
        {facts.map(([title, detail]) => <li key={title}>
          <svg viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M7 13a9 9 0 0 1 18 0M1 13h30M8 17h16M13 21h6" />
          </svg>
          <span>{title}</span>
          <small>{detail}</small>
        </li>)}
      </ul>)}
    </div>
  </div>;
}
