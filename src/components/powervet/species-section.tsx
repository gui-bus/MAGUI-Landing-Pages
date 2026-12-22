import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { groups } from "./data";
import { Specimen } from "./specimen";
import { FieldLabel } from "./ui";

type Props = { active: number; select: (index: number) => void; book: () => void };

export function PowervetSpeciesSection({ active, select, book }: Props) {
  return (
    <section id="especialidades" className="pvt-species pvt-block">
      <div className="pvt-intro">
        <div>
          <FieldLabel>Guia de espécies</FieldLabel>
          <h2>Quem vem à consulta?</h2>
        </div>
        <p>Escolha o grupo do seu animal e veja o que a equipe procura conhecer durante a visita.</p>
      </div>
      <div className="pvt-groups" data-pvt-reveal role="group" aria-label="Grupos de animais">
        {groups.map((item, i) => (
          <button style={{ "--index": i } as CSSProperties} aria-pressed={active === i} key={item.name} onClick={() => select(i)}>
            <Specimen index={i} />
            {item.name}
          </button>
        ))}
      </div>
      <article className="pvt-field" aria-live="polite">
        <figure>
          {groups.map((group, i) => (
            <Image key={group.image} data-active={active === i} src={`/images/powervet/${group.image}.webp`}
              alt={active === i ? group.examples : ""} width={1672} height={941} sizes="(max-width:760px) 92vw, 52vw" />
          ))}
        </figure>
        <div>
          {groups.map((group, i) => (
            <div className="pvt-sheet" key={group.name} aria-hidden={active !== i} inert={active !== i}>
              <small>Ficha nº 0{i + 1} / 0{groups.length}</small>
              <h3>{group.name}</h3>
              <strong>{group.examples}</strong>
              <p>{group.focus}</p>
              <aside><b>Para pensar antes da visita</b>{group.prompt}</aside>
              <Link href="#agendar" className="pvt-line" onClick={book}>Solicitar consulta <ArrowUpRight size={20} /></Link>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
