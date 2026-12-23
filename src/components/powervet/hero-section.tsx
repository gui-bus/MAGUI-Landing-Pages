import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { portraits } from "./data";
import { ScheduleLink } from "./ui";

export function PowervetHeroSection({ select }: { select: (index: number) => void }) {
  const [current, setCurrent] = useState(0);
  const animal = portraits[current];
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setTimeout(() => setCurrent((current + 1) % portraits.length), 6500);
    return () => window.clearTimeout(timer);
  }, [current, reduce]);
  return (
    <section className="pvt-hero" aria-labelledby="pvt-title">
      <div className="pvt-habitat">
        {portraits.map((item, i) => (
          <Image key={item.image} src={`/images/powervet/${item.image}.webp`} fill sizes="100vw"
            alt={i === current ? item.name : ""} data-active={i === current}
            fetchPriority={i === 0 ? "high" : "low"} loading={i === 0 ? "eager" : "lazy"} />
        ))}
      </div>
      <div className="pvt-lead">
        <h1 id="pvt-title">Cada espécie,<br /><em>um mundo.</em></h1>
        <p>Medicina veterinária especializada em animais silvestres e exóticos.</p>
        <ScheduleLink />
      </div>
      <div className="pvt-controls">
        <div role="group" aria-label="Escolher retrato" className="pvt-portraits">
          {portraits.map((item, i) => (
            <button key={item.name} aria-label={item.name} aria-pressed={current === i} onClick={() => setCurrent(i)}>
              <Image src={`/images/powervet/${item.image}.webp`} fill sizes="72px" alt="" />
            </button>
          ))}
        </div>
      </div>
      <Link href="#especialidades" className="pvt-id" onClick={() => select(animal.group)}>
        <span key={animal.name} aria-live={reduce ? "polite" : "off"}><strong>{animal.name}</strong><em>{animal.scientific}</em></span>
      </Link>
    </section>
  );
}
