import s from "./page.module.css";

const highlights = [
  "14 anos no mercado imobiliário de Curitiba",
  "Escolho cada imóvel pensando na sua rotina",
  "Mais de 320 imóveis negociados",
  "Na visita, exploramos também o bairro",
  "R$ 280 milhões em vendas",
  "Acompanho você até a entrega das chaves",
];

export function HelenaMarquee() {
  return (
    <div className={s.marquee} aria-hidden="true">
      <div className={s.marqueeTrack}>
        {[0, 1].map(copy => (
          <div key={copy}>
            {highlights.map(highlight => (
              <span key={highlight}>
                {highlight}
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M12 0C13 9 15 11 24 12C15 13 13 15 12 24C11 15 9 13 0 12C9 11 11 9 12 0Z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
