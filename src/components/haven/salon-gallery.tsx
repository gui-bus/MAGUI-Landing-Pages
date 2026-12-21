"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowsOutSimple, X } from "@phosphor-icons/react";

const rooms = [
  ["espera", "Recepção", "Banco lilás e poltrona na entrada do salão"],
  ["estudio", "Área de corte", "Cadeiras em frente aos espelhos ovais"],
  ["lavatorios", "Lavatórios", "Poltronas verdes reclináveis junto aos lavatórios"],
];

export function HavenGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const move = (by: number) => setCurrent(i => (i + by + rooms.length) % rooms.length);
  const [image, title, alt] = rooms[current];
  return (
    <section id="espaco" className="hn-gallery">
      <div className="hn-wrap">
        <h2>Por dentro da Haven</h2>
        <div className="hn-rooms">
          {rooms.map(([src, name, description], i) => (
            <button key={src} aria-label={`Ampliar foto — ${name}`} aria-haspopup="dialog"
              onClick={() => { setCurrent(i); dialog.current?.showModal(); }}>
              <Image src={`/images/haven/${src}.webp`} fill sizes="(max-width:760px) 90vw, 32vw" alt={description} />
              <span>{name}<ArrowsOutSimple /></span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} aria-label="Fotos do salão" onKeyDown={e => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}>
        <button className="hn-round" aria-label="Fechar galeria" onClick={() => dialog.current?.close()}><X /></button>
        <Image key={image} src={`/images/haven/${image}.webp`} width={1672} height={941} sizes="92vw" alt={alt} />
        <div>
          <button className="hn-round" aria-label="Ambiente anterior" onClick={() => move(-1)}><ArrowLeft /></button>
          <span aria-live="polite">{title} · {current+1}/{rooms.length}</span>
          <button className="hn-round" aria-label="Próximo ambiente" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </dialog>
    </section>
  );
}
