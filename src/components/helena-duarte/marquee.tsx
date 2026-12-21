import s from "./page.module.css";

const words = ["Jardim Botânico", "Cabral", "Santa Felicidade", "Curitiba"];

export function HelenaMarquee() {
  return (
    <div className={s.marquee} aria-hidden="true">
      <div className={s.marqueeTrack}>
        {[0, 1].map(copy => (
          <div key={copy}>
            {[...words, ...words].map((word, index) => (
              <span key={index}>
                {word}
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
