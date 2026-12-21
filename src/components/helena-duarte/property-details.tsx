"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bed, Car, Check, MapPin, Ruler, WhatsappLogo, X } from "@phosphor-icons/react";
import { helenaWhatsappHref, money, type properties } from "./data";
import s from "./page.module.css";

type Property = typeof properties[number];

const views: Record<Property["id"], [string, string]> = {
  "HD-101": ["Cozinha com ilha de pedra e vista para a cidade", "Suíte com janela panorâmica"],
  "HD-102": ["Sala com lareira integrada ao jardim", "Escritório com brises de madeira"],
  "HD-103": ["Varanda curva com vista para a cidade", "Sala de estar aberta para a varanda"],
  "HD-104": ["Sala de jantar com mesa redonda", "Quarto com vista para as árvores"],
  "HD-105": ["Jardim com piscina e acesso à sala", "Cozinha com ilha voltada para o jardim"],
  "HD-106": ["Sala de jantar com mesa de pedra", "Escritório com estante de madeira"],
};

export function PropertyDetails({ property, onClose }: { property: Property; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const touch = useRef({ x: 0, y: 0 });
  const photos = [
    { src: property.image, alt: property.alt },
    ...views[property.id].map((alt, i) => ({
      src: `/images/helena-duarte/${property.id.toLowerCase()}-${i + 1}.webp`, alt,
    })),
  ];
  const move = (delta: number) => setIndex(i => (i + delta + photos.length) % photos.length);
  const message = `Olá, Helena! Tenho interesse no imóvel ${property.name} (${property.id}), em ${property.neighborhood}. Gostaria de receber mais informações e conversar sobre uma visita.`;

  return (
    <div className={s.details} onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }
    }}>
      <button type="button" autoFocus className={s.dialogClose} aria-label="Fechar detalhes do imóvel" onClick={onClose}>
        <X size={22} />
      </button>
      <div className={s.detailsScroll}>
        <div className={s.gallery} role="group" aria-label="Fotos do imóvel"
          onTouchStart={({ touches }) => {
            touch.current = { x: touches[0].clientX, y: touches[0].clientY };
          }}
          onTouchEnd={({ changedTouches }) => {
            const dx = changedTouches[0].clientX - touch.current.x;
            const dy = changedTouches[0].clientY - touch.current.y;
            if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
          }}>
          {photos.map((photo, i) => (
            <Image key={photo.src} src={photo.src} alt={photo.alt} fill loading="eager"
              sizes="(max-width: 850px) 96vw, (max-width: 1480px) 54vw, 800px"
              aria-hidden={i !== index} className={s.galleryPhoto} />
          ))}
          <span className={s.photoCount} aria-live="polite" aria-atomic="true">
            {index + 1} / {photos.length}
            <span className={s.srOnly}>{photos[index].alt}</span>
          </span>
          <button type="button" className={s.previous} aria-label="Foto anterior" onClick={() => move(-1)}><ArrowLeft size={21} /></button>
          <button type="button" className={s.next} aria-label="Próxima foto" onClick={() => move(1)}><ArrowRight size={21} /></button>
          <div className={s.thumbnails}>
            {photos.map((photo, i) => (
              <button type="button" key={photo.src} aria-current={index === i}
                aria-label={`Ver foto ${i + 1} de ${photos.length}`} onClick={() => setIndex(i)}>
                <Image src={photo.src} alt="" fill sizes="76px" />
              </button>
            ))}
          </div>
        </div>
        <div className={s.dialogBody}>
          <div>
            <p className={s.eyebrow}>{property.id} · {property.status}</p>
            <h3 id="helena-property-title">{property.name}</h3>
            <p className={s.location}><MapPin size={17} /> {property.neighborhood}, Curitiba</p>
          </div>
          <div className={s.facts}>
            <span><Ruler size={21} />{property.area} m²</span>
            <span><Bed size={21} />{property.bedrooms} quartos</span>
            <span><Car size={21} />{property.parking} vagas</span>
          </div>
          <p>{property.description}</p>
          <ul>{property.features.map(feature => <li key={feature}><Check size={16} />{feature}</li>)}</ul>
          <div className={s.dialogContact}>
            <p className={s.eyebrow}>{property.status === "Na planta" ? "A partir de" : "Investimento"}</p>
            <strong>{money(property.price)}</strong>
            <Link className={s.button} target="_blank" rel="noopener noreferrer" href={helenaWhatsappHref(message)}>
              <WhatsappLogo size={21} /> Conversar sobre este imóvel
            </Link>
            <small>{property.note}</small>
          </div>
        </div>
      </div>
    </div>
  );
}
