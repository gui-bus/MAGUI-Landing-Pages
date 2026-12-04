import { marquee } from "./data";
import { syncopate } from "./fonts";

export function VittaMarqueeSection() {
  const repeated = [...marquee, ...marquee];

  return (
    <section className="overflow-hidden bg-[#1F3027] py-0 text-[#F9FAF8]">
      <div className="py-5">
        <div className="vitta-marquee-track flex w-max items-center gap-0">
          {repeated.map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center">
              <span
                className={`${syncopate.className} whitespace-nowrap text-lg font-light uppercase tracking-[0.18em] text-[#F9FAF8]/85 md:text-2xl`}
              >
                {item}
              </span>
              <span className="mx-8 h-px w-12 bg-[#D7A98B]/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
