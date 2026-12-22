"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react/ssr";
import { useRef, useState } from "react";
import { useBooking } from "./booking";
import { services } from "./data";
import { Curve, Eyebrow } from "./ui";

export function ArcoTreatmentsSection() {
  const rail = useRef<HTMLDivElement>(null);
  const { choose } = useBooking();
  function requestTreatment(name: string) {
    choose(name);
    const form = document.getElementById("agendar");
    form?.focus({ preventScroll: true });
    form?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  const drag = useRef<{ id: number; x: number; left: number } | null>(null);
  function stopDrag() {
    drag.current = null;
    rail.current?.removeAttribute("data-dragging");
  }
  const [edges, setEdges] = useState({ start: true, end: false });
  function move(direction: number) {
    const row = rail.current!;
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    row.scrollBy({ left: direction * step });
  }
  return (
    <section className="arc-services arc-block" id="tratamentos">
      <div className="arc-row">
        <div><Eyebrow>Tratamentos</Eyebrow><h2>O que você procura?</h2></div>
        <div className="arc-arrows">
          <button aria-label="Tratamento anterior" disabled={edges.start} onClick={() => move(-1)}><ArrowLeft /></button>
          <button aria-label="Próximo tratamento" disabled={edges.end} onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </div>
      <div className="arc-rail" ref={rail}
        onPointerDown={event => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          drag.current = { id: event.pointerId, x: event.clientX, left: event.currentTarget.scrollLeft };
        }}
        onPointerMove={event => {
          const origin = drag.current;
          if (!origin || origin.id !== event.pointerId) return;
          if (!(event.buttons & 1)) return stopDrag();
          const row = event.currentTarget;
          const delta = origin.x - event.clientX;
          // Capture only after movement so ordinary clicks still reach the card.
          if (!row.hasPointerCapture(origin.id)) {
            if (Math.abs(delta) < 5) return;
            row.setPointerCapture(origin.id);
            row.dataset.dragging = "true";
          }
          row.scrollLeft = origin.left + delta;
        }}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
        onScroll={({currentTarget: row}) => {
          const start = row.scrollLeft < 2, end = row.scrollWidth - row.clientWidth - row.scrollLeft < 2;
          if (start !== edges.start || end !== edges.end) setEdges({start,end});
        }}>
        {services.map(([name, photo, summary]) => (
          <article key={name}>
            <figure><Image src={photo} alt="" fill sizes="(max-width:720px) 80vw, 32vw" /></figure>
            <h3><button aria-controls="agendar" onClick={() => requestTreatment(name)}>
              {name}<ArrowUpRight />
            </button></h3>
            <p>{summary}</p>
          </article>
        ))}
      </div>
      <Curve reverse />
    </section>
  );
}
