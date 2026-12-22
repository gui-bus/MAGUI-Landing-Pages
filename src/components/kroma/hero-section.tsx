"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDownRight, Moon, Sun } from "@phosphor-icons/react";

const scenes = [
  { file: "farm-night", hour: 0 },
  { file: "farm-predawn", hour: 4.75 },
  { file: "farm-dawn", hour: 6.5 },
  { file: "farm-noon", hour: 12 },
  { file: "sunset", hour: 17.75 },
];
const start = 6.5;
const cycleMs = 36_000;
const pad = (value: number) => String(value).padStart(2, "0");

export function KromaHeroSection() {
  const hero = useRef<HTMLElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = hero.current!;
    const photos = section.querySelectorAll<HTMLImageElement>(":scope > img");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let last = 0;
    let elapsed = 0;

    function render(hour: number) {
      // Fade each layer over the previous one, then reveal the night base again.
      const dusk = scenes.length - 1;
      for (let i = 1; i <= dusk; i++) {
        const from = scenes[i-1].hour;
        let blend = (hour - from) / (scenes[i].hour - from);
        if (hour >= scenes[dusk].hour) {
          blend = i === dusk ? (21 - hour) / (21 - scenes[dusk].hour) : 0;
        }
        const t = Math.max(0, Math.min(1, blend));
        photos[i].style.opacity = String(t*t*(3-2*t));
      }

      const minutes = Math.floor(hour*60);
      const text = pad(Math.floor(minutes/60)) + ":" + pad(minutes%60);
      if (clock.current!.textContent !== text) clock.current!.textContent = text;
      const night = hour < 6 || hour >= 18;
      if (dial.current!.hasAttribute("data-night") !== night) {
        dial.current!.toggleAttribute("data-night", night);
      }
    }

    function tick(now: number) {
      if (last) elapsed = (elapsed + now - last) % cycleMs;
      last = now;
      render((start + 24 * elapsed / cycleMs) % 24);
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!reduced.matches && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(section);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return <section className="kr-hero" ref={hero}>
    {scenes.map(({ file, hour }) => <Image key={file} src={`/images/kroma/${file}.webp`}
      alt={hour === start ? "Fileiras de painéis solares entre colinas ao longo do dia" : ""}
      style={{opacity: hour === start || hour === 0 ? 1 : 0}}
      fill sizes="100vw" preload={hour === start} />)}
    <div className="kr-wrap">
      <div className="kr-copy">
        <h1>Energia solar,<br />no seu ritmo.</h1>
        <p>Projetos solares para casas, empresas e indústrias. Da primeira análise ao acompanhamento diário.</p>
        <div className="kr-actions">
          <Link href="#solucoes" className="kr-btn">Conheça as soluções <ArrowDownRight /></Link>
          <div ref={dial} className="kr-clock" role="timer" aria-label="Horário da paisagem">
            <Sun className="kr-day" weight="fill" aria-hidden />
            <Moon className="kr-night" weight="fill" aria-hidden />
            <span ref={clock}>06:30</span>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
