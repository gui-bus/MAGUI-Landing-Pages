import Image from "next/image";

const moments = [
  ["paraiso", "Ave-do-paraíso"], ["esmalte", "Cerâmica"], ["broto", "Broto de samambaia"],
  ["casa", "Plantas de interior"], ["rega", "Rega"], ["echeveria", "Rosa-de-pedra"],
];

export function FloraShowcase() {
  return (
    <section className="fg-moments" aria-label="Detalhes da Flora">
      <div>
        {[0, 1].map(copy => (
          <div className="fg-track" key={copy} aria-hidden={copy === 1}>
            {moments.map(([file,title]) => (
              <figure key={file}>
                <Image src={`/images/flora/${file}.webp`} alt="" fill sizes="(max-width: 760px) 48vw, 22vw" />
                <figcaption>{title}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
