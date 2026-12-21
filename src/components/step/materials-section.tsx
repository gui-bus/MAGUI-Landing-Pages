import Image from "next/image";

const materials = [
  {
    name: "Couro",
    photo: "couro",
    text: "A limpeza é feita com pouca umidade e um pano macio para preservar o acabamento.",
  },
  {
    name: "Camurça",
    photo: "camurca",
    text: "Uma escova a seco levanta as fibras sem marcar a superfície da camurça.",
  },
  {
    name: "Malha",
    photo: "malha",
    text: "Cerdas suaves alcançam a sujeira entre os fios sem puxar a trama do tênis.",
  },
];

export function StepMaterialsSection() {
  return (
    <section className="st-materials" id="materiais">
      <h2 className="st-width">Cada material, um cuidado.</h2>
      <div className="st-textures">
        {materials.map(({ name, photo, text }) => (
          <article key={photo}>
            <Image src={`/images/step/${photo}.webp`} alt="" fill sizes="(max-width: 760px) 100vw, 34vw" />
            <h3>{name}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
