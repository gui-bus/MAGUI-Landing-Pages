"use client";

import { ButtonLabel } from "./actions";
import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { images, nav, whatsapp } from "./data";
import { logoFont, maguiFont } from "./fonts";
import {
  imageReveal,
  itemReveal,
  motion,
  sectionReveal,
  staggerReveal,
  viewport,
} from "./motion";
import Link from "next/link";
import { ScrollTopLink } from "@/components/scroll-top-link";

export function LaCremeFooter() {
  return (
    <motion.footer
      className="relative w-full overflow-hidden bg-[#fffdfa] text-[#2b1714]"
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={sectionReveal}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-[#2b1714]/10" />

      <motion.div
        className="mx-auto max-w-[1540px] px-5 py-24 md:px-8 lg:px-10 lg:py-32"
        variants={staggerReveal}
      >
        <motion.div
          className="flex flex-col border-b border-[#2b1714]/10 pb-12 lg:flex-row lg:items-end lg:justify-between"
          variants={itemReveal}
        >
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9d2d40]">
              Estética & Cuidado
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-[#2b1714] sm:text-5xl md:text-6xl lg:text-7xl">
              A excelência impressa <br className="hidden sm:block" /> em cada
              detalhe.
            </h2>
          </div>

          <div className="mt-6 max-w-md lg:mt-0">
            <p className="text-base leading-relaxed text-[#2b1714]/80">
              Nossas criações são pensadas para ir além do sabor. Desenvolvemos
              embalagens minimalistas e sofisticadas que transformam cada doce
              em um presente memorável e autêntico.
            </p>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {[
            images.embalagem_bolo,
            images.embalagem_doce,
            images.embalagem_docinhos,
            images.embalagem_sobremesa,
          ].map((img) => (
            <motion.div
              key={img}
              variants={imageReveal}
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#2b1714]/5"
            >
              <Image
                src={img}
                alt="Apresentação de embalagens e confeitaria autoral"
                fill
                quality={72}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 45vw"
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="relative isolate bg-[radial-gradient(ellipse_at_50%_100%,#84283e,#501623_65%,#43131f)] text-[#fffdfa]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-px h-6 bg-[radial-gradient(ellipse_at_top,#fffdfa_69%,transparent_71%)] bg-size-[48px_100%] bg-repeat-x md:h-9 md:bg-size-[72px_100%]"
        />

        <div className="mx-auto grid max-w-[1540px] gap-x-6 gap-y-12 px-5 pt-24 sm:grid-cols-2 md:px-8 lg:grid-cols-[1.6fr_1fr_0.6fr] lg:px-10 lg:pt-36">
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="text-[clamp(3rem,6vw,6rem)] leading-[1.02] font-semibold tracking-[-0.06em]">
              Vamos celebrar?
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-[#ffe8ed]">
              Conte o que você quer comemorar. A gente ajuda a escolher o bolo
              e os doces para a sua mesa.
            </p>
            <Link
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-5 rounded-full bg-[#ffd8df] px-6 py-4 text-sm font-semibold text-[#43131f] focus-visible:outline-offset-4"
            >
              <ButtonLabel hover="Falar com o ateliê">Chamar no WhatsApp</ButtonLabel>
              <ArrowUpRightIcon
                aria-hidden="true"
                size={20}
              />
            </Link>
          </div>

          <div className="lg:pt-3">
            <h3 className="text-2xl font-semibold tracking-tight text-[#ffd8df]">
              Retiradas no ateliê
            </h3>
            <address className="mt-5 leading-relaxed not-italic">
              Rua das Flores, 128<br />
              Ateliê Central
            </address>
            <p className="mt-5 leading-relaxed">
              De terça a sábado, das 10h às 18h
              <br />
              <span className="text-sm text-[#ffd8df]">Com agendamento prévio</span>
            </p>
          </div>

          <nav aria-label="Rodapé da La Crème" className="lg:pt-3">
            <h3 className="text-2xl font-semibold tracking-tight text-[#ffd8df]">
              Explore
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-y-2 sm:grid-cols-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit underline-offset-4 focus-visible:outline-offset-4"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        <div
          aria-hidden="true"
          className={`${logoFont.className} pointer-events-none relative -z-10 my-12 flex justify-center bg-linear-to-b from-[#ffd8df]/55 to-[#ffd8df]/5 bg-clip-text py-[0.22em] text-[4rem] leading-none tracking-[-0.08em] whitespace-nowrap text-transparent select-none min-[23.4375rem]:text-[5rem] min-[30rem]:text-[6rem] sm:text-[8rem] md:my-6 md:text-[10rem] lg:text-[13rem] xl:text-[17rem] min-[90rem]:text-[19rem] 2xl:text-[20rem] min-[108rem]:text-[23rem]`}
        >
          La Crème
        </div>

        <div className="mx-auto flex max-w-[1540px] flex-wrap items-center gap-x-6 gap-y-4 border-t border-[#ffd8df]/25 px-5 pt-7 pb-24 text-xs font-medium md:px-8 lg:px-10 lg:py-9">
          <p className="w-full text-[#ffd8df] md:mr-auto md:w-auto">
            © {new Date().getFullYear()} La Crème. Todos os direitos reservados.
          </p>
          <span>
            Oferecido por{" "}
            <Link
              href="https://magui.studio"
              target="_blank"
              rel="noopener noreferrer"
              className={`${maguiFont.className} transition-opacity hover:opacity-80 focus-visible:outline-offset-4`}
            >
              <strong className="font-black">MAGUI</strong>
              <span className="text-[#0094C8]">.</span>
              <span className="font-semibold">studio</span>
            </Link>
          </span>
          <ScrollTopLink className="inline-flex items-center gap-2 focus-visible:outline-offset-4 lg:mr-20">
            <ButtonLabel>Voltar ao topo</ButtonLabel>
            <span aria-hidden="true" className="text-lg">↑</span>
          </ScrollTopLink>
        </div>
      </div>
    </motion.footer>
  );
}
