"use client";

import { ArrowLeft, ArrowRight, ArrowsOutSimple, X } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { useRef, useState } from "react";
import { rooms } from "./data";
import { FieldLabel } from "./ui";

export function PowervetStructureSection() {
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const room = rooms[index];
  const move = (step: number) => setIndex(i => (i + step + rooms.length) % rooms.length);
  const photo = (
    <Image key={room.image} src={`/images/powervet/${room.image}.webp`} width={1672}
      height={941} sizes="(max-width:1760px) 100vw, 1760px" alt={`${room.name} da POWERVET`} />
  );
  const controls = (
    <div className="pvt-controls">
      <button aria-label="Ambiente anterior" onClick={() => move(-1)}><ArrowLeft size={23} /></button>
      <button aria-label="Próximo ambiente" onClick={() => move(1)}><ArrowRight size={23} /></button>
    </div>
  );

  return (
    <section id="estrutura" className="pvt-tour pvt-block">
      <div className="pvt-intro">
        <div>
          <FieldLabel>Visita à clínica</FieldLabel>
          <h2>Por dentro da POWERVET</h2>
        </div>
        {controls}
      </div>
      <div className="pvt-room">
        {photo}
        <button className="pvt-enlarge" aria-label="Ampliar foto" onClick={() => modal.current?.showModal()}>
          <ArrowsOutSimple size={24} />
        </button>
        <div aria-live="polite"><h3>{room.name}</h3><p>{room.text}</p></div>
      </div>
      <div className="pvt-rooms" role="group" aria-label="Escolha o ambiente">
        {rooms.map((item, i) => (
          <button key={item.image} onClick={() => setIndex(i)} aria-pressed={index === i}>
            <Image src={`/images/powervet/${item.image}.webp`} width={1672} height={941} sizes="112px" alt="" />
            {item.name}
          </button>
        ))}
      </div>
      <dialog className="pvt-gallery" ref={modal} aria-label="Galeria da clínica"
        onClick={e => { if (e.target === e.currentTarget) modal.current?.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}>
        <div>
          {photo}
          <div>
            <strong aria-live="polite">{room.name}</strong>
            {controls}
            <button aria-label="Fechar galeria" onClick={() => modal.current?.close()}><X size={23} /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
