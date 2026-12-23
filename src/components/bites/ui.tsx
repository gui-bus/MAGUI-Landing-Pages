import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { links } from "./data";

export function Order({ label = "Fazer pedido" }) {
  return <Link className="bt-order" href="https://mavelli.com.br/" target="_blank" rel="noopener noreferrer">
    <Image src="/images/nacho-libre/mavelli-icon.svg" width={28} height={18} alt="Mavelli" />
    {label} <ArrowUpRight weight="bold" />
  </Link>;
}

export function Logo() {
  return <Link href="#inicio"><Image src="/images/bites/logo.webp" alt="Bites" width={590} height={168} /></Link>;
}

export function Navigation({ close }: { close?: () => void }) {
  return <nav>{links.map(([id,title]) => <Link onClick={close} key={id} href={`#${id}`}>{title}</Link>)}</nav>;
}

export function Photo({ name, alt }: { name: string; alt: string }) {
  return <Image src={`/images/bites/${name}.webp`} alt={alt} width={617} height={617} sizes="(max-width:700px) 90vw, 45vw" />;
}
