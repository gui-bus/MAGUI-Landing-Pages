"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/ssr";

import { arcoImages } from "./data";
import { Curve, Eyebrow } from "./ui";

const testimonials = [
  {
    name: "Isabela Lacerda",
    text: "A atenção aos detalhes e a forma como tudo foi explicado me deram muita confiança para iniciar o tratamento.",
    image: arcoImages.avatarIsabela,
  },
  {
    name: "Lucas Ribeiro",
    text: "Em todas as consultas eu sabia exatamente qual era o próximo passo. Isso trouxe muita tranquilidade durante o processo.",
    image: arcoImages.avatarLucas,
  },
  {
    name: "Nicole Dias",
    text: "Além do resultado, o que mais me marcou foi o cuidado da equipe. A experiência inteira foi leve e acolhedora.",
    image: arcoImages.avatarNicole,
  },
];

export function ArcoTestimonialsSection() {
  const [index, set] = useState(0);
  const { name, image } = testimonials[index];
  const next = (step: number) => set(i => (i + step + testimonials.length) % testimonials.length);
  return <section className="arc-stories arc-block" id="depoimentos">
    <figure data-arc-in><Image src="/images/arco/geracoes.webp" alt="Duas mulheres sorrindo juntas" width={1536} height={1024}
      sizes="(max-width:720px) 100vw, 50vw" /></figure>
    <div>
      <Eyebrow>Quem já passou por aqui</Eyebrow>
      <div className="arc-quotes" aria-live="polite">
        {testimonials.map((story, i) => (
          <blockquote key={story.name} aria-hidden={i !== index}>“{story.text}”</blockquote>
        ))}
      </div>
      <div className="arc-row">
        <strong><Image src={image} width={52} height={52} alt="" />{name}</strong>
        <div className="arc-arrows">
          <button aria-label="Depoimento anterior" onClick={() => next(-1)}><ArrowLeft /></button>
          <button aria-label="Próximo depoimento" onClick={() => next(1)}><ArrowRight /></button>
        </div>
      </div>
    </div>
    <Curve reverse />
  </section>;
}
