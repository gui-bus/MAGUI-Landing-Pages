"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { auroraGallery } from "./data";
import { AuroraMotionSwap } from "./motion-swap";

export function AuroraGallerySection() {
  const [selected, setSelected] = useState(0);
  const item = auroraGallery[selected];
  const change = (amount: number) => setSelected(current => (current + amount + auroraGallery.length) % auroraGallery.length);
  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowRight" ? (index + 1) % auroraGallery.length : event.key === "ArrowLeft" ? (index + auroraGallery.length - 1) % auroraGallery.length : event.key === "Home" ? 0 : event.key === "End" ? auroraGallery.length - 1 : null;
    if (next === null) return;
    event.preventDefault(); setSelected(next); document.getElementById(`aurora-gallery-tab-${next}`)?.focus();
  }
  return <section id="galeria" className="aurora-gallery aurora-container" aria-labelledby="aurora-gallery-title">
    <div className="aurora-section-heading"><div><p className="aurora-kicker">Um olhar mais de perto.</p><h2 id="aurora-gallery-title">Imagine os seus dias.</h2></div><p>Explore os espaços, a arquitetura e a paisagem que dão forma ao Aurora.</p></div>
    <div className="aurora-gallery-tabs" role="tablist" aria-label="Ambientes do Aurora">{auroraGallery.map((photo, index) => <button key={photo.label} id={`aurora-gallery-tab-${index}`} role="tab" aria-selected={selected === index} aria-controls="aurora-gallery-panel" tabIndex={selected === index ? 0 : -1} onKeyDown={event => onTabKey(event, index)} onClick={() => setSelected(index)}>{photo.label}</button>)}</div>
    <div id="aurora-gallery-panel" role="tabpanel" aria-labelledby={`aurora-gallery-tab-${selected}`}><div className="aurora-gallery-stage"><AuroraMotionSwap motionKey={item.src}><div className="aurora-gallery-image"><Image key={item.src} src={item.src} alt={item.alt} fill sizes="(max-width: 760px) 90vw, 88vw"  /></div></AuroraMotionSwap></div></div>
    <div className="aurora-gallery-caption" aria-live="polite"><p>{item.caption}</p><span>{selected + 1} de {auroraGallery.length}</span><div className="aurora-gallery-controls"><button aria-label="Imagem anterior" onClick={() => change(-1)}>Anterior</button><button aria-label="Próxima imagem" onClick={() => change(1)}>Próxima</button></div></div>
  </section>;
}
